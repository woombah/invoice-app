<#ftl output_format="HTML" auto_esc=true>
<!doctype html>
<html lang="de" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rechnungsverwaltung</title>
<link rel="stylesheet" href="/assets/invoice/nx.css">
<link rel="stylesheet" href="/assets/invoice/workspace.css">
<script defer src="/assets/invoice/nx.umd.js"></script>
<script defer src="/assets/invoice/nx-de.js"></script>
<script defer src="/assets/invoice/workspace.js"></script>
</head>
<body class="workspace">
<aside class="sidebar">
<a class="brand" href="${o.route}"><img src="/assets/invoice/cosboo.png" width="116" height="38" alt="COSBOO"></a>
<nav aria-label="Rechnungsverwaltung">
<#list [['history','Rechnungen'],['customers','Kunden'],['batch','CSV-Import']] as link>
<nx-button href="${o.route}?page=${link[0]}" full-width <#if o.page == link[0]>variant="secondary" aria-current="page"<#else>variant="ghost"</#if>>${link[1]}</nx-button>
</#list>
</nav>
<form data-session="logout" action="/api/logoff" method="post" class="account">
<span>${o.username}</span>
<nx-button type="submit" variant="ghost" size="sm">Abmelden</nx-button>
<nx-alert class="notice" variant="destructive" role="alert" hidden></nx-alert>
</form>
</aside>
<main class="content">
<#setting locale="de_DE">
<#setting number_format="0.00">
<#if o.page == 'detail'><nx-button class="detail-back" href="${o.historyUrl}" variant="ghost">← Rechnungen</nx-button></#if>
<header class="page-header">
<h1><#switch o.page><#case "history">Rechnungen<#break><#case "detail"><#if o.invoiceDetail?has_content>Rechnung ${o.invoiceDetail.number?c}<#else>Rechnung nicht gefunden</#if><#break><#case "customers"><#if o.selected?has_content>${o.selected.company}<#elseif o.newCustomer>Neuer Kunde<#else>Kunden</#if><#break><#case "batch">CSV-Import<#break><#default>Neue Rechnung</#switch></h1>
<#if o.page == 'history'><nx-button href="${o.route}?page=manual" icon="plus">Neue Rechnung</nx-button>
<#elseif o.page == 'detail' && o.invoiceDetail?has_content>
<div class="page-actions">
<#if o.invoiceDetail.snapshot??><nx-button href="${o.route}?page=manual&amp;copy=${o.invoiceDetail.number?c}" variant="outline" icon="copy">Als Entwurf übernehmen</nx-button></#if>
<nx-button href="${o.invoiceDetail.url}" icon="download">PDF herunterladen</nx-button>
</div>
<#elseif o.page == 'customers'>
<#if o.selected?has_content><div class="page-actions">
<nx-button href="${o.route}?q=${o.selected.company?url('UTF-8')}" variant="ghost" icon="search">Rechnungen suchen</nx-button>
<nx-button href="${o.route}?page=manual&amp;customer=${o.selected.companyId?url('UTF-8')}" variant="outline" icon="plus">Rechnung für diesen Kunden</nx-button>
</div><#elseif !o.newCustomer><nx-button data-new-customer href="${o.customerListUrl}&amp;new=1" icon="plus">Kunden anlegen</nx-button></#if>
<#elseif o.page == 'manual'><nx-button href="${o.route}" variant="ghost">Zu den Rechnungen</nx-button></#if>
</header>
<#if o.error??><nx-alert class="notice" data-server-error variant="destructive" role="alert">${o.error}</nx-alert></#if>
<#if o.page == 'history'>
<section class="panel ledger" aria-labelledby="issued-title"><nx-card padding="false">
<header class="section-header ledger-header">
<div class="ledger-heading"><h2 id="issued-title">Erstellt</h2><nx-badge variant="secondary" aria-label="${o.total?c} Rechnungen">${o.total?c}</nx-badge></div>
</header>
<form class="history-filters" action="${o.route}">
<nx-input label="Rechnungsnummer oder Kunde" name="q" type="search" value="${o.filters.query?has_content?then(o.filters.query, o.filters.invoice)}" maxlength="120"></nx-input>
<div class="history-dates">
<nx-datepicker label="Erstellt ab" name="from" placeholder="Datum auswählen" value="${o.filters.from}"></nx-datepicker>
<nx-datepicker label="Erstellt bis" name="to" placeholder="Datum auswählen" value="${o.filters.to}"></nx-datepicker>
</div>
<div class="history-actions">
<nx-button type="submit" variant="outline" icon="search">Suchen</nx-button>
<#if o.hasFilters><nx-button href="${o.route}" variant="ghost">Filter zurücksetzen</nx-button></#if>
</div>
</form>
<#if o.filterError??><div class="history-error"><nx-alert variant="destructive" role="alert">${o.filterError}</nx-alert></div></#if>
<#if o.history?has_content>
<form class="history-export" action="${o.actions}/export" method="post" data-download data-history-export>
<div class="table-wrap ledger-table"><nx-grid dense hoverable checkbox-selection selectable="multiple" data-history-grid></nx-grid><template data-grid="true"><table>
<thead><tr><th scope="col">Nr.</th><th scope="col">Kunde</th><th scope="col" data-compact-hide>Erstellt am</th><th scope="col" data-compact-hide>Quelle</th><th scope="col" data-compact-hide class="numeric">Brutto</th><th scope="col" aria-label="Aktionen"></th></tr></thead>
<tbody>
<#list o.history as invoice>
<tr data-row-id="${invoice.number?c}">

<td><nx-button variant="link" size="sm" href="${invoice.detailUrl}">${invoice.number?c}</nx-button></td>
<td>${invoice.customer}<small data-compact-only>${invoice.date}<#if invoice.gross??> · ${invoice.gross?string["#,##0.00"]} €</#if></small></td>
<td class="alt-mobile">${invoice.date}</td>
<td class="ledger-source">${invoice.source}</td>
<td class="ledger-gross numeric"><#if invoice.gross??>${invoice.gross?string["#,##0.00"]} €<#else>–</#if></td>
<td><nx-button variant="outline" size="sm" icon="download" href="${invoice.url}" aria-label="PDF für Rechnung ${invoice.number?c} herunterladen">PDF</nx-button></td>
</tr>
</#list>
</tbody>
</table></template></div>
<div class="history-export-footer">
<span data-selection-count aria-live="polite">0 ausgewählt</span>
<nx-button type="submit" variant="outline" icon="download" disabled>Auswahl als ZIP</nx-button>
</div>
<div class="history-export-feedback">
<nx-alert class="notice" variant="destructive" role="alert" hidden></nx-alert>
<p class="status" role="status"></p>
</div>
</form>
<#else>
<#if !o.filterError??>
<div class="ledger-empty">
<#if o.hasFilters>
<nx-empty title="Keine Rechnungen gefunden" description="Ändern Sie die Filter, um weitere Rechnungen zu sehen."></nx-empty>
<#else>
<nx-empty title="Keine Rechnungen" description="Hier erscheinen Ihre erstellten Rechnungen."></nx-empty>
<nx-button href="${o.route}?page=manual" variant="outline">Erste Rechnung erstellen</nx-button>
</#if>
</div>
</#if>
</#if>
<#if o.pageCount gt 1>
<nav class="pagination" aria-label="Rechnungsseiten">
<span>Seite ${o.pageNumber?c} von ${o.pageCount?c}</span>
<#if o.previousUrl?has_content><nx-button href="${o.previousUrl}" variant="outline" size="sm">Zurück</nx-button></#if>
<#if o.nextUrl?has_content><nx-button href="${o.nextUrl}" variant="outline" size="sm">Weiter</nx-button></#if>
</nav>
</#if>
</nx-card></section>
<#elseif o.page == 'detail'>
<#if o.invoiceDetail?has_content>
<#assign invoice = o.invoiceDetail>
<#if invoice.snapshot??>
<#assign snapshot = invoice.snapshot>
<div class="invoice-detail">
<section class="panel"><nx-card>
<header class="section-header"><h2>Rechnungsempfänger</h2></header>
<nx-descriptions columns="1"></nx-descriptions><template data-description><dl class="detail-facts">
<div><dt>Firma</dt><dd>${snapshot.customer.company}</dd></div>
<div><dt>Anschrift</dt><dd>${snapshot.customer.street} ${snapshot.customer.streetNo}<br>${snapshot.customer.zip} ${snapshot.customer.city}</dd></div>
<#if snapshot.customer.orderRef?has_content><div><dt>Auftragsreferenz</dt><dd>${snapshot.customer.orderRef}</dd></div></#if>
<#if snapshot.customer.paymentTerms?has_content><div><dt>Zahlungsziel</dt><dd>${snapshot.customer.paymentTerms} Tage</dd></div></#if>
</dl></template>
</nx-card></section>
<section class="panel"><nx-card>
<header class="section-header"><h2>Rechnungsdaten</h2><nx-badge variant="secondary">${snapshot.source}</nx-badge></header>
<nx-descriptions columns="1"></nx-descriptions><template data-description><dl class="detail-facts">
<div><dt>Leistungszeitraum</dt><dd>${snapshot.from} bis ${snapshot.to}</dd></div>
<div><dt>Gespeichert am</dt><dd>${invoice.date}</dd></div>
<div><dt>Gespeichert von</dt><dd>${invoice.createdBy}</dd></div>
</dl></template>
</nx-card></section>
</div>
<section class="panel"><nx-card>
<header class="section-header"><h2>Positionen</h2><nx-badge variant="secondary">${snapshot.amounts.lines?size?c}</nx-badge></header>
<div class="table-wrap detail-table"><nx-grid dense hoverable></nx-grid><template data-grid="true"><table>
<thead><tr><th scope="col">Pos.</th><th scope="col">Beschreibung</th><th scope="col" class="numeric">Menge</th><th scope="col">Einheit</th><th scope="col" class="numeric">Nettopreis</th><th scope="col" class="numeric">Netto</th></tr></thead>
<tbody>
<#list snapshot.amounts.lines as line>
<tr><td>${line.position}</td><td class="detail-description">${line.description}</td><td class="numeric">${line.quantity?string["0.######"]}</td><td>${line.unit}</td>
<td class="numeric">${line.unitPrice} €</td><td class="numeric">${line.net} €</td></tr>
</#list>
</tbody>
</table></template></div>
<div class="invoice-footer">
<dl class="totals">
<div><dt>Netto</dt><dd>${snapshot.amounts.net} €</dd></div>
<div><dt>MwSt. (19 %)</dt><dd>${snapshot.amounts.vat} €</dd></div>
<div><dt>Gesamtbetrag</dt><dd>${snapshot.amounts.gross} €</dd></div>
</dl>
</div>
</nx-card></section>
<#else>
<section class="panel compact"><nx-card>
<header class="section-header"><h2>${invoice.customer}</h2></header>
<p>Diese Rechnung wurde als PDF übernommen. Die Rechnungsdaten stehen im Dokument.</p>
</nx-card></section>
</#if>
<#else>
<section class="panel compact"><nx-card><p>Zu dieser Nummer gibt es keine gespeicherte Rechnung.</p></nx-card></section>
</#if>
<#elseif o.page == 'customers'>
<#if !o.selected?has_content && !o.formValues?has_content && !o.newCustomer>
<section class="panel"><nx-card>
<header class="section-header">
<nx-input class="customer-search" label="Kunden suchen" type="search" data-customer-search value="${o.customerSearch}" maxlength="120" placeholder="Firma, Ort oder Kundennummer" icon="search" clearable></nx-input>
<nx-badge variant="secondary">${o.customers?size?c} Kunden</nx-badge>
</header>
<#if o.customers?has_content>
<div class="table-wrap customer-table"><nx-grid dense hoverable data-customer-grid empty-text="Keine passenden Kunden gefunden"></nx-grid><template data-grid="true"><table>
<thead><tr><th scope="col">Firma</th><th scope="col">Ort</th><th scope="col">Kundennummer</th></tr></thead>
<tbody>
<#list o.customers as c>
<tr><td><nx-button variant="link" size="sm" href="${o.route}?page=customers&amp;edit=${c.companyId?url('UTF-8')}&amp;recordId=${c.recordId?c}">${c.company}</nx-button></td><td>${c.city}</td><td>${c.companyId}</td></tr>
</#list>
</tbody>
</table></template></div>
<#else>
<nx-empty title="Keine Kunden vorhanden"></nx-empty>
</#if>
</nx-card></section>
<#else>
<form class="customer-editor" action="${o.actions}/customer" method="post">
<#if o.saved><nx-alert variant="success" role="status">Kundendaten gespeichert.</nx-alert></#if>
<input type="hidden" name="cq" value="${o.customerSearch}">
<input type="hidden" name="companyId" value="${o.formValues.companyId!''}">
<#if o.formValues.recordId??><input type="hidden" name="recordId" value="${o.formValues.recordId?is_number?then(o.formValues.recordId?c, o.formValues.recordId)}"></#if>
<#if o.formValues.recordVersion??><input type="hidden" name="recordVersion" value="${o.formValues.recordVersion?is_number?then(o.formValues.recordVersion?c, o.formValues.recordVersion)}"></#if>
<#list [['Firma und Anschrift',['company','street','streetNo','zip','city']],['Kontakt',['salutation','firstName','lastName']],['Rechnungsdaten',['orderRef','paymentTerms','contractDate','contract1','contract2']]] as group>
<nx-card title="${group[0]}"><div class="fields">
<#list group[1] as key>
<#assign labels={'company':'Firmenname','street':'Straße','streetNo':'Hausnummer','zip':'Postleitzahl','city':'Ort','salutation':'Anrede','firstName':'Vorname','lastName':'Nachname','orderRef':'Auftragsreferenz','paymentTerms':'Zahlungsziel (Tage)','contractDate':'Vertragsdatum','contract1':'Infotext 1','contract2':'Infotext 2'}>
<nx-input label="${labels[key]}" name="${key}" value="${(o.formValues[key])!''}" <#if key == 'company'>required class="wide"<#elseif key == 'contract1' || key == 'contract2'>multiline rows="2" class="wide"<#elseif key == 'paymentTerms'>type="number" min="0" max="9999" step="1"</#if>></nx-input>
</#list>
</div></nx-card>
</#list>
<footer class="actions"><nx-button href="${o.customerListUrl}" variant="ghost">Zur Kundenliste</nx-button><#if (o.conflict!false) && o.selected?has_content><nx-button href="${o.customerListUrl}&amp;edit=${o.selected.companyId?url('UTF-8')}&amp;recordId=${o.selected.recordId?c}" variant="outline">Aktuellen Stand laden</nx-button></#if><nx-button type="submit" <#if o.conflict!false>disabled</#if>>Kunden speichern</nx-button></footer>
</form>
</#if>
<#elseif o.page == 'batch'>
<section class="panel batch-panel"><nx-card>
<header class="section-header"><h2>Rechnungsdatei</h2></header>
<form action="${o.actions}/batch" method="post" enctype="multipart/form-data" data-download data-batch>
<nx-file-upload class="upload" name="csv" label="Rechnungs-CSV" accept=".csv,text/csv" max-size="2000000" helper-text="Kommagetrennte UTF-8-Datei, bis 2 MB" required></nx-file-upload>
<nx-input label="Erste Rechnungsnummer" type="number" name="number" min="1" max="999999999" value="${o.nextNumber?c}" required></nx-input>
<nx-alert class="notice" variant="destructive" role="alert" hidden></nx-alert>
<div class="download-feedback"><p class="status" role="status"></p><nx-button href="${o.route}" class="download-history" variant="link" hidden>Erstellte Rechnungen ansehen</nx-button></div>
<section class="batch-preview" aria-labelledby="preview-title" hidden>
<header class="section-header"><h3 id="preview-title">Rechnungsvorschau</h3><nx-badge variant="secondary" data-preview-count></nx-badge></header>
<div class="table-wrap"><nx-grid dense hoverable></nx-grid><template data-grid="true"><table role="table">
<thead><tr><th scope="col">Nr.</th><th scope="col">Kunde</th><th scope="col">Zeitraum</th><th scope="col" class="numeric">Positionen</th><th scope="col" class="numeric">Netto</th></tr></thead>
<tbody role="rowgroup" data-preview-rows></tbody>
</table></template></div>
<nx-accordion class="source-preview"><nx-accordion-item data-source-preview title="CSV-Positionen anzeigen">
<div class="table-wrap"><nx-grid dense hoverable></nx-grid><template data-grid="true"><table><thead><tr data-source-columns></tr></thead><tbody data-source-rows></tbody></table></template></div>
</nx-accordion-item></nx-accordion>
</section>
<footer class="actions">
<nx-button type="button" variant="outline" data-preview-button>CSV prüfen</nx-button>
<nx-button type="submit" icon="download" disabled>ZIP herunterladen</nx-button>
</footer>
</form>
</nx-card></section>
<#elseif o.customers?has_content>
<form action="${o.actions}/manual" method="post" data-download data-draft-owner="${o.username}" data-draft-scope="${o.draft.scope}" id="manual">
<#if o.draft.source??>
<input type="hidden" name="copy" value="${o.draft.source}">
<nx-alert class="notice" variant="info" icon="copy">Positionen und Leistungszeitraum aus Rechnung ${o.draft.source} übernommen. Prüfen Sie die Daten der neuen Rechnung.</nx-alert>
</#if>
<#if o.draft.message?has_content><nx-alert class="notice" variant="info">${o.draft.message}</nx-alert></#if>
<template id="draft-lines">
<#list o.draft.items as item>
<span data-description="${item.description}" data-quantity="${item.quantity}" data-unit="${item.unit}" data-price="${item.price}"></span>
</#list>
</template>
<section class="panel"><nx-card>
<header class="section-header"><h2>Rechnungsdaten</h2></header>
<div class="fields invoice-meta">
<nx-select name="companyId" label="Kunde" placeholder="Bitte auswählen" value="${o.draft.customerId}" required popup="native">
<#list o.customerChoices as c><option value="${c.companyId}">${c.company} · ${c.companyId}</option></#list>
</nx-select>
<nx-input label="Rechnungsnummer" type="number" name="number" min="1" max="999999999" value="${o.nextNumber?c}" required></nx-input>
<nx-datepicker label="Leistungsbeginn" name="periodStart" value="${o.draft.periodStart}" required></nx-datepicker>
<nx-datepicker label="Leistungsende" name="periodEnd" value="${o.draft.periodEnd}" required></nx-datepicker>
</div>
<nx-accordion class="billing-details" id="billing-details" hidden><nx-accordion-item title="Rechnungsanschrift und Kundendaten">
<div id="billing-content"></div>
</nx-accordion-item></nx-accordion>
<#list o.customerChoices as c>
<template data-billing-customer="${c.companyId}">
<nx-descriptions columns="1"></nx-descriptions><template data-description><dl class="billing-grid">
<#list o.fields as field>
<#if c[field[0]]?has_content><div><dt>${field[1]}</dt><dd>${c[field[0]]}</dd></div></#if>
</#list>
</dl></template>
</template>
</#list>
</nx-card></section>
<section class="panel"><nx-card>
<header class="section-header"><div class="ledger-heading"><h2>Positionen</h2><nx-badge variant="secondary" id="line-count" aria-live="polite"></nx-badge></div><nx-button type="button" variant="outline" id="add-line" icon="plus">Position hinzufügen</nx-button></header>
<template id="line-template">
<div class="line">
<span class="line-number" aria-label="Positionsnummer"></span>
<nx-input label="Beschreibung" name="Description" multiline rows="2" required></nx-input>
<nx-input label="Menge" name="Active" type="number" <#if !o.draft.signedLines>min="0"</#if> step="any" value="1" required></nx-input>
<nx-input label="Einheit" name="Unit" value="Stk." required></nx-input>
<nx-input label="Nettopreis (€)" name="Price" type="number" <#if !o.draft.signedLines>min="0"</#if> step="0.01" required></nx-input>
<div class="line-net"><span>Netto</span><output aria-label="Nettobetrag der Position"></output></div>
<nx-button type="button" variant="ghost" class="remove-line" aria-label="Position entfernen">Entfernen</nx-button>
</div>
</template>
<div id="items"></div>
<div class="invoice-footer">
<nx-alert class="notice" variant="destructive" role="alert" hidden></nx-alert>
<div class="download-feedback"><p class="status" role="status"></p><nx-button href="${o.route}" class="download-history" variant="link" hidden>Erstellte Rechnungen ansehen</nx-button></div>
<dl class="totals">
<div><dt>Netto</dt><dd><output id="subtotal"></output></dd></div>
<div><dt>MwSt. (19 %)</dt><dd><output id="tax"></output></dd></div>
<div><dt>Gesamtbetrag</dt><dd><output id="total"></output></dd></div>
</dl>
</div>
<footer class="actions"><nx-button type="submit" icon="download">Testrechnung als PDF herunterladen</nx-button></footer>
</nx-card></section>
</form>
<#else>
<section class="panel compact"><nx-card>
<p>Legen Sie einen Kunden an, um eine Rechnung zu erstellen.</p>
<nx-button href="${o.route}?page=customers">Kunden anlegen</nx-button>
</nx-card></section>
</#if>
</main>
</body>
</html>
