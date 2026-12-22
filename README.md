# Rechnungsverwaltung

Local ARGO Core 7 application for managing customers, entering invoice line items, and generating German Factur-X test invoices from forms or CSV files.

## Local setup

Use Docker Compose 2.24.4 or newer and an executable ARGO Core 7 JAR. The local port targets Core 7.0.0 from `origin/snapshot/spring-boot-4` (`bbcddf5944634e5ec44e0ddbabcb9ac620895933`). Build Core in a separate checkout with Java 25 and `mvn -Dmaven.test.skip=true -Dpackaging.type=jar package`.

```bash
ARGO_CORE_JAR=/absolute/path/to/core/target/core.jar ./argo.sh start
```

Open [the local invoice app](http://127.0.0.1:8098/) and sign in as `DEFAULT/sa` using the `ARGO_API_PASS` generated in the workspace’s ignored `.env`. Core provides the session. Invoice routes accept Core administrators and accounts assigned the `invoice-user` security profile. The local `aw` account uses that profile with the regular Core user role. The UI and Core administration ports bind to IPv4 loopback.

Use `./argo.sh sync` after Groovy or extension manifest changes, `./argo.sh logs core` for service logs, and `./argo.sh stop` to stop the stack.

The base [Compose file](docker-compose.yaml) comes from `cosboo/argo-holster` at commit `cac6def`. The [local override](docker-compose.local.yaml) uses the Core 7 JAR, loopback ports, local template hosting through Nginx, and project-scoped PostgreSQL. Nginx forwards the workspace entry point to Core’s Groovy `FEFilter`. The filter renders the FreeMarker workspace or sign-in page. Core runs invoice mutations through the Groovy controllers registered by the tenant manifest. The frontend uses the bundled nx.js 0.17.1 browser build, built-in theme, German component messages, and nx.js controls and grids. Groovy generates PDFs and embeds the Factur-X XML inside Core with OpenPDF and PDFBox. Core validates the XML against the bundled XSD and Schematron rules locally using Saxon HE 10.6. On first start, the script reuses a local Saxon JAR or downloads that pinned dependency into the ignored workspace.

## Data

The local bootstrap imports the existing customer CSV, or the [fictional customer fixture](local/customer-mock.csv), when the `InvoiceCustomer` datatype is empty. The app reads and edits those Core records thereafter. New invoices and positions are stored in the `IssuedInvoice` and `IssuedInvoiceLine` datatypes. A private ARGO Asset under `invoice-workspace/issued/` holds the corresponding PDF. The bootstrap also imports existing invoice Asset records and any available legacy snapshots into the datatypes. Imported PDF-only records remain downloadable.

In **Rechnungen**, open an invoice number to review its saved billing details and positions. Use **Als Entwurf übernehmen** to reuse a saved invoice’s positions and service dates with a new number. In **Kunden**, **Rechnung für diesen Kunden** starts a blank draft for the selected customer. The history reads from `IssuedInvoice` and shows the source and gross amount alongside customer and saved-date filters. Imported PDF-only records show an archive label and keep their original asset date. CSV batches also return a ZIP. Invoice numbers are unique within the tenant.

CSV imports are comma-separated UTF-8, with optional BOM. Use the customer columns from [the customer header](local/customer-header.csv) except `companyId`, plus `periodStart,periodEnd,Pos,Active,Unit,Description,Price`. Consecutive rows with identical billing details and periods form one invoice. Dates accept ISO, German dot-separated, or day/month/year format. The CSV screen previews invoice numbers, customer groups, service periods and net totals before the ZIP download. The ZIP contains one PDF per invoice.

The historical Streamlit entry point is `streamlit run app.py` with the dependencies in `requirements.txt`.

## Streamlit workflow parity

| Workflow | ARGO workspace |
| --- | --- |
| Customer overview, creation and editing | **Kunden** lists customers, opens all original fields, and confirms saves. Existing repeated customer IDs remain individually editable. |
| Manual invoice | **Neue Rechnung** shows the selected customer’s billing data, editable line items, quantities, units, prices, line totals, and invoice totals. Drafts survive navigation in the same browser tab. |
| CSV batch | **CSV-Import** validates the source, shows its rows and invoice grouping, accepts the first invoice number, and generates a ZIP. |
| Test PDFs | Both workflows create Factur-X PDFs and list them under **Rechnungen**. |

The local ARGO importer permits files up to 2 MB, with up to 500 line items and 50 invoices per batch. Within a tenant, each invoice number identifies one stored PDF.
