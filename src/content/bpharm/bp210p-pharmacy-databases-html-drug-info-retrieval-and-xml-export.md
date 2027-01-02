---
title: "BP210P Pharmacy Databases, HTML, Drug Info Retrieval & XML Export"
description: "Complete PCI B.Pharm Sem 2 BP210P manual covering MS Word questionnaires/labels, HTML web pages, online drug/ADR search, MS Access DBs, SQL, and XML export."
semester: 2
type: "Practical"
practicalType: "Dispensing"
subjectCode: "BP210P"
subjectName: "Computer Applications in Pharmacy – Practical"
subject: "Computer Applications in Pharmacy"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp210p-pharmacy-databases-html-drug-info-retrieval-and-xml-export-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** Covers all **12 official PCI BP210P practical exercises** in one structured handbook: MS Word clinical questionnaires &amp; mail-merge pharmacy labels, HTML5 personal/pharmacy web pages, evidence-based online **drug/ADR retrieval (DailyMed, PubMed, CDSCO)**, and **MS Access** relational patient/drug/invoice databases with forms, SQL queries, reports, **HTML**, and **XML** data export.

## 1. Aim
To design, build, query, and export pharmacy informatics deliverables covering:
1. **MS Word:** Clinical disease questionnaire and automated pharmacy mailing/dispensing labels (Mail Merge).
2. **HTML Web Page:** Structured personal/pharmacy web page using semantic HTML tags.
3. **Online Drug Information Retrieval:** Systematic lookup of drug monographs, interactions, and Adverse Drug Reactions (ADRs).
4. **MS Access Relational Database:** Patient &amp; drug master tables, data-entry forms, invoice tables, SQL/design queries, printable reports, and **HTML / XML export**.

## 2. Objectives
- Structure validated clinical questionnaires and batch-generate patient mailing/prescription labels using MS Word Mail Merge.
- Author clean HTML5 markup (`<header>`, `<table>`, `<ul>`, `<a>`) and verify rendering in a web browser.
- Retrieve authoritative drug safety and pharmacology information from DailyMed, MedlinePlus, PubMed, and IPC/PvPI databases.
- Normalize pharmacy entities (`Patients`, `Drugs`, `Invoices`) with Primary Keys (`PK`) and Foreign Keys (`FK`), execute parameterized queries, and export tables as portable `.html` and `.xml` files.

## 3. Apparatus & Software Required

| Category | Hardware / System Requirements | Software & Online Databases |
|---|---|---|
| **Workstation** | Desktop/Laptop PC (Windows 10/11, ≥8 GB RAM, 1920×1080 display) | Microsoft Office Suite (**MS Word**, **MS Access**, **MS Excel**) |
| **Web & Code** | Modern browser (Google Chrome / Microsoft Edge) with DevTools | Plain-text / code editor (Notepad++ or VS Code) for HTML &amp; XML validation |
| **Connectivity** | Active broadband internet connection + local printer (optional for labels) | PubMed (NCBI), DailyMed (FDA), DrugBank, CDSCO / PvPI ADR Portal |

## 4. Theory & Informatics Principles

### A. Relational Database Management System (RDBMS) in Pharmacy
Hospital and retail pharmacy systems store structured records in linked **tables (relations)** to eliminate data redundancy and prevent dispensing errors:
- **Primary Key (PK):** A unique, non-null identifier for each record (e.g., `Patient_ID`, `Drug_ID`, `Invoice_No`).
- **Foreign Key (FK):** A field in a child table (`Invoices.Patient_ID`) referencing a Primary Key in a parent table (`Patients.Patient_ID`) to enforce **referential integrity**.
- **Core Access Objects:** **Tables** (storage), **Forms** (validated data entry), **Queries** (SQL filtering/calculations such as `Line_Total = Qty * Unit_Price`), and **Reports** (formatted printable summaries and bills).

### B. Markup Standards: HTML vs. XML
- **HTML (HyperText Markup Language):** Uses predefined presentation/semantic tags (`<h1>`, `<p>`, `<table>`) to *display* pharmacy web pages in browsers.
- **XML (eXtensible Markup Language):** Uses custom, self-descriptive tags (`<DrugRecord><GenericName>Metformin</GenericName></DrugRecord>`) to *store and exchange* structured clinical/inventory data across heterogeneous hospital systems (e.g., HL7/FHIR, FDA Structured Product Labeling).

## 5. Labeled Pharmacy Informatics Architecture Diagram

<div class="bc-diagram-card">
<svg viewBox="0 0 820 460" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Relational pharmacy database schema in MS Access with SQL query, HTML, and XML export workflow">
  <rect x="0" y="0" width="820" height="460" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="30" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP210P Pharmacy Relational Database (MS Access) &amp; Export Pipeline</text>
  <rect x="30" y="58" width="210" height="162" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
  <rect x="30" y="58" width="210" height="32" rx="8" fill="#0f766e"/>
  <text x="135" y="79" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#ffffff">Table: Patients</text>
  <text x="44" y="112" font-family="monospace" font-size="11.5" font-weight="700" fill="#b45309">PK Patient_ID (Auto)</text>
  <text x="44" y="134" font-family="monospace" font-size="11.5" fill="#1e293b">Full_Name (ShortText)</text>
  <text x="44" y="156" font-family="monospace" font-size="11.5" fill="#1e293b">Age_Sex (ShortText)</text>
  <text x="44" y="178" font-family="monospace" font-size="11.5" fill="#1e293b">Diagnosis (ShortText)</text>
  <text x="44" y="200" font-family="monospace" font-size="11.5" fill="#1e293b">Allergies (ShortText)</text>
  <rect x="305" y="58" width="210" height="162" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
  <rect x="305" y="58" width="210" height="32" rx="8" fill="#2563eb"/>
  <text x="410" y="79" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#ffffff">Table: Invoices</text>
  <text x="319" y="112" font-family="monospace" font-size="11.5" font-weight="700" fill="#b45309">PK Invoice_No (Auto)</text>
  <text x="319" y="134" font-family="monospace" font-size="11.5" font-weight="700" fill="#0f766e">FK Patient_ID (Number)</text>
  <text x="319" y="156" font-family="monospace" font-size="11.5" font-weight="700" fill="#6d28d9">FK Drug_ID (Number)</text>
  <text x="319" y="178" font-family="monospace" font-size="11.5" fill="#1e293b">Qty_Dispensed (Int)</text>
  <text x="319" y="200" font-family="monospace" font-size="11.5" fill="#1e293b">Total_INR (Currency)</text>
  <rect x="580" y="58" width="210" height="162" rx="8" fill="#ffffff" stroke="#6d28d9" stroke-width="2"/>
  <rect x="580" y="58" width="210" height="32" rx="8" fill="#6d28d9"/>
  <text x="685" y="79" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#ffffff">Table: Drug_Master</text>
  <text x="594" y="112" font-family="monospace" font-size="11.5" font-weight="700" fill="#b45309">PK Drug_ID (Auto)</text>
  <text x="594" y="134" font-family="monospace" font-size="11.5" fill="#1e293b">Generic_Name (Text)</text>
  <text x="594" y="156" font-family="monospace" font-size="11.5" fill="#1e293b">Strength_Form (Text)</text>
  <text x="594" y="178" font-family="monospace" font-size="11.5" fill="#1e293b">Unit_Price (Currency)</text>
  <text x="594" y="200" font-family="monospace" font-size="11.5" fill="#1e293b">Expiry_Date (Date)</text>
  <line x1="240" y1="130" x2="305" y2="130" stroke="#0f766e" stroke-width="2.5"/>
  <text x="272" y="122" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0f766e">1 : ∞</text>
  <line x1="515" y1="152" x2="580" y2="152" stroke="#6d28d9" stroke-width="2.5"/>
  <text x="548" y="144" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#6d28d9">∞ : 1</text>
  <line x1="410" y1="220" x2="410" y2="264" stroke="#334155" stroke-width="2"/>
  <polygon points="410,270 404,258 416,258" fill="#334155"/>
  <rect x="60" y="272" width="700" height="64" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="410" y="295" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#312e81">SQL Query &amp; Form Processing Layer</text>
  <text x="410" y="319" text-anchor="middle" font-family="monospace" font-size="11.5" fill="#1e1b4b">SELECT Full_Name, Generic_Name, Qty_Dispensed * Unit_Price AS Bill FROM Invoices...</text>
  <line x1="190" y1="336" x2="190" y2="372" stroke="#334155" stroke-width="2"/>
  <line x1="410" y1="336" x2="410" y2="372" stroke="#334155" stroke-width="2"/>
  <line x1="630" y1="336" x2="630" y2="372" stroke="#334155" stroke-width="2"/>
  <rect x="75" y="374" width="230" height="60" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/>
  <text x="190" y="399" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#0f766e">MS Access Report &amp; Labels</text>
  <text x="190" y="419" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#475569">Printable Patient Bill &amp; Mail Merge</text>
  <rect x="325" y="374" width="170" height="60" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
  <text x="410" y="399" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#b45309">HTML Export (.html)</text>
  <text x="410" y="419" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#475569">Browser-Ready Drug Table</text>
  <rect x="515" y="374" width="230" height="60" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="630" y="399" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#6d28d9">XML Export (.xml + .xsd)</text>
  <text x="630" y="419" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#475569">Interoperable Data Exchange</text>
</svg>
</div>

## 6. Step-by-Step Procedure

### Module 1: MS Word — Disease Questionnaire & Mailing Labels (PCI Ex. 1 &amp; 4)
1. **Disease Questionnaire (Type 2 Diabetes Mellitus):** Open MS Word → insert a structured 2-column header (Institution, Date, Patient ID) → add demographic fields, symptom checkboxes (`Developer → Check Box Content Control`), medication history table, and lifestyle/adherence Likert scale → save as `Diabetes_Questionnaire.docx`.
2. **Mailing / Prescription Labels:** Prepare a recipient list in MS Excel (`Patient_Name`, `Address`, `City_PIN`, `Rx_Ref`). In MS Word go to **Mailings → Start Mail Merge → Labels** (select Avery 5160 / 30-per-page) → **Select Recipients → Use an Existing List** → insert merge fields → click **Update Labels** → **Finish &amp; Merge → Edit Individual Documents**.

### Module 2: HTML Personal & Pharmacy Web Page (PCI Ex. 2)
1. Open Notepad++ / VS Code and write a valid HTML5 document containing `<!DOCTYPE html>`, `<title>`, `<header>`, bio paragraph, `<table>` of B.Pharm subjects, and `<ul>` of career skills.
2. Save as `pharmacy_profile.html` (UTF-8 encoding) and open in Chrome/Edge to verify layout, hyperlinks, and table borders.

### Module 3: Online Drug Information & ADR Retrieval (PCI Ex. 3)
1. Select an index drug (e.g., **Metformin HCl 500 mg** or **Atorvastatin 20 mg**).
2. Query **DailyMed** (FDA official labeling) for mechanism of action, indications, renal dosing limits (eGFR &lt;30 mL/min contraindication for metformin), and boxed warnings (lactic acidosis).
3. Query **PubMed** using Boolean operators (`"Metformin"[MeSH] AND "Lactic Acidosis"[Title/Abstract]`) and log PMID, journal, and clinical ADR management summary in a structured table.

### Module 4: MS Access — Patient DB, Forms, Invoices, Queries, Reports &amp; Export (PCI Ex. 5–12)
1. **Create Database &amp; Tables:** Launch MS Access → Blank Database (`Pharmacy_DB.accdb`) → create `Patients`, `Drug_Master`, and `Invoices` tables in **Design View** with appropriate data types (`AutoNumber`, `Short Text`, `Currency`, `Date/Time`) and set Primary Keys.
2. **Define Relationships:** Go to **Database Tools → Relationships**, link `Patients.Patient_ID` → `Invoices.Patient_ID` and `Drug_Master.Drug_ID` → `Invoices.Drug_ID` with **Enforce Referential Integrity** checked.
3. **Create Forms:** Select `Patients` → **Create → Form Wizard** → choose Columnar layout → enter 5 sample patient records and 5 drug records.
4. **Build Queries:** Go to **Create → Query Design** → add `Patients`, `Invoices`, and `Drug_Master` → filter drugs with stock &lt;50 or calculate `Total_Bill: [Qty_Dispensed]*[Unit_Price]` → run and save as `Qry_Patient_Billing`.
5. **Generate Report:** Select `Qry_Patient_Billing` → **Create → Report Wizard** → group by `Patient_ID`, sum `Total_Bill`, apply tabular layout, and preview in Print Preview.
6. **Export to HTML &amp; XML:** Select `Drug_Master` → **External Data → Export → More → HTML Document** (`Drug_Master.html`, check *"Export data with formatting and layout"*). Repeat via **External Data → Export → XML File** (`Drug_Master.xml`, checking both *Data (XML)* and *Schema (XSD)*) and inspect both files in a browser/editor.

## 7. Observations & Verified Outputs

| PCI Exercise Module | Deliverable File / Output | Key Verified Fields / Elements |
|---|---|---|
| **Ex. 1 &amp; 4: MS Word** | `Diabetes_Questionnaire.docx`, `Patient_Labels.docx` | 12 structured clinical items; 30-up Mail Merge labels generated without blank merges |
| **Ex. 2: HTML Web Page** | `pharmacy_profile.html` | Valid HTML5 DOM (`<h1>`, `<p>`, `<table>`, `<ul>`, `<a>`) rendered cleanly in Chrome |
| **Ex. 3: Online Drug/ADR** | Monograph Log (`Metformin HCl`) | Boxed warning (lactic acidosis), eGFR &lt;30 contraindication, vitamin B<sub>12</sub> depletion |
| **Ex. 5–10: MS Access** | `Pharmacy_DB.accdb` (3 tables, 2 forms, 2 queries, 1 report) | 1:∞ referential integrity enforced; `Qry_Patient_Billing` computed accurate INR totals |
| **Ex. 11–12: Export** | `Drug_Master.html` &amp; `Drug_Master.xml` (+ `.xsd`) | Well-formed HTML `<table>` and valid hierarchical XML nodes (`<Drug_Master>`) |

## 8. Worked Sample SQL & XML Snippets
- **Sample Access SQL Query (`Qry_Patient_Billing`):**
  - `SELECT Patients.Full_Name, Drug_Master.Generic_Name, Invoices.Qty_Dispensed, (Invoices.Qty_Dispensed * Drug_Master.Unit_Price) AS Total_INR FROM (Patients INNER JOIN Invoices ON Patients.Patient_ID = Invoices.Patient_ID) INNER JOIN Drug_Master ON Invoices.Drug_ID = Drug_Master.Drug_ID;`
- **Sample Exported XML Record (`Drug_Master.xml`):**
  - `<Drug_Master><Drug_ID>101</Drug_ID><Generic_Name>Metformin HCl</Generic_Name><Strength_Form>500 mg Tablet</Strength_Form><Unit_Price>2.40</Unit_Price></Drug_Master>`

## 9. Result / Report
All 12 PCI BP210P pharmacy informatics tasks—including MS Word clinical questionnaire and Mail Merge labels, HTML5 personal webpage, DailyMed/PubMed drug-ADR retrieval, and the relational MS Access `Pharmacy_DB.accdb` with SQL queries, formatted reports, and verified **HTML** and **XML** exports—were built and validated without syntax or referential-integrity errors.

## 10. Precautions & Sources of Error
- **Data Type Mismatch on Joins:** Foreign Keys referencing an `AutoNumber` Primary Key must be set to **Number (Long Integer)**; using Short Text causes a relationship creation error in MS Access.
- **Unclosed HTML/XML Tags:** XML is strictly case-sensitive (`<Drug_ID>` ≠ `<drug_id>`) and rejects unclosed tags or unescaped `&` characters (use `&amp;`).
- **Source Verification in Drug Retrieval:** Never cite unverified blogs for clinical dosing or ADRs; always cross-check primary regulatory monographs (FDA DailyMed, CDSCO, IPC/PvPI, WHO Vigibase).
- **Backup Before Schema Edits:** Always close open tables before editing relationships or exporting XML to prevent file-locking errors.

## 11. Clinical & Pharmaceutical Relevance
- **Hospital Pharmacy & e-Prescribing (CPOE):** Relational patient–drug databases power real-time **drug–drug interaction alerts**, allergy cross-checks, and FEFO (First-Expired, First-Out) inventory control.
- **Regulatory Submissions & Pharmacovigilance:** Individual Case Safety Reports (ICSRs) submitted to PvPI/WHO-UMC and FDA Structured Product Labels (SPL) rely directly on **XML schemas (ICH E2B(R3))** for error-free global data exchange.

## 12. High-Yield Viva Questions & Answers

<details>
<summary>1. What is the difference between a Primary Key and a Foreign Key in MS Access?</summary>
A <strong>Primary Key (PK)</strong> uniquely identifies each record in its own table and cannot contain duplicates or NULL values. A <strong>Foreign Key (FK)</strong> is a field in a related table that references the PK of another table to link records and enforce referential integrity.
</details>

<details>
<summary>2. How does XML differ from HTML in pharmacy applications?</summary>
<strong>HTML</strong> uses predefined tags to format and display information in a web browser, whereas <strong>XML</strong> uses custom, self-describing tags to structure, validate (via XSD), and exchange data between software systems such as hospital EHRs and regulatory portals.
</details>

<details>
<summary>3. What is Mail Merge in MS Word, and how is it used in a pharmacy?</summary>
Mail Merge links a static template document (letter or label sheet) to a structured data source (Excel/Access patient list) to batch-generate personalized prescription labels, refill reminders, or clinic notices automatically.
</details>

<details>
<summary>4. What is Referential Integrity in a relational database?</summary>
Referential integrity is a constraint preventing "orphan" records—for example, it stops a user from creating an invoice for a non-existent <code>Patient_ID</code> or deleting a drug record that is still referenced in active billing history.
</details>

<details>
<summary>5. Name three authoritative online databases for drug information and ADR retrieval.</summary>
<strong>DailyMed</strong> (US FDA official drug labeling), <strong>PubMed / MEDLINE</strong> (NCBI peer-reviewed biomedical literature), and <strong>DrugBank / IPC-PvPI</strong> (pharmacology and Indian pharmacovigilance data).
</details>

<details>
<summary>6. What is the difference between a Form and a Report in MS Access?</summary>
A <strong>Form</strong> is an interactive on-screen interface designed for entering, editing, and viewing individual records safely, whereas a <strong>Report</strong> is a read-only, formatted layout optimized for grouping, summarizing totals, and printing or exporting to PDF.
</details>

<details>
<summary>7. What is an XSD file generated during XML export?</summary>
<strong>XSD (XML Schema Definition)</strong> defines the legal building blocks, element hierarchy, and data types (string, decimal, date) of an XML file so receiving healthcare systems can validate data structure automatically.
</details>

<details>
<summary>8. How do Boolean operators (AND, OR, NOT) improve PubMed literature searches?</summary>
<strong>AND</strong> narrows results to articles containing all terms, <strong>OR</strong> broadens results to include synonyms (e.g., <code>paracetamol OR acetaminophen</code>), and <strong>NOT</strong> excludes irrelevant concepts.
</details>
