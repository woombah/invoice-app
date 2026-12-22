@include extensions/invoice/groovy/FacturX.groovy

import com.cn.core.common.scripting.ServiceUtil
import com.cn.core.data.DataEntry
import com.cn.core.data.ITypeRepository
import com.cn.core.search.EntityQuery
import com.cn.core.search.Filter
import com.cn.core.assets.AssetContentService
import com.cn.core.common.BeanHelper
import com.cn.core.assets.IAssetRepository
import com.cn.core.common.ServiceExecutionContext
import com.cn.core.hosting.IHostingService
import org.springframework.data.domain.PageRequest
import org.springframework.data.domain.Sort
import org.springframework.transaction.TransactionDefinition
import org.springframework.transaction.support.TransactionTemplate
import org.slf4j.LoggerFactory
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
import com.cn.core.common.ExecutionContext
import com.cn.core.iam.UserRole
import com.cn.core.templates.TemplateEngine
import groovy.json.JsonOutput
import groovy.json.JsonSlurper
import groovy.transform.Field
import org.apache.commons.csv.CSVFormat
import org.apache.commons.csv.CSVParser

import java.nio.ByteBuffer
import java.nio.charset.StandardCharsets
import java.nio.charset.CharacterCodingException
import java.nio.file.*
import java.time.*
import java.time.format.*

@Field final File customersFile = new File('/invoice-data/customer.csv')
@Field final String route = '/'
@Field final String actions = '/api/extensions/execute/invoice'
@Field final String issuedPrefix = 'invoice-workspace/issued/'
@Field final String snapshotPrefix = 'invoice-workspace/snapshots/'
@Field final int pageSize = 25
@Field final int maxPdfBytes = 8_000_000
@Field final List customerFields = ['companyId','company','street','streetNo','zip','city',
    'salutation','firstName','lastName','orderRef','paymentTerms','contract1','contract2','contractDate']
@Field final List itemFields = ['Pos','Description','Active','Unit','Price']
@Field final List periodFields = ['periodStart','periodEnd']

def show(req, res, sec) {
    if (ExecutionContext.currentUser == null) {
        return template(res, 'login.ftl', [route: route])
    }
    if (!mayUseInvoices()) {
        res.sendError(403)
        return null
    }
    render(req, res, sec, [:])
}

def render(req, res, sec, Map extra) {
    def page = extra.page ?: req.getParameter('page') ?: 'history'
    if (!(page in ['history', 'manual', 'customers', 'batch', 'detail'])) {
        page = 'history'
    }
    if (req.getParameter('edit') != null) {
        page = 'customers'
    }
    def customers = []
    if (page in ['manual', 'customers']) {
        try {
            customers = readCustomers()
        } catch (IllegalArgumentException ex) {
            extra = [error: ex.message] + extra
        }
    }
    def record = req.getParameter('record')
    def recordId = req.getParameter('recordId')
    def editId = req.method == 'POST' ? req.getParameter('companyId') : req.getParameter('edit')
    def selectedIndex = recordId ? customers.findIndexOf { it.recordId.toString() == recordId } :
        (record ==~ /[0-9]{1,9}/ ? record.toInteger() : customers.findIndexOf { it.companyId == editId })
    def selected = selectedIndex >= 0 && selectedIndex < customers.size() &&
        customers[selectedIndex].companyId == editId ? customers[selectedIndex] : [:]
    def formValues = selected
    if (page == 'customers' && req.method == 'POST') {
        formValues = customerFields.collectEntries { [it, req.getParameter(it) ?: ''] } +
            [recordId: recordId, recordVersion: req.getParameter('recordVersion')]
    }
    def fields = customerFields.collect { [it, columnLabel(it)] }
    def model = [route: route, actions: actions, customers: customers, selected: selected, formValues: formValues, fields: fields,
        selectedIndex: selectedIndex, newCustomer: req.getParameter('new') == '1' || (page == 'customers' && req.method == 'POST' && !formValues.companyId), saved: selected && req.getParameter('saved') == '1',
        customerChoices: page == 'manual' ? customers.unique(false) { it.companyId } : [],
        today: LocalDate.now().toString(), page: page, username: ExecutionContext.currentUsername] + extra
    if (model.page == 'customers') {
        model.customerSearch = customerSearch(req)
        model.customerListUrl = route + '?page=customers' + customerSearchSuffix(req)
    }
    if (model.page == 'history') {
        model += invoiceHistory(req)
    } else if (model.page == 'detail') {
        def number = req.getParameter('number')
        def detail = number ==~ /[1-9][0-9]{0,8}/ ? storedInvoice(number.toInteger()) : null
        if (!detail) {
            res.status = 404
        }
        model.invoiceDetail = detail ?: [:]
        model.historyUrl = historyUrl(historyFilters(req))
    } else if (model.page in ['batch', 'manual']) {
        def latest = ServiceUtil.query(EntityQuery.builder().type('IssuedInvoice')
            .pageable(PageRequest.of(0, 1, Sort.by(Sort.Direction.DESC, 'number'))).build()).content.stream().findFirst().orElse(null)
        model.nextNumber = latest ? Math.min(latest.getProperty('number') + 1L, 999999999L) : 1
        if (model.page == 'manual') {
            model.draft = manualDraft(req, model.customerChoices, model.today)
        }
    }
    template(res, 'index.ftl', model)
}

Map manualDraft(req, List customers, String today) {
    def draft = [scope: 'manual', customerId: '', periodStart: today, periodEnd: today, items: [], signedLines: false]
    def source = req.getParameter('copy')
    if (source) {
        def snapshot = source ==~ /[1-9][0-9]{0,8}/ ? storedInvoice(source.toInteger())?.snapshot : null
        if (!snapshot) {
            return draft + [message: 'Für diese Rechnung sind keine Positionen zum Übernehmen verfügbar.']
        }
        def original = snapshot.customer
        def selected = customers.find { it.companyId && it.companyId == original.companyId }
        if (!selected) {
            def keys = ['company', 'street', 'streetNo', 'zip', 'city']
            def matches = customers.findAll { customer -> keys.every { customer[it] == original[it] } }
            selected = matches.size() == 1 ? matches.first() : null
        }
        def lines = snapshot.amounts.lines
        return draft + [scope: 'copy:' + source, source: source, customerId: selected?.companyId ?: '',
            periodStart: dateValue(snapshot.from).toString(), periodEnd: dateValue(snapshot.to).toString(),
            signedLines: lines.any { it.quantity < 0 || it.unitPrice < 0 },
            items: lines.collect { [description: it.description, quantity: it.quantity.toPlainString(),
                unit: it.unit, price: it.unitPrice.toPlainString()] },
            message: selected ? '' : 'Bitte wählen Sie einen Kunden für die neue Rechnung aus.']
    }
    def customerId = req.getParameter('customer')
    if (customerId) {
        def selected = customers.find { it.companyId == customerId }
        if (!selected) {
            return draft + [message: 'Der ausgewählte Kunde ist nicht mehr verfügbar.']
        }
        return draft + [customerId: selected.companyId, scope: 'customer:' + selected.companyId]
    }
    draft
}

String columnLabel(String field) {
    [
        companyId: 'Kundennummer', company: 'Firmenname', street: 'Straße', streetNo: 'Hausnummer',
        zip: 'Postleitzahl', city: 'Ort', salutation: 'Anrede', firstName: 'Vorname', lastName: 'Nachname',
        orderRef: 'Auftragsreferenz', paymentTerms: 'Zahlungsziel (Tage)', contract1: 'Infotext 1',
        contract2: 'Infotext 2', contractDate: 'Vertragsdatum', periodStart: 'Leistungsbeginn',
        periodEnd: 'Leistungsende', Pos: 'Position', Description: 'Beschreibung',
        Active: 'Menge', Unit: 'Einheit', Price: 'Nettopreis (EUR)'
    ][field]
}

def assets() {
    ServiceExecutionContext.applicationContext.getBean(IAssetRepository)
}

String assetKey(int number) {
    issuedPrefix + String.format(Locale.ROOT, '%09d.pdf', number)
}

String snapshotKey(int number) {
    snapshotPrefix + String.format(Locale.ROOT, '%09d.json', number)
}

Map storedInvoice(int number) {
    def record = invoiceRecord(number)
    if (record == null) {
        return null
    }
    def detail = historyRow(record)
    if (record?.getProperty('billingDetails')) {
        def lines = datatypeRows('IssuedInvoiceLine', [new Filter('invoiceNumber', number)], 'lineOrder').collect { line ->
            [position: line.getProperty('positionLabel'), description: line.getProperty('description'),
                quantity: new BigDecimal(line.getProperty('quantity').toString()), unit: line.getProperty('unit'),
                unitPrice: line.getProperty('unitPrice'), net: line.getProperty('netAmount')]
        }
        detail.snapshot = [customer: new JsonSlurper().parseText(record.getProperty('billingDetails').toString()),
            source: record.getProperty('source'), from: record.getProperty('periodFrom'), to: record.getProperty('periodTo'),
            amounts: [lines: lines, net: record.getProperty('netAmount'), vat: record.getProperty('vatAmount'),
                gross: record.getProperty('grossAmount')]]
    }

    detail
}

int assetNumber(String key) {
    key.substring(issuedPrefix.size(), key.size() - 4).toInteger()
}

Map historyFilters(req) {
    def position = req.getParameter('p')
    [
        query: (req.getParameter('q')?.trim() ?: '').take(120),
        invoice: (req.getParameter('invoice')?.trim() ?: '').take(120),
        from: (req.getParameter('from')?.trim() ?: '').take(12),
        to: (req.getParameter('to')?.trim() ?: '').take(12),
        page: position ==~ /[1-9][0-9]{0,5}/ ? position.toInteger() : 1
    ]
}

String historyUrl(Map filters, int page = filters.page) {
    def params = [q: filters.query, invoice: filters.invoice, from: filters.from, to: filters.to]
    if (page > 1) {
        params.p = page.toString()
    }
    def query = params.findAll { key, value -> value }
        .collect { key, value -> key + '=' + URLEncoder.encode(value, StandardCharsets.UTF_8) }
        .join('&')
    query ? route + '?' + query : route
}

Map invoiceHistory(req) {
    def filters = historyFilters(req)
    def model = [filters: filters, history: [], total: 0, pageNumber: filters.page, pageCount: 0,
        previousUrl: '', nextUrl: '', hasFilters: filters.query || filters.invoice || filters.from || filters.to]
    def repository = ServiceExecutionContext.applicationContext.getBean(ITypeRepository)
    def type = repository.findByTenantNameAndName(ExecutionContext.currentTenantName, 'IssuedInvoice')
    ExecutionContext.currentUser.securityProfile?.checkAccessRights(type, 'R')

    // Resolve physical columns from the tenant datatype instead of assuming slot numbers.
    def column = { name -> 'a.' + type.getProperty(name).dataField }
    def numberField = column('number')
    def customerField = column('customerName')
    def dateField = 'coalesce(' + column('savedAt') + ', a.created)'
    def conditions = ['a.tenant.id = :tenant', 'a.type.id = :type']
    def parameters = [tenant: ExecutionContext.currentTenant.id, type: type.id]
    if (filters.invoice) {
        if (!(filters.invoice ==~ /[1-9][0-9]{0,8}/)) {
            return model
        }
        conditions.add(numberField + ' = :invoiceNumber')
        parameters.invoiceNumber = filters.invoice.toLong()
    }
    if (filters.query) {
        parameters.customer = filters.query
        if (filters.query ==~ /[1-9][0-9]{0,8}/) {
            conditions.add('(' + numberField + ' = :searchNumber or locate(lower(:customer), lower(' + customerField + ')) > 0)')
            parameters.searchNumber = filters.query.toLong()
        } else {
            conditions.add('locate(lower(:customer), lower(' + customerField + ')) > 0')
        }
    }

    try {
        def from = filters.from ? LocalDate.parse(filters.from) : null
        def to = filters.to ? LocalDate.parse(filters.to) : null
        if (from && to && from > to) {
            return model + [filterError: 'Das Enddatum darf nicht vor dem Startdatum liegen.']
        }
        def zone = ZoneId.of('Europe/Berlin')
        if (from) {
            conditions.add(dateField + ' >= :fromDate')
            parameters.fromDate = Date.from(from.atStartOfDay(zone).toInstant())
        }
        if (to) {
            conditions.add(dateField + ' < :toDate')
            parameters.toDate = Date.from(to.plusDays(1).atStartOfDay(zone).toInstant())
        }
    } catch (DateTimeException ignored) {
        return model + [filterError: 'Bitte geben Sie einen gültigen Datumsbereich an.']
    }

    def em = BeanHelper.entityManager
    String scope = ' from DataEntry a where ' + conditions.join(' and ')
    def count = em.createQuery('select count(a)' + scope, Long)
    def rows = em.createQuery('select a' + scope + ' order by ' + dateField + ' desc, a.id desc', DataEntry)
    parameters.each { key, value ->
        count.setParameter(key, value)
        rows.setParameter(key, value)
    }
    long total = count.singleResult
    int pages = Math.ceil(total / (double) pageSize).intValue()
    int page = Math.min(filters.page, Math.max(1, pages))
    def history = rows.setFirstResult((page - 1) * pageSize).setMaxResults(pageSize).resultList.collect { record ->
        def row = historyRow(record)
        def returnUrl = historyUrl(filters, page)
        row.detailUrl = route + '?page=detail&number=' + row.number +
            (returnUrl.contains('?') ? '&' + returnUrl.split('\\?', 2)[1] : '')
        row
    }
    model + [history: history, total: total, pageNumber: page, pageCount: pages,
        previousUrl: page > 1 ? historyUrl(filters, page - 1) : '',
        nextUrl: page < pages ? historyUrl(filters, page + 1) : '']
}

Map historyRow(DataEntry record) {
    def formatter = DateTimeFormatter.ofPattern('dd.MM.uuuu · HH:mm').withZone(ZoneId.of('Europe/Berlin'))
    def saved = record.getProperty('savedAt') ?: record.created
    [number: record.getProperty('number'), customer: record.getProperty('customerName'),
        date: formatter.format(saved.toInstant()), createdBy: record.getProperty('savedBy') ?: record.createdBy,
        source: record.getProperty('source') ?: 'Archiv', gross: record.getProperty('grossAmount'),
        url: '/api/assets/content/' + record.getProperty('pdfKey')]
}


def template(res, String file, Map model) {
    res.contentType = 'text/html;charset=UTF-8'
    res.writer.write(com.cn.core.common.ServiceExecutionContext.getApplicationContext().getBean(TemplateEngine)
        .merge('invoice', file, model))
    null
}

def mayUseInvoices() {
    ExecutionContext.hasAnyRole(UserRole.ADMIN, UserRole.SYS_ADMIN) ||
        ExecutionContext.currentUser?.securityProfileName == 'invoice-user'
}

String customerSearch(req) {
    (req.getParameter('cq') ?: '').trim().take(120)
}

String customerSearchSuffix(req) {
    def search = customerSearch(req)
    search ? '&cq=' + URLEncoder.encode(search, StandardCharsets.UTF_8) : ''
}

def saveCustomer(req, res, sec) {
    handle(req, res, sec, 'customers') {
        def customer = customerFields.collectEntries { [it, req.getParameter(it)?.trim() ?: ''] }
        requireValue(customer.company, 'Bitte geben Sie einen Firmennamen ein.')
        validateTerms(customer)
        def tx = new TransactionTemplate(sec.transactionManager)
        tx.propagationBehavior = TransactionDefinition.PROPAGATION_REQUIRES_NEW
        def saved
        try {
            synchronized (CSVFormat.class) {
                saved = tx.execute {
                    def records = customerRecords()
                    if (customer.companyId) {
                        def id = req.getParameter('recordId')
                        def record = records.find { it.id.toString() == id && it.getProperty('companyId') == customer.companyId }
                        if (!record || record.version.toString() != req.getParameter('recordVersion')) {
                            throw new ConcurrentModificationException()
                        }
                        def update = DataEntry.create('InvoiceCustomer', customer)
                        update.id = record.id
                        return ServiceUtil.patch(update)
                    }
                    def ids = records.collect { it.getProperty('companyId') }.findAll { it ==~ /[0-9]+/ }
                    customer.companyId = ((ids.collect { new BigInteger(it) }.max() ?: 0) + 1).toString()
                    ServiceUtil.create(DataEntry.create('InvoiceCustomer', customer))
                }
            }
        } catch (ConcurrentModificationException | org.springframework.dao.OptimisticLockingFailureException ignored) {
            res.status = 409
            render(req, res, sec, [page: 'customers', conflict: true,
                error: 'Dieser Kundendatensatz wurde inzwischen geändert. Laden Sie den aktuellen Stand, bevor Sie erneut speichern.'])
            return
        }
        res.sendRedirect(route + '?page=customers&edit=' + URLEncoder.encode(customer.companyId, 'UTF-8') +
            "&recordId=${saved.id}&saved=1" + customerSearchSuffix(req))

    }
}

def manual(req, res, sec) {
    handle(req, res, sec, 'manual') {
        def customer = readCustomers().find { it.companyId == req.getParameter('companyId') }
        requireValue(customer != null, 'Bitte wählen Sie einen Kunden aus.')
        customer += periodFields.collectEntries { [it, req.getParameter(it)] }
        customer.name = customer.company
        validateCustomer(customer)
        def descriptions = req.getParameterValues('Description')?.toList() ?: []
        requireValue(descriptions && descriptions.size() <= 500, 'Bitte erfassen Sie 1 bis 500 Positionen.')
        def source = req.getParameter('copy')
        def signedLines = false
        if (source) {
            def snapshot = source ==~ /[1-9][0-9]{0,8}/ ? storedInvoice(source.toInteger())?.snapshot : null
            signedLines = snapshot?.amounts?.lines?.any { it.quantity < 0 || it.unitPrice < 0 } ?: false
        }
        def items = descriptions.withIndex().collect { description, index ->
            def item = [Pos: (index + 1).toString()]
            (itemFields - 'Pos').each { key ->
                def values = req.getParameterValues(key)
                requireValue(values?.length == descriptions.size(), 'Die Rechnungspositionen sind unvollständig.')
                item[key] = values[index]
            }
            validateItem(item, signedLines)
        }
        deliver(res, [[customer: customer, items: items]], invoiceNumber(req, 1), false)
    }
}

def batch(req, res, sec) {
    handle(req, res, sec, 'batch') {
        def file = req.getPart('csv')
        requireValue(file?.submittedFileName, 'Bitte wählen Sie eine CSV-Datei.')
        requireValue(file.size > 0, 'Die hochgeladene CSV-Datei ist leer.')
        requireValue(file.size <= 2_000_000, 'Die CSV-Datei darf höchstens 2 MB groß sein.')
        def fields = (customerFields - 'companyId') + periodFields
        byte[] bytes = file.inputStream.withCloseable { it.readAllBytes() }
        String contents
        try {
            contents = StandardCharsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(bytes)).toString()
        } catch (CharacterCodingException ignored) {
            throw new IllegalArgumentException('Bitte speichern Sie die Rechnungs-CSV als UTF-8.')
        }
        def rows = readCsv(contents, fields + itemFields)
        requireValue(rows, 'Die CSV-Datei enthält keine Rechnungspositionen.')
        requireValue(rows.size() <= 500, 'Die CSV darf höchstens 500 Positionen enthalten.')
        def invoices = []
        rows.eachWithIndex { row, index ->
            try {
                def customer = fields.collectEntries { [it, row[it]] }
                customer.name = customer.company
                validateCustomer(customer)
                if (!invoices || invoices.last().customer != customer) {
                    invoices.add([customer: customer, items: []])
                }
                def item = itemFields.collectEntries { [it, row[it]] }
                item.Description = item.Description.replace('\\n', '\n')
                invoices.last().items.add(validateItem(item, true))
            } catch (IllegalArgumentException ex) {
                throw new IllegalArgumentException("CSV-Datensatz ${index + 1}: ${ex.message}")
            }
        }
        requireValue(invoices.size() <= 50, 'Pro CSV sind bis zu 50 Rechnungen möglich.')
        int number = invoiceNumber(req, invoices.size())
        if (req.getParameter('preview') == 'true') {
            requireFreeInvoiceNumbers(invoices.indices.collect { assetKey(number + it) })
            previewBatch(res, invoices, number, rows, fields + itemFields)
        } else {
            deliver(res, invoices, number, true)
        }
    }
}

def previewBatch(res, List invoices, int number, List rows, List fields) {
    def entries = invoices.withIndex().collect { invoice, index ->
        def net = invoiceAmounts(invoice.items).net
        [number: number + index, customer: invoice.customer.name, items: invoice.items.size(),
            periodStart: dateValue(invoice.customer.periodStart).toString(),
            periodEnd: dateValue(invoice.customer.periodEnd).toString(),
            net: net.toPlainString()]
    }
    res.contentType = 'application/json;charset=UTF-8'
    res.writer.write(JsonOutput.toJson([
        invoices: entries,
        source: [columns: fields.collect { columnLabel(it) }, rows: rows.collect { row -> fields.collect { row[it] } }]
    ]))
}

Map invoiceAmounts(List items) {
    def lines = items.collect { item ->
        def quantity = new BigDecimal(item.Active)
        def price = money(new BigDecimal(item.Price))
        [position: item.Pos, description: item.Description, quantity: quantity, unit: item.Unit,
            unitPrice: price, net: money(quantity * price)]
    }
    BigDecimal net = lines.sum(0.00) { it.net }
    BigDecimal vat = money(net * 0.19)
    [lines: lines, net: net, vat: vat, gross: net + vat]
}

BigDecimal money(BigDecimal value) {
    value.setScale(2, java.math.RoundingMode.HALF_UP)
}

Map snapshotFor(Map invoice, boolean batch) {
    def customer = customerFields.collectEntries { [it, invoice.customer[it] ?: ''] }
    def formatter = DateTimeFormatter.ofPattern('dd.MM.uuuu')
    [
        customer: customer, source: batch ? 'CSV-Import' : 'Manuelle Rechnung',
        from: dateValue(invoice.customer.periodStart).format(formatter),
        to: dateValue(invoice.customer.periodEnd).format(formatter),
        amounts: invoiceAmounts(invoice.items)
    ]
}

List<DataEntry> datatypeRows(String type, List<Filter> filters, String order) {
    def result = []
    def pageable = PageRequest.of(0, 100, Sort.by(order))
    while (true) {
        def page = ServiceUtil.query(EntityQuery.builder().type(type).filters(filters).pageable(pageable).build())
        result.addAll(page.content)
        if (!page.hasNext()) return result
        pageable = page.nextPageable()
    }
}

List<DataEntry> customerRecords() {
    datatypeRows('InvoiceCustomer', [], 'id')
}

def readCustomers() {
    customerRecords().collect { entry ->
        customerFields.collectEntries { [it, entry.getProperty(it)?.toString() ?: ''] } +
            [recordId: entry.id, recordVersion: entry.version]
    }
}

DataEntry invoiceRecord(int number) {
    ServiceUtil.findOne(EntityQuery.builder().type('IssuedInvoice').filter(new Filter('number', number)).build()).orElse(null)
}

void storeInvoiceRecord(int number, asset, Map snapshot) {
    def fields = [number: number, customerName: asset.description ?: '–', pdfKey: asset.key,
        source: 'Archiv', savedAt: asset.created, savedBy: asset.createdBy]
    if (snapshot) {
        fields += [source: snapshot.source, periodFrom: snapshot.from, periodTo: snapshot.to,
            billingDetails: JsonOutput.toJson(snapshot.customer), netAmount: snapshot.amounts.net,
            vatAmount: snapshot.amounts.vat, grossAmount: snapshot.amounts.gross]
    }
    ServiceUtil.create(DataEntry.create('IssuedInvoice', fields))
    if (snapshot) {
        snapshot.amounts.lines.eachWithIndex { line, index ->
            ServiceUtil.create(DataEntry.create('IssuedInvoiceLine', [invoiceNumber: number, lineOrder: index + 1,
                positionLabel: line.position, description: line.description, quantity: line.quantity.toString(),
                unit: line.unit, unitPrice: line.unitPrice, netAmount: line.net]))
        }
    }
}

def migrateLegacyInvoiceData(req, res, sec) {
    if (!ExecutionContext.hasAnyRole(UserRole.SYS_ADMIN)) {
        res.sendError(403)
        return null
    }
    if (customerRecords().isEmpty() && customersFile.isFile()) {
        readCsv(Files.readString(customersFile.toPath()), customerFields).each { customer ->
            ServiceUtil.create(DataEntry.create('InvoiceCustomer', customer))
        }
    }
    def assetService = ServiceExecutionContext.applicationContext.getBean(AssetContentService)
    assets().findByTenantNameAndKeyLike(ExecutionContext.currentTenantName, issuedPrefix + '%.pdf').each { asset ->
        int number = assetNumber(asset.key)
        def entry = invoiceRecord(number)
        if (entry == null) {
            def jsonKey = snapshotKey(number)
            def snapshot = assets().findByTenantNameAndKey(ExecutionContext.currentTenantName, jsonKey) ?
                assetService.getData(jsonKey).withCloseable { contents -> new JsonSlurper().parse(contents, 'UTF-8') } : null
            storeInvoiceRecord(number, asset, snapshot)
        } else if (entry.getProperty('savedAt') == null) {
            def update = DataEntry.create('IssuedInvoice', [savedAt: asset.created, savedBy: asset.createdBy,
                source: entry.getProperty('source') ?: 'Archiv'])
            update.id = entry.id
            ServiceUtil.patch(update)
        }
    }
    res.status = 204
    null
}

def readCsv(String contents, List fields) {
    try {
        def format = CSVFormat.DEFAULT.builder().setHeader().setSkipHeaderRecord(true).build()
        CSVParser.parse(contents.replaceFirst('^\uFEFF', ''), format).withCloseable { parser ->
            def missing = fields - parser.headerNames
            requireValue(!missing, 'CSV-Spalten fehlen: ' + missing.join(', '))
            parser.records.collect { row ->
                requireValue(row.consistent, 'Eine CSV-Zeile hat eine abweichende Spaltenzahl.')
                fields.collectEntries { [it, row.get(it)] }
            }
        }
    } catch (IOException | UncheckedIOException ignored) {
        throw new IllegalArgumentException('Die CSV-Datei konnte nicht gelesen werden.')
    }
}

def validateTerms(Map customer) {
    requireValue(!customer.paymentTerms || customer.paymentTerms ==~ /[0-9]{1,4}/, 'Bitte prüfen Sie das Zahlungsziel.')
}

def validateCustomer(Map customer) {
    ['company', 'street', 'zip', 'city'].each { key ->
        requireValue(customer[key]?.trim(), 'Firmenname, Straße, Postleitzahl und Ort sind erforderlich.')
    }
    validateTerms(customer)
    requireValue(dateValue(customer.periodEnd) >= dateValue(customer.periodStart),
        'Das Leistungsende darf nicht vor dem Leistungsbeginn liegen.')
}

def dateValue(String value) {
    for (String pattern : ['uuuu-MM-dd', 'dd.MM.uuuu', 'dd/MM/uuuu']) {
        try {
            return LocalDate.parse(value ?: '', DateTimeFormatter.ofPattern(pattern).withResolverStyle(ResolverStyle.STRICT))
        } catch (DateTimeParseException ignored) {
            // Try the next supported CSV date format.
        }
    }
    throw new IllegalArgumentException('Bitte prüfen Sie den Leistungszeitraum.')
}

def validateItem(Map item, boolean signed = false) {
    requireValue(item.Pos?.trim() && item.Description?.trim() && item.Unit?.trim(), 'Eine Rechnungsposition ist unvollständig.')
    ['Active', 'Price'].each { key ->
        def pattern = signed ? /-?[0-9]{1,10}([.,][0-9]{1,6})?/ : /[0-9]{1,10}([.,][0-9]{1,6})?/
        requireValue(item[key] ==~ pattern, 'Bitte prüfen Sie Menge und Nettopreis.')
        item[key] = item[key].replace(',', '.')
    }
    item
}

def exportSavedInvoices(req, res, sec) {
    handle(req, res, sec, 'history') {
        def selected = req.getParameterValues('number')?.toList() ?: []
        requireValue(selected && selected.size() <= 50, 'Bitte wählen Sie 1 bis 50 Rechnungen aus.')
        requireValue(selected.every { it ==~ /[1-9][0-9]{0,8}/ }, 'Die Auswahl enthält eine ungültige Rechnungsnummer.')

        def numbers = selected.collect { it.toInteger() }.unique()
        def service = ServiceExecutionContext.applicationContext.getBean(AssetContentService)
        def pdfs = []
        int total = 0
        numbers.each { number ->
            def record = invoiceRecord(number)
            def key = record?.getProperty('pdfKey')
            requireValue(key == assetKey(number), "Rechnung ${number} ist nicht mehr verfügbar.")
            def existing = assets().findByTenantNameAndKey(ExecutionContext.currentTenantName, key)
            requireValue(existing?.contentType == 'application/pdf', "Rechnung ${number} ist nicht mehr verfügbar.")
            def asset = service.getAsset(key)
            requireValue(asset.size <= maxPdfBytes, "Rechnung ${number} ist zu groß für den Sammeldownload.")
            byte[] pdf = service.getData(key).withCloseable { file ->
                if (file == null) throw new IOException("Missing PDF asset ${key}")
                file.readNBytes(maxPdfBytes + 1)
            }
            requireValue(pdf.length == asset.size, "Die PDF-Datei für Rechnung ${number} ist unvollständig.")
            requireValue(pdf.length <= maxPdfBytes, "Rechnung ${number} ist zu groß für den Sammeldownload.")
            total += pdf.length
            requireValue(total <= 64_000_000, 'Bitte wählen Sie für den Sammeldownload weniger Rechnungen aus.')
            pdfs.add(pdf)
        }

        def stamp = LocalDate.now(ZoneId.of('Europe/Berlin')).toString()
        byte[] zip = makeZip(numbers, pdfs)
        res.contentType = 'application/zip'
        res.setHeader('Content-Disposition', 'attachment; filename="rechnungen-' + stamp + '.zip"')
        res.setContentLength(zip.length)
        res.outputStream.write(zip)
    }
}

int invoiceNumber(req, int count) {
    def number = req.getParameter('number')
    requireValue(number ==~ /[1-9][0-9]{0,8}/, 'Bitte prüfen Sie die Rechnungsnummer.')
    int first = number.toInteger()
    requireValue(first + count - 1 <= 999999999, 'Der Rechnungsnummernbereich ist zu groß.')
    first
}

def deliver(res, List invoices, int number, boolean archive) {
    def keys = invoices.indices.collect { assetKey(number + it) }
    requireFreeInvoiceNumbers(keys)
    def pdfs = []
    int total = 0
    invoices.eachWithIndex { invoice, index ->
        byte[] pdf = FacturX.render(number + index, invoice, invoiceAmounts(invoice.items),
            dateValue(invoice.customer.periodStart), dateValue(invoice.customer.periodEnd))
        requireValue(pdf.length <= maxPdfBytes, 'Eine erzeugte PDF-Datei überschreitet die maximale Größe.')
        total += pdf.length
        requireValue(total <= 64_000_000, 'Die erzeugten PDFs überschreiten die maximale Gesamtgröße.')
        pdfs.add(pdf)
    }
    byte[] content = archive ? makeZip(invoices.indices.collect { number + it }, pdfs) : pdfs[0]
    persistInvoices(keys, invoices, pdfs, archive)
    res.contentType = archive ? 'application/zip' : 'application/pdf'
    def filename = archive ? "testrechnungen-${number}.zip" : "rechnung-${number}.pdf"
    res.setHeader('Content-Disposition', 'attachment; filename="' + filename + '"')
    res.outputStream.write(content)
}

byte[] makeZip(List<Integer> numbers, List<byte[]> pdfs) {
    def out = new ByteArrayOutputStream()
    new ZipOutputStream(out).withCloseable { zip ->
        pdfs.eachWithIndex { pdf, index ->
            zip.putNextEntry(new ZipEntry("rechnung-${numbers[index]}.pdf"))
            zip.write(pdf)
            zip.closeEntry()
        }
    }
    out.toByteArray()
}

def requireFreeInvoiceNumbers(List<String> keys) {
    def taken = keys.find { key ->
        assets().findByTenantNameAndKey(ExecutionContext.currentTenantName, key) != null ||
            invoiceRecord(assetNumber(key)) != null
    }
    requireValue(taken == null, taken ? "Rechnung ${assetNumber(taken)} ist bereits vorhanden." : '')
}

def persistInvoices(List<String> keys, List invoices, List<byte[]> pdfs, boolean batch) {
    def context = ServiceExecutionContext.applicationContext
    def assetService = context.getBean(AssetContentService)
    def hosting = context.getBean('assetsHostingService', IHostingService)
    def tx = new TransactionTemplate(context.getBean(ServiceExecutionContext).transactionManager)
    tx.propagationBehavior = TransactionDefinition.PROPAGATION_REQUIRES_NEW

    // The local Holster has one Core JVM. Keep the duplicate check and commit under the same lock.
    synchronized (AssetContentService.class) {
        def attempted = []
        try {
            tx.executeWithoutResult {
                requireFreeInvoiceNumbers(keys)
                keys.eachWithIndex { key, index ->
                    attempted.add(key)
                    def description = invoices[index].customer.name.take(255)
                    def asset = assetService.upload(key, new ByteArrayInputStream(pdfs[index]), 'application/pdf', description)
                    storeInvoiceRecord(assetNumber(key), asset, snapshotFor(invoices[index], batch))

                }
            }
        } catch (Exception ex) {
            // Hosted bytes are outside the database transaction.
            attempted.each { key ->
                try {
                    if (assets().findByTenantNameAndKey(ExecutionContext.currentTenantName, key) == null) {
                        hosting.delete(key)
                    }
                } catch (Exception cleanupError) {
                    LoggerFactory.getLogger('invoice-workspace').warn('Could not clean up asset {}', key, cleanupError)
                }
            }
            throw ex
        }
    }
}


def handle(req, res, sec, String page, Closure action) {
    if (!mayUseInvoices()) {
        res.sendError(ExecutionContext.currentUser == null ? 401 : 403)
        return null
    }
    try {
        def origin = req.getHeader('Origin')
        requireValue(origin == System.getenv('INVOICE_ORIGIN'), 'Diese Anfrage ist nicht zulässig.')
        action()
    } catch (IllegalArgumentException ex) {
        res.status = 400
        render(req, res, sec, [page: page, error: ex.message])
    } catch (IOException ex) {
        res.status = 503
        render(req, res, sec, [page: page, error: 'Ein lokaler Dienst ist derzeit nicht erreichbar.'])
    }
    null
}

def requireValue(value, String message) {
    if (!value) {
        throw new IllegalArgumentException(message)
    }
}
