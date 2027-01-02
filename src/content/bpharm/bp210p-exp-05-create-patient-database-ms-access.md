---
title: "Create a Database in MS Access to Store Patient Information with Required Fields"
description: "Complete BP210P PCI practical manual to design a structured Patient Information Database table in MS Access with primary keys, data types, and validation rules."
semester: 2
type: "Practical"
practicalType: "Database (MS Access)"
subjectCode: "BP210P"
subjectName: "Computer Applications in Pharmacy"
subject: "Computer Applications in Pharmacy"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp210p-exp-05-create-patient-database-ms-access-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** In **MS Access**, every relational database starts with a well-designed **Table** (`tbl_Patients`) created in **Design View** — assign every column the right **Data Type** (`AutoNumber`, `Short Text`, `Number`, `Date/Time`, `Yes/No`) and lock a unique **Primary Key** (`PatientID`) to prevent duplicate patient records.

## 1. Aim
To create a relational **Patient Information Database** in **Microsoft Access** with appropriate fields, data types, field properties, validation rules, and a primary key as per PCI B.Pharm `BP210P` syllabus.

## 2. Objectives
- Create a new `.accdb` database file in MS Access.
- Design a structured **`tbl_Patients`** table using **Design View**.
- Select accurate **Data Types**, **Field Sizes**, **Input Masks**, and **Validation Rules**.
- Assign **`PatientID` as Primary Key** and enter sample patient records in **Datasheet View**.

## 3. Apparatus & Materials
- **Hardware:** Computer running Windows.
- **Software:** Microsoft Access (2016/2019/365) or LibreOffice Base (equivalent).

## 4. Theory / Principle & Chemical Reactions
A **DBMS (Database Management System)** like MS Access stores structured data in **tables** (rows = **records**, columns = **fields**), eliminating redundancy and enabling rapid search, filtering, and reporting.
- **Primary Key:** A unique, non-null identifier assigned to every row (e.g., `PatientID` = `101, 102, 103...`) ensuring **entity integrity**.
- **Validation Rule:** Prevents invalid data entry (e.g., `Age` rule **`>0 And <=120`**, with Validation Text *"Enter a valid age between 1 and 120"*).

## 5. Labeled Diagram
<div class="bc-diagram-card"><svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MS Access Patient Table Schema">
<rect x="0" y="0" width="820" height="460" rx="16" fill="#f7fbf9" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="410" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP210P Exp-05: MS Access Patient Database (tbl_Patients) Schema</text>
<rect x="44" y="62" width="732" height="360" rx="12" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
<rect x="44" y="62" width="732" height="44" rx="12" fill="#0f766e"/>
<text x="410" y="90" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#ffffff">Table Design View: tbl_Patients (PharmacyDB.accdb)</text>
<rect x="64" y="122" width="692" height="34" rx="4" fill="#e2e8f0"/>
<text x="86" y="144" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">Key | Field Name</text>
<text x="310" y="144" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">Data Type</text>
<text x="470" y="144" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">Property / Validation Rule</text>
<line x1="64" y1="190" x2="756" y2="190" stroke="#e2e8f0" stroke-width="1"/>
<text x="86" y="176" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#b45309">PK &nbsp; PatientID</text>
<text x="310" y="176" font-family="system-ui,sans-serif" font-size="11" fill="#0369a1">AutoNumber</text>
<text x="470" y="176" font-family="system-ui,sans-serif" font-size="11" fill="#475569">Unique, Indexed (No Duplicates)</text>
<line x1="64" y1="224" x2="756" y2="224" stroke="#e2e8f0" stroke-width="1"/>
<text x="86" y="210" font-family="system-ui,sans-serif" font-size="11" fill="#1e293b">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; PatientName</text>
<text x="310" y="210" font-family="system-ui,sans-serif" font-size="11" fill="#0369a1">Short Text (60)</text>
<text x="470" y="210" font-family="system-ui,sans-serif" font-size="11" fill="#475569">Required = Yes</text>
<line x1="64" y1="258" x2="756" y2="258" stroke="#e2e8f0" stroke-width="1"/>
<text x="86" y="244" font-family="system-ui,sans-serif" font-size="11" fill="#1e293b">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Age</text>
<text x="310" y="244" font-family="system-ui,sans-serif" font-size="11" fill="#0369a1">Number (Byte/Int)</text>
<text x="470" y="244" font-family="system-ui,sans-serif" font-size="11" fill="#475569">Rule: &gt;0 And &lt;=120</text>
<line x1="64" y1="292" x2="756" y2="292" stroke="#e2e8f0" stroke-width="1"/>
<text x="86" y="278" font-family="system-ui,sans-serif" font-size="11" fill="#1e293b">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Gender</text>
<text x="310" y="278" font-family="system-ui,sans-serif" font-size="11" fill="#0369a1">Short Text (10)</text>
<text x="470" y="278" font-family="system-ui,sans-serif" font-size="11" fill="#475569">Lookup: "Male","Female","Other"</text>
<line x1="64" y1="326" x2="756" y2="326" stroke="#e2e8f0" stroke-width="1"/>
<text x="86" y="312" font-family="system-ui,sans-serif" font-size="11" fill="#1e293b">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ContactNo</text>
<text x="310" y="312" font-family="system-ui,sans-serif" font-size="11" fill="#0369a1">Short Text (15)</text>
<text x="470" y="312" font-family="system-ui,sans-serif" font-size="11" fill="#475569">Input Mask: 00000-00000</text>
<line x1="64" y1="360" x2="756" y2="360" stroke="#e2e8f0" stroke-width="1"/>
<text x="86" y="346" font-family="system-ui,sans-serif" font-size="11" fill="#1e293b">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Diagnosis / Disease</text>
<text x="310" y="346" font-family="system-ui,sans-serif" font-size="11" fill="#0369a1">Short Text (100)</text>
<text x="470" y="346" font-family="system-ui,sans-serif" font-size="11" fill="#475569">Default Value: "General"</text>
<text x="86" y="382" font-family="system-ui,sans-serif" font-size="11" fill="#1e293b">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; VisitDate / Allergies</text>
<text x="310" y="382" font-family="system-ui,sans-serif" font-size="11" fill="#0369a1">Date/Time / Long Text</text>
<text x="470" y="382" font-family="system-ui,sans-serif" font-size="11" fill="#475569">Default: Date() | Format: Short Date</text>
</svg></div>

## 6. Step-by-Step Procedure
1. **Launch MS Access:** Click **Blank Database**, name it **`PharmacyDB.accdb`**, choose your working folder, and click **Create**.
2. **Switch to Design View:** Right-click `Table1` → **Design View** and save the table name as **`tbl_Patients`**.
3. **Define Fields &amp; Data Types:** Enter fields exactly as shown in the schema table (`PatientID`, `PatientName`, `Age`, `Gender`, `ContactNo`, `Address`, `Diagnosis`, `PrescribedDrug`, `Allergies`, `VisitDate`, `FollowUpRequired`).
4. **Set Primary Key:** Select `PatientID`, click the **Primary Key** gold key icon on the Design ribbon.
5. **Apply Properties &amp; Validation Rules:**
   - Set `PatientName` → **Required = Yes**.
   - Set `Age` → Validation Rule **`>0 And <=120`**, Validation Text *"Enter valid age (1–120)"*.
   - Set `VisitDate` → Default Value **`Date()`**.
   - Set `ContactNo` → **Short Text** (never Number — preserves leading zeros and handles 10-digit phones!).
6. **Save &amp; Populate Data:** Press `Ctrl + S`, switch to **Datasheet View**, and enter at least **5–10 realistic patient records**.

## 7. Observations & Evaluation (Sample Records)
| PatientID | PatientName | Age | Gender | Diagnosis | PrescribedDrug | VisitDate |
|---|---|---|---|---|---|---|
| 1 | Aarav Verma | 45 | Male | Type 2 Diabetes | Metformin 500 mg | 02-01-2027 |
| 2 | Meera Nair | 52 | Female | Hypertension | Amlodipine 5 mg | 02-01-2027 |
| 3 | Rohan Das | 28 | Male | Acute Sinusitis | Amoxicillin 500 mg | 02-01-2027 |
| 4 | Kavita Rao | 36 | Female | Hypothyroidism | Levothyroxine 50 mcg | 02-01-2027 |
| 5 | Suresh Patel | 61 | Male | Dyslipidaemia | Atorvastatin 20 mg | 02-01-2027 |

## 8. Key Rule / Reference / Calculation
- **Phone Numbers = Short Text, NOT Number:** Phone numbers are identifiers, not quantities for math — storing them as `Short Text` avoids integer overflow on 10-digit numbers and preserves leading zeros (`0`).
- **AutoNumber Primary Key:** Automatically assigns sequential unique IDs whenever a new row is created.

## 9. Result / Report
A structured MS Access patient database (**`PharmacyDB.accdb` → `tbl_Patients`**) with defined fields, primary key, validation rules, and sample patient records was successfully created and verified.

## 10. Precautions & Sources of Error
- **Avoid spaces in field names:** Use `PatientName` or `Patient_Name` instead of `Patient Name` to simplify SQL queries and XML export later.
- **Patient privacy:** Never store real unconsented patient identifiers in classroom lab exercises — always use fictitious sample records.

## 11. Clinical & Pharmaceutical Relevance
Structured **Electronic Health Records (EHR)** and **Pharmacy Management Systems (PMS)** store patient demographics, **drug allergies**, diagnoses, and dispensing histories to catch duplicate therapy and life-threatening **drug-allergy interactions**.

## 12. High-Yield Viva Questions & Answers
<details><summary><strong>1. What is the file extension of modern MS Access databases?</strong></summary><p><code>.accdb</code> (introduced in Access 2007; older versions used <code>.mdb</code>).</p></details>
<details><summary><strong>2. What is a Primary Key?</strong></summary><p>A field (or combination of fields) that uniquely identifies every record in a table; it cannot contain duplicate or NULL values.</p></details>
<details><summary><strong>3. Why should phone numbers be stored as Short Text instead of Number?</strong></summary><p>Phone numbers are never used in arithmetic calculations, and <code>Short Text</code> prevents 32-bit integer overflow and preserves leading zeros or country codes (<code>+91</code>).</p></details>
<details><summary><strong>4. Distinguish between a Record and a Field.</strong></summary><p>A <em>Field</em> (column) is one attribute (e.g., <code>Age</code>); a <em>Record</em> (row) is one complete patient entry containing all fields.</p></details>
<details><summary><strong>5. What is the purpose of a Validation Rule?</strong></summary><p>To enforce data integrity by rejecting invalid entries automatically (e.g., blocking an age of <code>-5</code> or <code>250</code>).</p></details>
<details><summary><strong>6. What is the difference between Design View and Datasheet View?</strong></summary><p><em>Design View</em> defines table structure (fields, data types, keys); <em>Datasheet View</em> displays and edits actual data rows.</p></details>
<details><summary><strong>7. What does the AutoNumber data type do?</strong></summary><p>It automatically generates a unique sequential integer for every newly added record.</p></details>
<details><summary><strong>8. What is the maximum length of a Short Text field in MS Access?</strong></summary><p>255 characters (use <em>Long Text</em> / Memo for longer clinical notes).</p></details>
