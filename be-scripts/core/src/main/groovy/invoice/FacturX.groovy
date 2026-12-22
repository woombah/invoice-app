import com.lowagie.text.Document
import com.lowagie.text.Element
import com.lowagie.text.Font
import com.lowagie.text.Image
import com.lowagie.text.PageSize
import com.lowagie.text.Paragraph
import com.lowagie.text.Phrase
import com.lowagie.text.pdf.BaseFont
import com.lowagie.text.pdf.PdfPCell
import com.lowagie.text.pdf.PdfPTable
import com.lowagie.text.pdf.PdfWriter
import groovy.xml.MarkupBuilder
import org.apache.pdfbox.Loader
import org.apache.pdfbox.cos.COSArray
import org.apache.pdfbox.cos.COSName
import org.apache.pdfbox.pdmodel.PDDocumentNameDictionary
import org.apache.pdfbox.pdmodel.PDEmbeddedFilesNameTreeNode
import org.apache.pdfbox.pdmodel.common.PDMetadata
import org.apache.pdfbox.pdmodel.common.filespecification.PDComplexFileSpecification
import org.apache.pdfbox.pdmodel.common.filespecification.PDEmbeddedFile
import org.apache.pdfbox.pdmodel.graphics.color.PDOutputIntent

import java.awt.Color
import java.awt.color.ColorSpace
import java.awt.color.ICC_Profile
import java.nio.charset.StandardCharsets
import java.nio.file.Path
import java.text.NumberFormat
import java.time.LocalDate
import java.time.OffsetDateTime
import java.time.ZoneId
import java.time.format.DateTimeFormatter
import javax.xml.XMLConstants
import javax.xml.parsers.DocumentBuilderFactory
import javax.xml.transform.Templates
import javax.xml.transform.TransformerFactory
import javax.xml.transform.stream.StreamResult
import javax.xml.transform.stream.StreamSource
import javax.xml.validation.Schema
import javax.xml.validation.SchemaFactory

class FacturX {
    private static final Path RESOURCES = Path.of('/invoice-resources')
    private static final String XML_FILENAME = 'factur-x.xml'
    private static final String FX = 'urn:factur-x:pdfa:CrossIndustryDocument:invoice:1p0#'
    private static final String SELLER = 'COSBOO GmbH'
    private static final String IBAN = 'DE05100208900024238911'
    private static final String BIC = 'HYVEDEMM488'
    private static final ZoneId BERLIN = ZoneId.of('Europe/Berlin')
    private static final DateTimeFormatter GERMAN_DATE = DateTimeFormatter.ofPattern('dd.MM.uuuu')

    private static class Validation {
        static final Path DIRECTORY = RESOURCES.resolve('validation')
        static final Schema SCHEMA = schema()
        static final Templates RULES = rules()

        static Schema schema() {
            def factory = SchemaFactory.newInstance(XMLConstants.W3C_XML_SCHEMA_NS_URI)
            factory.setProperty(XMLConstants.ACCESS_EXTERNAL_DTD, '')
            factory.setProperty(XMLConstants.ACCESS_EXTERNAL_SCHEMA, 'file')
            factory.newSchema(DIRECTORY.resolve('Factur-X_EN16931.xsd').toFile())
        }

        static Templates rules() {
            def jar = Path.of('/invoice-deps/Saxon-HE-10.6.jar').toUri().toURL()
            def loader = new URLClassLoader([jar] as URL[], FacturX.class.classLoader)
            def factory = TransformerFactory.newInstance('net.sf.saxon.TransformerFactoryImpl', loader)
            factory.newTemplates(new StreamSource(DIRECTORY.resolve('FACTUR-X_EN16931.xslt').toFile()))
        }
    }

    static byte[] render(int number, Map invoice, Map amounts, LocalDate from, LocalDate to) {
        def now = OffsetDateTime.now(BERLIN)
        def date = now.toLocalDate()
        def xml = cii(number, invoice.customer, amounts, date, from, to)
        validate(xml)
        byte[] visible = visiblePdf(number, invoice.customer, amounts, date, from, to)
        embed(visible, xml, number, now)
    }

    private static void validate(byte[] xml) {
        try {
            Validation.SCHEMA.newValidator().validate(new StreamSource(new ByteArrayInputStream(xml)))
            def transformer = Validation.RULES.newTransformer()
            transformer.URIResolver = { href, base ->
                if (href != 'FACTUR-X_EN16931_codedb.xml') {
                    throw new javax.xml.transform.TransformerException('Unsupported validation resource')
                }
                new StreamSource(Validation.DIRECTORY.resolve(href).toFile())
            }
            def result = new ByteArrayOutputStream()
            transformer.transform(new StreamSource(new ByteArrayInputStream(xml)), new StreamResult(result))
            def parser = DocumentBuilderFactory.newInstance()
            parser.namespaceAware = true
            parser.setFeature('http://apache.org/xml/features/disallow-doctype-decl', true)
            def assertions = parser.newDocumentBuilder().parse(new ByteArrayInputStream(result.toByteArray()))
                .getElementsByTagNameNS('http://purl.oclc.org/dsdl/svrl', 'failed-assert')
            for (int i = 0; i < assertions.length; i++) {
                def rule = assertions.item(i)
                if (rule.getAttribute('flag') != 'warning') {
                    throw new IllegalArgumentException('Factur-X-Regel verletzt: ' + rule.getAttribute('id'))
                }
            }
        } catch (org.xml.sax.SAXException error) {
            throw new IllegalArgumentException('Das erzeugte Factur-X-XML ist ungültig.', error)
        }
    }

    private static byte[] cii(int number, Map customer, Map amounts, LocalDate issued, LocalDate from, LocalDate to) {
        def text = new StringWriter()
        def xml = new MarkupBuilder(text)
        xml.mkp.xmlDeclaration(version: '1.0', encoding: 'UTF-8')
        def day = { date -> date.format(DateTimeFormatter.BASIC_ISO_DATE) }
        def unitCode = { unit -> unit.trim().toLowerCase(Locale.ROOT) == 'monat' ? 'MON' : 'C62' }
        int terms = (customer.paymentTerms ?: '0').toInteger()
        xml.'rsm:CrossIndustryInvoice'(
            'xmlns:rsm': 'urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100',
            'xmlns:ram': 'urn:un:unece:uncefact:data:standard:ReusableAggregateBusinessInformationEntity:100',
            'xmlns:udt': 'urn:un:unece:uncefact:data:standard:UnqualifiedDataType:100'
        ) {
            'rsm:ExchangedDocumentContext' {
                'ram:GuidelineSpecifiedDocumentContextParameter' { 'ram:ID'('urn:cen.eu:en16931:2017') }
            }
            'rsm:ExchangedDocument' {
                'ram:ID'(number)
                'ram:TypeCode'('380')
                'ram:IssueDateTime' { 'udt:DateTimeString'(format: '102', day(issued)) }
            }
            'rsm:SupplyChainTradeTransaction' {
                amounts.lines.each { line ->
                    'ram:IncludedSupplyChainTradeLineItem' {
                        'ram:AssociatedDocumentLineDocument' { 'ram:LineID'(line.position) }
                        'ram:SpecifiedTradeProduct' { 'ram:Name'(line.description.replace('\n', ' ')) }
                        'ram:SpecifiedLineTradeAgreement' {
                            'ram:NetPriceProductTradePrice' { 'ram:ChargeAmount'(line.unitPrice.toPlainString()) }
                        }
                        'ram:SpecifiedLineTradeDelivery' {
                            'ram:BilledQuantity'(unitCode: unitCode(line.unit), line.quantity.toPlainString())
                        }
                        'ram:SpecifiedLineTradeSettlement' {
                            'ram:ApplicableTradeTax' {
                                'ram:TypeCode'('VAT')
                                'ram:CategoryCode'('S')
                                'ram:RateApplicablePercent'('19.00')
                            }
                            'ram:SpecifiedTradeSettlementLineMonetarySummation' {
                                'ram:LineTotalAmount'(line.net.toPlainString())
                            }
                        }
                    }
                }
                'ram:ApplicableHeaderTradeAgreement' {
                    'ram:BuyerReference'(customer.orderRef ?: 'N/A')
                    'ram:SellerTradeParty' {
                        'ram:Name'(SELLER)
                        'ram:PostalTradeAddress' {
                            'ram:PostcodeCode'('12489')
                            'ram:LineOne'('Am Studio 20A')
                            'ram:CityName'('Berlin')
                            'ram:CountryID'('DE')
                        }
                        'ram:SpecifiedTaxRegistration' { 'ram:ID'(schemeID: 'VA', 'DE254250398') }
                    }
                    'ram:BuyerTradeParty' {
                        'ram:Name'(customer.name)
                        'ram:PostalTradeAddress' {
                            'ram:PostcodeCode'(customer.zip)
                            'ram:LineOne'(address(customer))
                            'ram:CityName'(customer.city)
                            'ram:CountryID'('DE')
                        }
                    }
                }
                'ram:ApplicableHeaderTradeDelivery' {
                    'ram:ActualDeliverySupplyChainEvent' {
                        'ram:OccurrenceDateTime' { 'udt:DateTimeString'(format: '102', day(to)) }
                    }
                }
                'ram:ApplicableHeaderTradeSettlement' {
                    'ram:InvoiceCurrencyCode'('EUR')
                    'ram:SpecifiedTradeSettlementPaymentMeans' {
                        'ram:TypeCode'('58')
                        'ram:Information'('SEPA credit transfer')
                        'ram:PayeePartyCreditorFinancialAccount' { 'ram:IBANID'(IBAN) }
                        'ram:PayeeSpecifiedCreditorFinancialInstitution' { 'ram:BICID'(BIC) }
                    }
                    'ram:ApplicableTradeTax' {
                        'ram:CalculatedAmount'(amounts.vat.toPlainString())
                        'ram:TypeCode'('VAT')
                        'ram:BasisAmount'(amounts.net.toPlainString())
                        'ram:CategoryCode'('S')
                        'ram:RateApplicablePercent'('19.00')
                    }
                    'ram:BillingSpecifiedPeriod' {
                        'ram:StartDateTime' { 'udt:DateTimeString'(format: '102', day(from)) }
                        'ram:EndDateTime' { 'udt:DateTimeString'(format: '102', day(to)) }
                    }
                    'ram:SpecifiedTradePaymentTerms' {
                        'ram:Description'(paymentTerms(terms))
                        'ram:DueDateDateTime' { 'udt:DateTimeString'(format: '102', day(issued.plusDays(terms))) }
                    }
                    'ram:SpecifiedTradeSettlementHeaderMonetarySummation' {
                        'ram:LineTotalAmount'(amounts.net.toPlainString())
                        'ram:TaxBasisTotalAmount'(amounts.net.toPlainString())
                        'ram:TaxTotalAmount'(currencyID: 'EUR', amounts.vat.toPlainString())
                        'ram:GrandTotalAmount'(amounts.gross.toPlainString())
                        'ram:DuePayableAmount'(amounts.gross.toPlainString())
                    }
                }
            }
        }
        text.toString().getBytes(StandardCharsets.UTF_8)
    }

    private static String address(Map customer) {
        [customer.street, customer.streetNo].findAll { it }.join(' ')
    }

    private static String paymentTerms(int terms) {
        terms > 0 ? "Zahlbar innerhalb von ${terms} Tagen ohne Abzug." : 'Zahlbar ohne Abzug.'
    }

    private static byte[] visiblePdf(int number, Map customer, Map amounts, LocalDate date, LocalDate from, LocalDate to) {
        def out = new ByteArrayOutputStream()
        def document = new Document(PageSize.A4, 48, 48, 42, 48)
        PdfWriter.getInstance(document, out)
        def normal = new Font(BaseFont.createFont(RESOURCES.resolve('DejaVuSans.ttf').toString(), BaseFont.IDENTITY_H, BaseFont.EMBEDDED), 9)
        def bold = new Font(BaseFont.createFont(RESOURCES.resolve('DejaVuSans-Bold.ttf').toString(), BaseFont.IDENTITY_H, BaseFont.EMBEDDED), 9)
        def heading = new Font(bold)
        heading.size = 19
        def euro = NumberFormat.getCurrencyInstance(Locale.GERMANY)
        document.addTitle("Rechnung ${number}")
        document.addAuthor(SELLER)
        document.open()
        try {
            def logo = Image.getInstance(RESOURCES.resolve('cosboo.png').toString())
            logo.scaleToFit(140, 50)
            logo.alignment = Element.ALIGN_RIGHT
            document.add(logo)
            paragraph(document, 'COSBOO GmbH · Am Studio 20A · 12489 Berlin', normal, 9)
            def contact = [customer.salutation, customer.firstName, customer.lastName].findAll { it }.join(' ')
            paragraph(document, [customer.name, contact, address(customer), "${customer.zip} ${customer.city}"].findAll { it }.join('\n'), normal, 16)
            paragraph(document, "Rechnung ${number}", heading, 6)
            paragraph(document, "Rechnungsdatum: ${date.format(GERMAN_DATE)}\nLeistungszeitraum: ${from.format(GERMAN_DATE)} – ${to.format(GERMAN_DATE)}", normal, 7)
            if (customer.orderRef) {
                paragraph(document, "Auftragsreferenz: ${customer.orderRef}", normal, 7)
            }
            def contract = [customer.contract1, customer.contractDate, customer.contract2].findAll { it }.join(' ')
            if (contract) paragraph(document, contract, normal, 10)
            def table = new PdfPTable([.55f, 3.8f, .8f, .8f, 1.15f, 1.2f] as float[])
            table.widthPercentage = 100
            table.headerRows = 1
            table.splitLate = false
            table.spacingBefore = 9
            ['Pos.', 'Beschreibung', 'Menge', 'Einheit', 'Nettopreis', 'Netto'].eachWithIndex { value, index ->
                table.addCell(cell(value, bold, index == 2 || index >= 4, true))
            }
            amounts.lines.each { line ->
                [line.position, line.description, line.quantity.stripTrailingZeros().toPlainString().replace('.', ','),
                    line.unit, euro.format(line.unitPrice), euro.format(line.net)].eachWithIndex { value, index ->
                    table.addCell(cell(value, normal, index == 2 || index >= 4, false))
                }
            }
            document.add(table)
            def totals = new PdfPTable([2f, 1f] as float[])
            totals.widthPercentage = 48
            totals.horizontalAlignment = Element.ALIGN_RIGHT
            totals.spacingBefore = 10
            [['Netto', amounts.net], ['Mehrwertsteuer (19 %)', amounts.vat], ['Gesamtbetrag', amounts.gross]].eachWithIndex { row, index ->
                def font = index == 2 ? bold : normal
                totals.addCell(cell(row[0], font, false, index == 2))
                totals.addCell(cell(euro.format(row[1]), font, true, index == 2))
            }
            document.add(totals)
            paragraph(document, paymentTerms((customer.paymentTerms ?: '0').toInteger()), normal, 6)
            paragraph(document, "HypoVereinsbank · IBAN ${IBAN} · BIC ${BIC}\nBitte geben Sie die Rechnungsnummer im Verwendungszweck an.", normal, 12)
            paragraph(document, 'USt-IdNr. DE254250398 · Amtsgericht Charlottenburg · HRB 107345 B', normal, 0)
        } finally {
            document.close()
        }
        out.toByteArray()
    }

    private static void paragraph(Document document, String text, Font font, float spacing) {
        def paragraph = new Paragraph(text, font)
        paragraph.spacingAfter = spacing
        document.add(paragraph)
    }

    private static PdfPCell cell(Object text, Font font, boolean right, boolean header) {
        def cell = new PdfPCell(new Phrase(text.toString(), font))
        cell.padding = 5
        cell.borderColor = new Color(217, 225, 235)
        if (header) cell.backgroundColor = new Color(239, 244, 249)
        if (right) cell.horizontalAlignment = Element.ALIGN_RIGHT
        cell
    }

    private static byte[] embed(byte[] visible, byte[] xml, int number, OffsetDateTime date) {
        def out = new ByteArrayOutputStream()
        Loader.loadPDF(visible).withCloseable { document ->
            // OpenPDF's subset CIDSet can omit embedded glyphs. PDF/A-3 permits leaving it out.
            document.pages.each { page ->
                page.resources.fontNames.each { name -> page.resources.getFont(name).fontDescriptor?.setCIDSet(null) }
            }
            document.version = 1.7f
            def catalog = document.documentCatalog
            catalog.language = 'de-DE'
            def color = ICC_Profile.getInstance(ColorSpace.CS_sRGB).data
            def intent = new PDOutputIntent(document, new ByteArrayInputStream(color))
            intent.info = 'sRGB IEC61966-2.1'
            intent.outputCondition = intent.info
            intent.outputConditionIdentifier = intent.info
            intent.registryName = 'http://www.color.org'
            catalog.addOutputIntent(intent)

            def attachment = new PDEmbeddedFile(document, new ByteArrayInputStream(xml))
            attachment.subtype = 'text/xml'
            attachment.size = xml.length
            attachment.creationDate = GregorianCalendar.from(date.toZonedDateTime())
            attachment.modDate = attachment.creationDate
            def spec = new PDComplexFileSpecification()
            spec.file = XML_FILENAME
            spec.fileUnicode = XML_FILENAME
            spec.fileDescription = 'Factur-X'
            spec.embeddedFile = attachment
            spec.embeddedFileUnicode = attachment
            spec.COSObject.setName(COSName.getPDFName('AFRelationship'), 'Alternative')
            def tree = new PDEmbeddedFilesNameTreeNode()
            tree.names = [(XML_FILENAME): spec]
            def names = new PDDocumentNameDictionary(catalog)
            names.embeddedFiles = tree
            catalog.names = names
            def associated = new COSArray()
            associated.add(spec.COSObject)
            catalog.COSObject.setItem(COSName.getPDFName('AF'), associated)

            def info = document.documentInformation
            info.producer = 'ARGO Core'
            info.creator = 'ARGO Rechnungsverwaltung'
            info.creationDate = GregorianCalendar.from(date.toZonedDateTime())
            info.modificationDate = info.creationDate
            def metadata = new PDMetadata(document)
            metadata.importXMPMetadata(xmp(number, date))
            catalog.metadata = metadata
            document.save(out)
        }
        out.toByteArray()
    }

    private static byte[] xmp(int number, OffsetDateTime date) {
        def properties = ['DocumentFileName', 'DocumentType', 'Version', 'ConformanceLevel'].collect { name ->
            """<rdf:li rdf:parseType="Resource"><pdfaProperty:name>${name}</pdfaProperty:name>
<pdfaProperty:valueType>Text</pdfaProperty:valueType><pdfaProperty:category>external</pdfaProperty:category>
<pdfaProperty:description>Factur-X ${name}</pdfaProperty:description></rdf:li>"""
        }.join()
        """<?xpacket begin="﻿" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/">
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
<rdf:Description rdf:about="" xmlns:pdfaid="http://www.aiim.org/pdfa/ns/id/" pdfaid:part="3" pdfaid:conformance="B"/>
<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:pdf="http://ns.adobe.com/pdf/1.3/" xmlns:xmp="http://ns.adobe.com/xap/1.0/">
<dc:title><rdf:Alt><rdf:li xml:lang="x-default">Rechnung ${number}</rdf:li></rdf:Alt></dc:title>
<dc:creator><rdf:Seq><rdf:li>COSBOO GmbH</rdf:li></rdf:Seq></dc:creator>
<pdf:Producer>ARGO Core</pdf:Producer><xmp:CreatorTool>ARGO Rechnungsverwaltung</xmp:CreatorTool>
<xmp:CreateDate>${date}</xmp:CreateDate><xmp:ModifyDate>${date}</xmp:ModifyDate>
</rdf:Description>
<rdf:Description rdf:about="" xmlns:fx="${FX}" fx:DocumentType="INVOICE" fx:DocumentFileName="${XML_FILENAME}" fx:Version="1.0" fx:ConformanceLevel="EN 16931"/>
<rdf:Description rdf:about="" xmlns:pdfaExtension="http://www.aiim.org/pdfa/ns/extension/" xmlns:pdfaSchema="http://www.aiim.org/pdfa/ns/schema#" xmlns:pdfaProperty="http://www.aiim.org/pdfa/ns/property#">
<pdfaExtension:schemas><rdf:Bag><rdf:li rdf:parseType="Resource"><pdfaSchema:schema>Factur-X PDF/A Extension Schema</pdfaSchema:schema>
<pdfaSchema:namespaceURI>${FX}</pdfaSchema:namespaceURI><pdfaSchema:prefix>fx</pdfaSchema:prefix>
<pdfaSchema:property><rdf:Seq>${properties}</rdf:Seq></pdfaSchema:property></rdf:li></rdf:Bag></pdfaExtension:schemas>
</rdf:Description>
</rdf:RDF></x:xmpmeta>
<?xpacket end="w"?>""".getBytes(StandardCharsets.UTF_8)
    }
}
