import csv
import locale
import os
import tempfile
import xml.etree.ElementTree as ET
from decimal import Decimal, ROUND_HALF_UP
from datetime import date, datetime, timedelta
from pathlib import Path
import reportlab
from facturx import generate_from_file, xml_check_schematron, xml_check_xsd
from pypdf import PdfReader, PdfWriter
from pypdf.generic import (
    ArrayObject,
    DecodedStreamObject,
    DictionaryObject,
    NameObject,
    NumberObject,
    create_string_object,
)
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.platypus import SimpleDocTemplate, PageTemplate, Frame
from reportlab.platypus import Table, TableStyle, Spacer, Image
from babel.numbers import format_currency



def get_dated_output_path(base_path):
    now = datetime.now()
    year_month_folder = now.strftime("%Y_%m")  # e.g. "2025_04"
    full_path = os.path.join(base_path, year_month_folder)
    os.makedirs(full_path, exist_ok=True)
    return full_path


def register_invoice_fonts():
    # ReportLab bundles these TrueType fonts and embeds the used glyphs in the PDF.
    font_directory = Path(reportlab.__file__).parent / "fonts"
    for font_name, filename in (
        ("InvoiceSans", "Vera.ttf"),
        ("InvoiceSans-Bold", "VeraBd.ttf"),
        ("InvoiceSans-Italic", "VeraIt.ttf"),
        ("InvoiceSans-BoldItalic", "VeraBI.ttf"),
    ):
        if font_name not in pdfmetrics.getRegisteredFontNames():
            pdfmetrics.registerFont(TTFont(font_name, str(font_directory / filename)))
    pdfmetrics.registerFontFamily(
        "InvoiceSans",
        normal="InvoiceSans",
        bold="InvoiceSans-Bold",
        italic="InvoiceSans-Italic",
        boldItalic="InvoiceSans-BoldItalic",
    )


def create_invoice(pdf_file, invoice_number, customer_info, items):
    register_invoice_fonts()
    body_style = ParagraphStyle("InvoiceBody", fontName="InvoiceSans")
    # Define the PDF document
    # doc = SimpleDocTemplate(pdf_file, pagesize=A4)
    elements = []
    
    # Define your company's information (hard-coded)
    company_info = {
        "sender": "COSBOO GmbH&nbsp;&nbsp;Am Studio 20A&nbsp;&nbsp;12489 Berlin",
        "name": "COSBOO GmbH",
        "address": "Am Studio 20A, 12489 Berlin",
        "phone": "Telefon +49 30 4672 2800",
        "mail": "info@cosboo.de",
        "logo": "COSBOO Logo NEU Blue klein.png",
        "intro_text": "Sehr geehrte Damen und Herren,<br /><br />"
    }

    # Set the desired locale (German)
    # locale.setlocale(locale.LC_ALL, 'de_DE.utf-8')
    # Add the invoice number and date
    invoice_number_text = f"<b>RECHNUNG {invoice_number}</b>"
    invoice_date_text = f"Berlin, {date.today().strftime('%d.%m.%Y')}"

    # Define custom margins for the page (in points)
    left_margin = 69  
    right_margin = 65
    top_margin = 100
    bottom_margin = 100  # Increased the bottom margin to bring the footer closer to the bottom

    # define bill values
    total = 0.0
    tax_rate = 0.19  
    tax = 0.0

    # Create the PDF with custom margins
    doc = SimpleDocTemplate(
        pdf_file,
        initialFontName="InvoiceSans",
        pagesize=A4,
        leftMargin=left_margin,
        rightMargin=right_margin,
        topMargin=top_margin,
        bottomMargin=bottom_margin
    )

    # Create a PageTemplate with the adjusted margins
    # frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id='normal')

    def _header_footer(canvas, doc):
        canvas.saveState()

        header = Image(company_info["logo"], width=2.4 * inch, height=0.85 * inch)
        header.drawOn(canvas, doc.width - 3.7 * inch, doc.height + 1.5 * inch)

        line_style = ParagraphStyle("Normal", fontName="InvoiceSans")
        line_style.backColor = "#1e2c47"
        line_style.fontSize = 4
        line_style.leading = 4
        footer_line = Paragraph("&nbsp;", line_style)
        w, h = footer_line.wrap(doc.width, doc.bottomMargin)
        footer_line.drawOn(canvas, doc.leftMargin, h + 0.9 * inch)

        footer_table_data = [
            (company_info['name'], company_info['phone'], "Konto 2423 8911, BLZ 100 208 90", "Ust-IdNr. DE254250398"),
            (company_info['address'], "Fax +49 30 4672 2801", "IBAN DE05 1002 0890 0024 2389 11",
             "Amtsgericht Charlottenburg"),
            ("Geschäftsführung", "info@cosboo.com", "BIC HYVEDEMM488", "HRB 107345 B"),
            ("Christian Paetsch & Olaf Paetsch", "www.cosboo.com", "Bank HypoVereinsbank", "")
        ]
        footer_table = Table(footer_table_data)
        footer_table.setStyle(TableStyle([
            ('FONTNAME', (0, 0), (-1, -1), 'InvoiceSans'),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
            ('TOPPADDING', (0, 0), (-1, -1), 0),
            ('FONTSIZE', (0, 0), (-1, -1), 8),
            ('LEADING', (0, 0), (-1, -1), 8),
            ('LEFTPADDING', (0, 0), (-1, -1), 0),
            ('RIGHTPADDING', (0, 0), (-1, -1), 6),
        ]))
        w, h = footer_table.wrap(doc.width, doc.bottomMargin)
        footer_table.drawOn(canvas, doc.leftMargin, h)

        canvas.restoreState()

    # Create a Paragraph for the company sender
    company_sender_paragraph_style = ParagraphStyle("Normal")
    company_sender_paragraph_style.fontName = "InvoiceSans"
    company_sender_paragraph_style.textColor = '#999999'
    company_sender_paragraph_style.fontSize = 6
    company_sender_paragraph_style.leftIndent = -5
    company_sender_paragraph = Paragraph(f"{company_info['sender']}", company_sender_paragraph_style)
    elements.append(Spacer(0, 0.47 * inch))
    elements.append(company_sender_paragraph)

    # Create a Paragraph for the customer Receiver
    customer_paragraph_style = ParagraphStyle("Normal")
    customer_paragraph_style.fontName = "InvoiceSans"
    customer_paragraph_style.fontSize = 10
    customer_paragraph_style.leftIndent = -6
    customer_paragraph = Paragraph(f"{customer_info['name']}<br />"
                                   f"{customer_info['salutation']} {customer_info['firstName']} "
                                   f"{customer_info['lastName']}<br />"
                                   f"{customer_info['street']} {customer_info['streetNo']} <br />"
                                   f"{customer_info['zip']} {customer_info['city']}", customer_paragraph_style)
    elements.append(Spacer(0, 0.05 * inch))
    elements.append(customer_paragraph)

    # Create a Paragraph for the invoice date
    invoice_date_paragraph_style = ParagraphStyle("Normal")
    invoice_date_paragraph_style.fontName = "InvoiceSans"
    invoice_date_paragraph_style.fontSize = 10
    invoice_date_paragraph_style.alignment = 2
    invoice_date_paragraph = Paragraph(invoice_date_text, invoice_date_paragraph_style)
    elements.append(Spacer(0, 0.45 * inch))
    elements.append(invoice_date_paragraph)

    # Create a Paragraph for the invoice number
    invoice_number_paragraph_style = ParagraphStyle("Normal")
    invoice_number_paragraph_style.fontName = "InvoiceSans"
    invoice_number_paragraph_style.fontSize = 10
    invoice_number_paragraph_style.leftIndent = -6
    invoice_number_paragraph = Paragraph(f"{invoice_number_text}<br />{customer_info['orderRef']}",
                                         invoice_number_paragraph_style)
    elements.append(Spacer(0, 0.6 * inch))
    elements.append(invoice_number_paragraph)

    # Create a Paragraph for the into Text
    intro_text_paragraph_style = ParagraphStyle("Normal")
    intro_text_paragraph_style.fontName = "InvoiceSans"
    intro_text_paragraph_style.fontSize = 10
    intro_text_paragraph_style.leftIndent = -6
    intro_text_paragraph = Paragraph(f"{company_info['intro_text']} {customer_info['contract1']} "
                                     f"{customer_info['contractDate'].replace('/', '.')} {customer_info['contract2']}",
                                     intro_text_paragraph_style)
    elements.append(Spacer(0, 0.2 * inch))
    elements.append(intro_text_paragraph)

    # Add more space between the intro text and the table
    elements.append(Spacer(0, 0.25 * inch))

    # Define the Paragraph for the table head
    table_header_paragraph_style = ParagraphStyle("Normal")
    table_header_paragraph_style.fontName = "InvoiceSans"
    table_header_paragraph_style.fontSize = 8

    table_header_right_paragraph_style = ParagraphStyle("Normal")
    table_header_right_paragraph_style.fontName = "InvoiceSans"
    table_header_right_paragraph_style.fontSize = 8
    table_header_right_paragraph_style.alignment = 2

    details_table_data = [(Paragraph("<b>Pos.</b>", table_header_paragraph_style),
                           Paragraph("<b>Anzahl</b>", table_header_paragraph_style),
                           Paragraph("<b>Einheit</b>", table_header_paragraph_style),
                           Paragraph("<b>Bezeichnung</b>", table_header_paragraph_style),
                           Paragraph("<b>pauschal</b>", table_header_right_paragraph_style),
                           Paragraph("<b>Gesamtpreis</b>", table_header_right_paragraph_style)
                           )]

    # Calculate the subtotal for all items
    subtotal_total = sum(float(item["Active"]) * float(item["Price"]) for item in items)
    subtotal_total_str = format_currency(subtotal_total, 'EUR', locale='de_DE')

    # Iterate through each item and add it to the table
    for pos, item in enumerate(items, start=1):
        try:
            active_raw = float(item["Active"])
            active_value = int(active_raw) if active_raw.is_integer() else active_raw
            #active_value = int(float(item["Active"]))  # Convert 'Active' to an integer
            price_value = float(item["Price"])  # Convert 'Price' to a float
        except (ValueError, TypeError):
            # Handle conversion errors by setting default values
            active_value = 0
            price_value = 0.0

        item_total = round(float(active_value) * price_value, 2)
        total += item_total

        # Convert the total to a string and add the Euro symbol (€)
        item_total_str = format_currency(item_total, 'EUR', locale='de_DE')
        # price_str = locale.currency(price_value, grouping=True, symbol=True)
        price_str = format_currency(price_value, 'EUR', locale='de_DE')
        einheit = (item['Unit'])
        description = Paragraph(f"{item['Description']} <br />"
                                f"{customer_info['periodStart'].replace('/', '.')} - "
                                f"{customer_info['periodEnd'].replace('/', '.')}",
                                body_style)
        pos = (item['Pos'])

        # Create a list that represents a row for the current item and append it
        anzahl_display = str(active_value).replace(".", ",")
        row = [pos, anzahl_display, einheit, description, price_str, item_total_str]

        #row = [pos, active_value, einheit, description, price_str, item_total_str]
        details_table_data.append(row)

    # Update the tax for this invoice
    tax += (subtotal_total * tax_rate)
    tax_str = format_currency(tax, 'EUR', locale='de_DE')

    # Calculate "Grand Total" (total plus tax)
    grand_total = total + tax
    grand_total_str = format_currency(grand_total, 'EUR', locale='de_DE')

    # Add a single subtotal row for all items
    details_table_data.append(("", "", "", "", "Summe:", subtotal_total_str))

    last_row_right_paragraph_style = ParagraphStyle("Normal", fontName="InvoiceSans")
    last_row_right_paragraph_style.alignment = 2
    # Add the tax row to the table
    details_table_data.append(("Mehrwertsteuer 19% auf", "", "", Paragraph(f"{subtotal_total_str}&nbsp;&nbsp;netto", body_style),
                               "", tax_str))
    details_table_data.append((Paragraph("<b>Gesamtbetrag</b>", body_style), "", "", "", "",
                               Paragraph(f"<b>{grand_total_str}</b>", last_row_right_paragraph_style)))

    details_table = Table(details_table_data,
                          colWidths=[0.5 * inch, 0.75 * inch, 0.75 * inch, 2.5 * inch, 1 * inch, 1 * inch])
    details_table.setStyle(TableStyle([
        ('FONTNAME', (0, 0), (-1, -1), 'InvoiceSans'),
        ('ALIGN', (0, 0), (-3, -1), 'LEFT'),  # first 4 columns
        ('ALIGN', (-2, 0), (-1, -1), 'RIGHT'),  # last 2 columns
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),  # all rows between first and last
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
        ('BACKGROUND', (0, 0), (-1, 0), '#F1F1F1'),  # first row
        ('BOTTOMPADDING', (0, 0), (-1, 0), 0),
        ('TOPPADDING', (0, 0), (-1, 0), 0),
        ('BACKGROUND', (0, -1), (-1, -1), '#F1F1F1'),  # last row
        ('BOTTOMPADDING', (0, -1), (-1, -1), 2),
        ('TOPPADDING', (0, -1), (-1, -1), 2),
        ('BOTTOMPADDING', (0, -2), (-1, -2), 14),  # the penultimate row
        ('SPAN', (0, -1), (-2, -1)),  # merge the first 5 columns of the last row
        ('SPAN', (0, -2), (2, -2))  # merge the first 3 columns of the penultimate row
    ]))

    elements.append(details_table)

    # content under the table
    payments_paragraph_style = ParagraphStyle("Normal")
    payments_paragraph_style.fontName = "InvoiceSans"
    payments_paragraph_style.fontSize = 10
    payments_paragraph_style.leftIndent = -6
    sepa_customers = {
        "Sellwerk GmbH & Co. KG": {
            "iban": "DE54 XXXX XXXX XXXX XX90 78",
            "bank": "Unicredit",
        },
    }
    customer_iban = sepa_customers.get(customer_info["name"], {}).get("iban")
    customer_bank = sepa_customers.get(customer_info["name"], {}).get("bank")

    if customer_iban and customer_bank:
        payment_text = (
            f"Der Gesamtbetrag wird unter Angabe der Gläubiger-ID DE77ZZZ00002321927 vereinbarungsgemäß "
            f"in 14 Tagen von Ihrem Konto {customer_iban} bei der {customer_bank} eingezogen.<br /><br />"
        )
    else:
        payment_text = (
            f"Bitte leisten Sie "
            f"die Zahlung auf unser Konto bei der HypoVereinsbank, BIC: HYVEDEMM488,<br /> "
            f"IBAN: DE05 1002 0890 0024 2389 11 unter Angabe der Rechnungsnummer.<br /><br />"
        )

    payments_paragraph = Paragraph(
        f"Der Gesamtbetrag ist innerhalb von {customer_info['paymentTerms']} "
        f"Tagen nach Rechnungsstellung ohne Abzug fällig. <br /><br />" 
        f"{payment_text}"
        f"Zeitpunkt der Leistungserbringung: "
        f"{customer_info['periodStart'].replace('/', '.')} "
        f"- {customer_info['periodEnd'].replace('/', '.')}<br /><br />",
        payments_paragraph_style
    )
    elements.append(Spacer(0, 0.25 * inch))
    elements.append(payments_paragraph)

    doc.build(
        elements,
        onFirstPage=_header_footer,
        onLaterPages=_header_footer,
    )


def money(value):
    return Decimal(str(value)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def xml_decimal(value):
    return format(value, "f")


def parse_invoice_date(value):
    for fmt in ("%d/%m/%Y", "%d.%m.%Y", "%Y-%m-%d"):
        try:
            return datetime.strptime(value, fmt).date()
        except (TypeError, ValueError):
            pass
    return date.today()


def add_days(value, days):
    return value + timedelta(days=int(days or 0))


def zugferd_unit_code(unit):
    normalized = (unit or "").strip().lower()
    mapping = {
        "st": "C62",
        "stk": "C62",
        "stück": "C62",
        "stueck": "C62",
        "einheit": "C62",
        "pauschal": "C62",
        "monat": "MON",
    }
    return mapping.get(normalized, "C62")


def add_text(parent, tag, text=None, attrib=None):
    element = ET.SubElement(parent, tag, attrib or {})
    if text is not None:
        element.text = str(text)
    return element


def add_date(parent, tag, value):
    date_time = add_text(parent, tag)
    add_text(date_time, "udt:DateTimeString", value.strftime("%Y%m%d"), {"format": "102"})
    return date_time


def build_facturx_xml(invoice_number, customer_info, items):
    namespaces = {
        "rsm": "urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100",
        "ram": "urn:un:unece:uncefact:data:standard:ReusableAggregateBusinessInformationEntity:100",
        "udt": "urn:un:unece:uncefact:data:standard:UnqualifiedDataType:100",
        "qdt": "urn:un:unece:uncefact:data:standard:QualifiedDataType:100",
    }
    invoice_date = date.today()
    period_start = parse_invoice_date(customer_info["periodStart"])
    period_end = parse_invoice_date(customer_info["periodEnd"])
    due_date = add_days(invoice_date, customer_info["paymentTerms"])

    tax_rate = Decimal("19.00")
    tax_rate_factor = Decimal("0.19")
    line_totals = []

    root = ET.Element(
        "rsm:CrossIndustryInvoice",
        {f"xmlns:{prefix}": uri for prefix, uri in namespaces.items()},
    )
    context = add_text(root, "rsm:ExchangedDocumentContext")
    guideline = add_text(context, "ram:GuidelineSpecifiedDocumentContextParameter")
    add_text(guideline, "ram:ID", "urn:cen.eu:en16931:2017")

    document = add_text(root, "rsm:ExchangedDocument")
    add_text(document, "ram:ID", invoice_number)
    add_text(document, "ram:TypeCode", "380")
    add_date(document, "ram:IssueDateTime", invoice_date)

    transaction = add_text(root, "rsm:SupplyChainTradeTransaction")

    for index, item in enumerate(items, start=1):
        quantity = Decimal(str(item.get("Active") or "0"))
        price = money(item.get("Price") or "0")
        line_total = money(quantity * price)
        line_totals.append(line_total)

        line = add_text(transaction, "ram:IncludedSupplyChainTradeLineItem")
        line_doc = add_text(line, "ram:AssociatedDocumentLineDocument")
        add_text(line_doc, "ram:LineID", item.get("Pos") or index)

        product = add_text(line, "ram:SpecifiedTradeProduct")
        add_text(product, "ram:Name", item["Description"].replace("\n", " "))

        agreement = add_text(line, "ram:SpecifiedLineTradeAgreement")
        net_price = add_text(agreement, "ram:NetPriceProductTradePrice")
        add_text(net_price, "ram:ChargeAmount", xml_decimal(money(price)))

        delivery = add_text(line, "ram:SpecifiedLineTradeDelivery")
        add_text(
            delivery,
            "ram:BilledQuantity",
            xml_decimal(quantity),
            {"unitCode": zugferd_unit_code(item.get("Unit"))},
        )

        settlement = add_text(line, "ram:SpecifiedLineTradeSettlement")
        tax = add_text(settlement, "ram:ApplicableTradeTax")
        add_text(tax, "ram:TypeCode", "VAT")
        add_text(tax, "ram:CategoryCode", "S")
        add_text(tax, "ram:RateApplicablePercent", xml_decimal(tax_rate))
        line_sum = add_text(settlement, "ram:SpecifiedTradeSettlementLineMonetarySummation")
        add_text(line_sum, "ram:LineTotalAmount", xml_decimal(line_total))

    subtotal = money(sum(line_totals, Decimal("0.00")))
    tax_total = money(subtotal * tax_rate_factor)
    grand_total = money(subtotal + tax_total)

    agreement = add_text(transaction, "ram:ApplicableHeaderTradeAgreement")
    add_text(agreement, "ram:BuyerReference", customer_info.get("orderRef") or "N/A")
    seller = add_text(agreement, "ram:SellerTradeParty")
    add_text(seller, "ram:Name", "COSBOO GmbH")
    seller_address = add_text(seller, "ram:PostalTradeAddress")
    add_text(seller_address, "ram:PostcodeCode", "12489")
    add_text(seller_address, "ram:LineOne", "Am Studio 20A")
    add_text(seller_address, "ram:CityName", "Berlin")
    add_text(seller_address, "ram:CountryID", "DE")
    seller_tax = add_text(seller, "ram:SpecifiedTaxRegistration")
    add_text(seller_tax, "ram:ID", "DE254250398", {"schemeID": "VA"})

    buyer = add_text(agreement, "ram:BuyerTradeParty")
    add_text(buyer, "ram:Name", customer_info["name"])
    buyer_address = add_text(buyer, "ram:PostalTradeAddress")
    add_text(buyer_address, "ram:PostcodeCode", customer_info["zip"])
    add_text(buyer_address, "ram:LineOne", f"{customer_info['street']} {customer_info['streetNo']}")
    add_text(buyer_address, "ram:CityName", customer_info["city"])
    add_text(buyer_address, "ram:CountryID", "DE")

    delivery = add_text(transaction, "ram:ApplicableHeaderTradeDelivery")
    delivery_event = add_text(delivery, "ram:ActualDeliverySupplyChainEvent")
    add_date(delivery_event, "ram:OccurrenceDateTime", period_end)

    settlement = add_text(transaction, "ram:ApplicableHeaderTradeSettlement")
    add_text(settlement, "ram:InvoiceCurrencyCode", "EUR")
    payment_means = add_text(settlement, "ram:SpecifiedTradeSettlementPaymentMeans")
    add_text(payment_means, "ram:TypeCode", "58")
    add_text(payment_means, "ram:Information", "SEPA credit transfer")
    account = add_text(payment_means, "ram:PayeePartyCreditorFinancialAccount")
    add_text(account, "ram:IBANID", "DE05100208900024238911")
    institution = add_text(payment_means, "ram:PayeeSpecifiedCreditorFinancialInstitution")
    add_text(institution, "ram:BICID", "HYVEDEMM488")

    header_tax = add_text(settlement, "ram:ApplicableTradeTax")
    add_text(header_tax, "ram:CalculatedAmount", xml_decimal(tax_total))
    add_text(header_tax, "ram:TypeCode", "VAT")
    add_text(header_tax, "ram:BasisAmount", xml_decimal(subtotal))
    add_text(header_tax, "ram:CategoryCode", "S")
    add_text(header_tax, "ram:RateApplicablePercent", xml_decimal(tax_rate))

    billing_period = add_text(settlement, "ram:BillingSpecifiedPeriod")
    add_date(billing_period, "ram:StartDateTime", period_start)
    add_date(billing_period, "ram:EndDateTime", period_end)

    terms = add_text(settlement, "ram:SpecifiedTradePaymentTerms")
    add_text(terms, "ram:Description", f"Zahlbar innerhalb von {customer_info['paymentTerms']} Tagen ohne Abzug.")
    add_date(terms, "ram:DueDateDateTime", due_date)

    monetary = add_text(settlement, "ram:SpecifiedTradeSettlementHeaderMonetarySummation")
    add_text(monetary, "ram:LineTotalAmount", xml_decimal(subtotal))
    add_text(monetary, "ram:TaxBasisTotalAmount", xml_decimal(subtotal))
    add_text(monetary, "ram:TaxTotalAmount", xml_decimal(tax_total), {"currencyID": "EUR"})
    add_text(monetary, "ram:GrandTotalAmount", xml_decimal(grand_total))
    add_text(monetary, "ram:DuePayableAmount", xml_decimal(grand_total))

    return ET.tostring(root, encoding="utf-8", xml_declaration=True)


def validate_facturx_xml(xml_bytes):
    xml_check_xsd(xml_bytes, flavor="factur-x", level="en16931")
    xml_check_schematron(xml_bytes, flavor="factur-x", level="en16931")


def find_srgb_profile():
    candidates = [
        os.environ.get("SRGB_ICC_PROFILE"),
        Path(__file__).resolve().parent / "assets" / "sRGB2014.icc",
        r"C:\Windows\System32\spool\drivers\color\sRGB Color Space Profile.icm",
    ]
    for candidate in candidates:
        if candidate and os.path.exists(candidate):
            return candidate
    raise FileNotFoundError(
        "No sRGB ICC profile found. Set SRGB_ICC_PROFILE to an ICC/ICM profile path."
    )


def add_pdfa_output_intent(pdf_file):
    reader = PdfReader(pdf_file)
    writer = PdfWriter()
    writer.clone_document_from_reader(reader)

    with open(find_srgb_profile(), "rb") as profile_file:
        profile_data = profile_file.read()

    icc_stream = DecodedStreamObject()
    icc_stream.set_data(profile_data)
    icc_stream.update({
        NameObject("/N"): NumberObject(3),
        NameObject("/Alternate"): NameObject("/DeviceRGB"),
    })
    icc_ref = writer._add_object(icc_stream)

    output_intent = DictionaryObject({
        NameObject("/Type"): NameObject("/OutputIntent"),
        NameObject("/S"): NameObject("/GTS_PDFA1"),
        NameObject("/OutputConditionIdentifier"): create_string_object("sRGB IEC61966-2.1"),
        NameObject("/OutputCondition"): create_string_object("sRGB IEC61966-2.1"),
        NameObject("/RegistryName"): create_string_object("http://www.color.org"),
        NameObject("/Info"): create_string_object("sRGB IEC61966-2.1"),
        NameObject("/DestOutputProfile"): icc_ref,
    })
    writer.root_object.update({
        NameObject("/OutputIntents"): ArrayObject([writer._add_object(output_intent)])
    })

    directory = os.path.dirname(pdf_file) or "."
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf", dir=directory) as temp_file:
        temp_pdf = temp_file.name
        writer.write(temp_file)
    os.replace(temp_pdf, pdf_file)


def create_facturx_invoice(pdf_file, invoice_number, customer_info, items):
    create_invoice(pdf_file, invoice_number, customer_info, items)
    xml_bytes = build_facturx_xml(invoice_number, customer_info, items)
    validate_facturx_xml(xml_bytes)
    generate_from_file(
        pdf_file,
        xml_bytes,
        flavor="factur-x",
        level="en16931",
        check_xsd=False,
        check_schematron=False,
        output_pdf_file=pdf_file,
        afrelationship="alternative",
        lang="de-DE",
    )
    add_pdfa_output_intent(pdf_file)


# Read customer information and items from a CSV file
def read_invoice_data(csv_file, encoding='utf-8-sig'):
    invoices = []
    current_customer = None
    items_list = []

    with open(csv_file, mode='r', encoding='utf-8-sig') as file:
        csv_reader = csv.DictReader(file)

        for row in csv_reader:
            customer_info = {
                "name": row["company"],
                "salutation": row["salutation"],
                "firstName": row["firstName"],
                "lastName": row["lastName"],
                "streetNo": row["streetNo"],
                "street": row["street"],
                "city": row["city"],
                "zip": row["zip"],
                "contract1": row["contract1"],
                "contract2": row["contract2"],
                "contractDate": row["contractDate"],
                "paymentTerms": row["paymentTerms"],
                "periodStart": row["periodStart"],
                "periodEnd": row["periodEnd"],
                "orderRef": row["orderRef"]
            }

            if current_customer and current_customer != customer_info:
                invoices.append((current_customer, items_list))
                items_list = []

            current_customer = customer_info

            item = {
                "Pos": row["Pos"],
                "Active": row["Active"],
                "Unit": row["Unit"],
                "Description": row["Description"].replace("\\n", "\n"),  # Handle line breaks
                "Price": row["Price"]
            }
            items_list.append(item)

        if current_customer:
            invoices.append((current_customer, items_list))

    return invoices

# Read customer information and items from a CSV file
def group_invoice_rows(rows):
    invoices = []
    current_customer = None
    items_list = []


    for row in rows:
        customer_info = {
            "name": row["company"],
            "salutation": row["salutation"],
            "firstName": row["firstName"],
            "lastName": row["lastName"],
            "streetNo": row["streetNo"],
            "street": row["street"],
            "city": row["city"],
            "zip": row["zip"],
            "contract1": row["contract1"],
            "contract2": row["contract2"],
            "contractDate": row["contractDate"],
            "paymentTerms": row["paymentTerms"],
            "periodStart": row["periodStart"],
            "periodEnd": row["periodEnd"],
            "orderRef": row["orderRef"]
        }

        if current_customer and current_customer != customer_info:
            invoices.append((current_customer, items_list))
            items_list = []

        current_customer = customer_info

        item = {
            "Pos": row["Pos"],
            "Active": row["Active"],
            "Unit": row["Unit"],
            "Description": row["Description"].replace("\\n", "\n"),  # Handle line breaks
            "Price": row["Price"]
        }
        items_list.append(item)

    if current_customer:
        invoices.append((current_customer, items_list))

    return invoices


def clear_string(string):
    string = string.replace('ä', 'ae')
    string = string.replace('ö', 'oe')
    string = string.replace('ü', 'ue')
    string = string.replace('ß', 'ss')
    string = string.replace('é', 'e')
    string = string.replace('è', 'e')
    string = string.replace(' ', '_')
    return string

if __name__ == "__main__":
    # Global variable to store the invoice number & filename
    current_invoice_number = int(input("Insert the starting invoice number: "))  
    filename = input("Enter the filename (e.g., cfm_neuigkeiten_Juli_2024.csv): ")

    # Path to the CSV file containing customer info and prices
    # csv_file = "customer_info_Oct2023.csv"
    csv_file = f"C:/Users/hamis/projects/work_projects/egehalt/egehalt_invoice/{filename}"

    base_output_path = "invoices"  # Root directory for all invoices
    outputPath = get_dated_output_path(base_output_path)

    invoices = read_invoice_data(csv_file, encoding='utf-8-sig')

    for customer_info, items in invoices:
        pdf_file_name = f"{outputPath}/{current_invoice_number}_{clear_string(customer_info['name'])}.pdf"
        create_facturx_invoice(pdf_file_name, current_invoice_number, customer_info, items)
        current_invoice_number += 1


