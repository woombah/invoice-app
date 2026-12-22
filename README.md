# Invoice App

An internal Streamlit application for creating PDF invoices with embedded Factur-X XML.

## Features

- Generate invoice batches from uploaded CSV files.
- Create and edit customer records.
- Create manual invoices with multiple line items and a preview.
- Use a German-language interface.

## Current status

The app is a local, single-user prototype. Authentication, shared storage, and AWS deployment are not yet implemented. Invoice validation, error handling, and invoice-number management need further work before production use.

## Local data

The app requires a `customer.csv` file beside `app.py` with the following columns:

```text
companyId,company,street,streetNo,zip,city,salutation,firstName,lastName,orderRef,paymentTerms,contract1,contract2,contractDate
```

A file containing only this header is supported. Real customer data and generated invoices are excluded from Git. Generated test PDFs are saved in `test_invoices/`.

## Run locally

With the project dependencies installed in `.venv`, run this command from the project folder in PowerShell:

```powershell
.\.venv\Scripts\python.exe -m streamlit run app.py
```

Install dependencies with `python -m pip install -r requirements.txt` while the project’s virtual environment is active.
