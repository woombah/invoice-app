import streamlit as st
import pandas as pd
from pathlib import Path
from invoice_create_facturx import create_facturx_invoice, group_invoice_rows, clear_string
from io import BytesIO
from zipfile import ZipFile

st.set_page_config(page_title="Rechnungsverwaltung", layout="wide")
st.title("Rechnungsverwaltung")

# Customer data is maintained in this project's CSV only.
customers_path = Path(__file__).resolve().parent / "customer.csv"

customer_columns = [
    "companyId",
    "company",
    "street",
    "streetNo",
    "zip",
    "city",
    "salutation",
    "firstName",
    "lastName",
    "orderRef",
    "paymentTerms",
    "contract1",
    "contract2",
    "contractDate",
]

column_labels = {
    "companyId": "Kundennummer",
    "company": "Firmenname",
    "street": "Straße",
    "streetNo": "Hausnummer",
    "zip": "Postleitzahl",
    "city": "Ort",
    "salutation": "Anrede",
    "firstName": "Vorname",
    "lastName": "Nachname",
    "orderRef": "Auftragsreferenz",
    "paymentTerms": "Zahlungsziel (Tage)",
    "contract1": "Infotext 1",
    "contract2": "Infotext 2",
    "contractDate": "Vertragsdatum",
    "periodStart": "Leistungsbeginn",
    "periodEnd": "Leistungsende",
    "Pos": "Position",
    "Description": "Beschreibung",
    "Active": "Menge",
    "Unit": "Einheit",
    "Price": "Nettopreis (EUR)",
    "Net total (EUR)": "Nettobetrag (EUR)",
}

if not customers_path.exists():
    st.error("Die Kundendatei customer.csv fehlt. Bitte stellen Sie sie im App-Verzeichnis bereit.")
    st.stop()

try:
    customers = pd.read_csv(customers_path, dtype=str)
except (OSError, UnicodeError, pd.errors.EmptyDataError, pd.errors.ParserError):
    st.error("Die Kundendatei konnte nicht gelesen werden. Bitte prüfen Sie die Datei und das CSV-Format.")
    st.stop()

missing_customer_columns = set(customer_columns).difference(customers.columns)
if missing_customer_columns:
    st.error(f"In der Kundendatei fehlen erforderliche Spalten: {', '.join(sorted(missing_customer_columns))}")
    st.stop()

highest_company_id = pd.to_numeric(customers["companyId"]).max() if not customers.empty else 0

def open_page(page, customer_view=None):
    st.session_state["page"] = page
    if customer_view is not None:
        st.session_state["customer_view"] = customer_view


def show_customer_form():
    st.caption("Erfassen Sie die Daten eines neuen Kunden.")
    with st.form("customer_form"):
        company = st.text_input("Firmenname")
        address_left, address_right = st.columns(2)
        with address_left:
            street = st.text_input("Straße")
            postal_code = st.text_input("Postleitzahl")
        with address_right:
            streetNo = st.text_input("Hausnummer")
            city = st.text_input("Ort")

        st.subheader("Kontakt")
        salutation = st.text_input("Anrede")
        contact_left, contact_right = st.columns(2)
        with contact_left:
            firstName = st.text_input("Vorname")
        with contact_right:
            lastName = st.text_input("Nachname")

        st.subheader("Vertrags- und Rechnungsdaten")
        orderRef = st.text_input("Auftragsreferenz")
        paymentTerms = st.text_input("Zahlungsziel (Tage)")
        contract1 = st.text_input("Infotext 1")
        contract2 = st.text_input("Infotext 2")
        contractDate = st.text_input("Vertragsdatum (TT.MM.JJJJ)")
        submitted = st.form_submit_button("Kunden speichern")

    if submitted:
        if not company.strip():
            st.error("Bitte geben Sie einen Firmennamen ein.")
        else:
            next_company_id = str(int(highest_company_id) + 1)
            customer = {
                "companyId": next_company_id,
                "company": company,
                "street": street,
                "streetNo": streetNo,
                "zip": postal_code,
                "city": city,
                "salutation": salutation,
                "firstName": firstName,
                "lastName": lastName,
                "orderRef": orderRef,
                "paymentTerms": paymentTerms,
                "contract1": contract1,
                "contract2": contract2,
                "contractDate": contractDate,
            }
            new_customer = pd.DataFrame([customer], columns=customer_columns)
            new_customer.to_csv(customers_path, header=False, index=False, mode="a")
            st.success("Kunde gespeichert.")
            st.dataframe(new_customer, hide_index=True, column_config=column_labels)
            #st.write(customer)
            


def show_home():
    st.header("Willkommen")
    st.write("Wählen Sie eine Aktion aus.")
    create_column, upload_column, invoice_column = st.columns(3)
    with create_column:
        st.subheader("Kunden")
        st.write("Erfassen Sie die Daten eines neuen Kunden.")
        st.button("Kunden anlegen", on_click=open_page, args=("Kunden", "Kunden anlegen"))
    with upload_column:
        st.subheader("CSV-Rechnungen")
        st.write("Laden Sie eine Rechnungs-CSV hoch und erstellen Sie mehrere Test-PDFs.")
        st.button("CSV hochladen", on_click=open_page, args=("CSV hochladen",))
    with invoice_column:
        st.subheader("Manuelle Rechnung")
        st.write("Wählen Sie einen Kunden aus, erfassen Sie Positionen und erstellen Sie eine Testrechnung.")
        st.button("Rechnung erstellen", on_click=open_page, args=("Rechnung erstellen",))
    st.button("Kunden anzeigen", on_click=open_page, args=("Kunden", "Kundenübersicht"))


def show_customers():
    st.header("Kunden")
    customer_view = st.radio(
        "Kundenaktionen",
        ["Kundenübersicht", "Kunden anlegen", "Kunden bearbeiten"],
        horizontal=True,
        key="customer_view",
    )
    if customer_view == "Kundenübersicht":
        st.caption("Hier können Sie Ihre Kundendaten einsehen.")
        st.dataframe(customers, hide_index=True, column_config=column_labels)
    elif customer_view == "Kunden anlegen":
        show_customer_form()
    else:
        if customers.empty:
            st.info("Es sind noch keine Kunden vorhanden.")
            return
        customer_names = customers.set_index("companyId")["company"].to_dict()

        selected_customer_id = st.selectbox(
            "Kunden zum Bearbeiten auswählen",
            options=customers["companyId"].tolist(),
            format_func=lambda customer_id: f"{customer_names[customer_id]} (ID {customer_id})",
        )
        selected_customer = customers[
            customers["companyId"] == selected_customer_id
        ]

        edited_customer = st.data_editor(
            selected_customer,
            hide_index=True,
            column_config=column_labels,
            disabled=["companyId"],
            key=f"edit_customer_{selected_customer_id}",
        )
        if st.button("Änderungen speichern"):
            updated_customers = customers.copy()
            updated_customers.loc[selected_customer.index,
                                  customer_columns] = (
                                      edited_customer[customer_columns]
                                  )
            updated_customers.to_csv(customers_path, index=False)
            st.success("Kundendaten gespeichert.")


def show_manual_invoice():
    st.header("Rechnung erstellen")
    # Existing customer data may contain differing details for the same ID.
    customer_choices = customers[["companyId", "company"]].drop_duplicates(subset=["companyId"])
    if customer_choices.empty:
        st.info("Es sind noch keine Kunden vorhanden.")
        return
    labels = {
        row["companyId"]: f"{row['company']} (ID {row['companyId']})"
        for row in customer_choices.to_dict(orient="records")
    }
    selected_customer_id = st.selectbox(
        "Kunde",
        options=customer_choices["companyId"].tolist(),
        format_func=lambda customer_id: labels[customer_id],
        index=None,
        placeholder="Kunden auswählen",
    )
    if selected_customer_id is not None:
        selected_customer = customers[customers["companyId"] == selected_customer_id]
        st.dataframe(selected_customer, hide_index=True, column_config=column_labels)
        invoice_number = st.number_input(
            "Rechnungsnummer", min_value=1, value=1, step=1
            )
        customer_details = selected_customer.fillna("").iloc[0].to_dict()
        if st.session_state.get("manual_invoice_customer_id") != selected_customer_id:
            st.session_state["manual_invoice_items"] = []
            st.session_state.pop("manual_pdf_data", None)
            st.session_state.pop("manual_pdf_name", None)
            st.session_state["manual_invoice_customer_id"] = selected_customer_id
        description = st.text_input("Beschreibung")
        quantity = st.number_input("Menge", min_value=0.0, value=1.0, step=0.01)
        unit_price = st.number_input("Nettopreis je Einheit (EUR)", min_value=0.0, value=1.0, step=0.01)
        unit = st.text_input("Einheit", value="Stk.")
        period_start = st.date_input("Leistungsbeginn", format="DD.MM.YYYY")
        period_end = st.date_input("Leistungsende", format="DD.MM.YYYY")
        item = {
            "Pos": "1",
            "Description": description,
            "Active": quantity,
            "Unit": unit,
            "Price": unit_price
        }

        if st.button("Position hinzufügen"):
            if not description.strip():
                st.error("Geben Sie eine Beschreibung ein, bevor Sie die Position hinzufügen.")
                st.stop()
            item["Pos"] = str(len(st.session_state["manual_invoice_items"]) + 1)
            st.session_state["manual_invoice_items"].append(item)
                
        if st.button("Letzte Position entfernen"):
            if st.session_state["manual_invoice_items"]:
                st.session_state["manual_invoice_items"].pop()

        st.write("Erfasste Positionen:", len(st.session_state["manual_invoice_items"]))
        customer_details["periodStart"] = period_start.strftime("%d.%m.%Y")
        customer_details["periodEnd"] = period_end.strftime("%d.%m.%Y")
        customer_details["name"] = customer_details["company"]
        invoice_draft = {"customer": customer_details,
                         "items": st.session_state["manual_invoice_items"]}        
        preview = pd.DataFrame(invoice_draft["items"])
        if not preview.empty:
            preview["Net total (EUR)"] = preview["Active"] * preview["Price"]

        st.dataframe(preview, hide_index=True, column_config=column_labels)


        if st.button("Testrechnung erstellen"):
            if not invoice_draft["items"]:
                st.error("Fügen Sie vor dem Erstellen mindestens eine Position hinzu.")
                st.stop()
            if period_end < period_start:
                st.error("Das Leistungsende darf nicht vor dem Leistungsbeginn liegen.")
                st.stop()
            output_folder = Path("test_invoices")
            filename = f"test_{invoice_number}_{clear_string(customer_details['name'])}.pdf"
            pdf_path = output_folder / filename
            if pdf_path.exists():
                st.error("Diese PDF-Datei existiert bereits. Wählen Sie eine andere Rechnungsnummer.")
                st.stop()
            output_folder.mkdir(exist_ok=True)

            create_facturx_invoice(
                str(pdf_path),
                invoice_number,
                invoice_draft["customer"],
                invoice_draft["items"],
            )
            st.session_state["manual_pdf_data"] = pdf_path.read_bytes()
            st.session_state["manual_pdf_name"] = pdf_path.name

            st.success(f"Testrechnung erstellt: {pdf_path.name}")

        if st.session_state.get("manual_pdf_data"):
            st.download_button(
                "PDF herunterladen",
                data=st.session_state["manual_pdf_data"],
                file_name=st.session_state["manual_pdf_name"],
                mime="application/pdf",
            )


def show_csv_upload():
    st.header("Rechnungs-CSV hochladen")
    uploaded_file = st.file_uploader(
        "Rechnungs-CSV hochladen",
        type=["csv"],
        on_change=lambda: st.session_state.pop("batch_zip_data", None),
    )
    if uploaded_file is not None:
        try:
            invoice_rows = pd.read_csv(uploaded_file, dtype=str)
        
        except pd.errors.EmptyDataError:
            st.error("Die hochgeladene CSV-Datei ist leer.")
        except pd.errors.ParserError:
            st.error("Die CSV-Datei konnte nicht gelesen werden. Bitte prüfen Sie das Format.")
    
        else:
            required_columns = {
        "company",
        "salutation",
        "firstName",
        "lastName",
        "street",
        "streetNo",
        "city",
        "zip",
        "contractDate",
        "orderRef",
        "contract1",
        "contract2",
        "paymentTerms",
        "periodStart",
        "periodEnd",
        "Pos",
        "Active",
        "Unit",
        "Description",
        "Price",
    }
            missing_columns = required_columns.difference(invoice_rows.columns)
            if missing_columns:
                st.error(f"Erforderliche CSV-Spalten fehlen: {', '.join(sorted(missing_columns))}")
            elif invoice_rows.empty:
                st.warning("Die CSV-Datei enthält Spaltenüberschriften, aber keine Rechnungspositionen.")
            else:
                st.dataframe(invoice_rows, hide_index=True, column_config=column_labels)
                starting_invoice_number = st.number_input("Erste Rechnungsnummer", min_value=1, value=1, step=1)
                if st.button("Rechnungen erstellen"):
                    invoice_records = invoice_rows.fillna("").to_dict(orient="records")
                    invoices = group_invoice_rows(invoice_records)
                    st.write(f"Vorbereitete Rechnungen: {len(invoices)}")
                    output_folder = Path("test_invoices")
                    output_folder.mkdir(exist_ok=True)
                    planned_paths = []
                    for invoice_number, (customer, _) in enumerate(invoices, start=starting_invoice_number):
                        filename = f"test_{invoice_number}_{clear_string(customer['name'])}.pdf"
                        planned_paths.append(output_folder / filename)
                    existing_paths = [path for path in planned_paths if path.exists()]
                    if existing_paths:
                        st.error("Einige der vorgesehenen PDF-Dateien existieren bereits. Wählen Sie eine andere erste Rechnungsnummer.")
                        st.stop()
                    for invoice_number, ((customer_info, items), pdf_path) in enumerate(
                        zip(invoices, planned_paths),
                        start=starting_invoice_number,
                    ):
                        create_facturx_invoice(
                            str(pdf_path),
                            invoice_number,
                            customer_info,
                            items,
                        )
                    zip_buffer = BytesIO()
                    with ZipFile(zip_buffer, "w") as zip_file:
                        for pdf_path in planned_paths:
                            zip_file.write(pdf_path, arcname=pdf_path.name)

                    st.session_state["batch_zip_data"] = zip_buffer.getvalue()

                    st.success(f"{len(invoices)} Testrechnungen erstellt.")

                if st.session_state.get("batch_zip_data"):
                    st.download_button(
                        "Rechnungen als ZIP herunterladen",
                        data=st.session_state["batch_zip_data"],
                        file_name="test_invoices.zip",
                        mime="application/zip",
                    )

page = st.radio(
    "Navigation",
    ["Startseite", "Kunden", "CSV hochladen", "Rechnung erstellen"],
    horizontal=True,
    key="page",
    label_visibility="collapsed",
)
st.divider()

if page == "Startseite":
    show_home()
elif page == "Kunden":
    show_customers()
elif page == "CSV hochladen":
    show_csv_upload()
else:
    show_manual_invoice()
