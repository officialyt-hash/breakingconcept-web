---
title: "Generating and Printing a Report from the Patient Database in MS Access"
description: "Complete BP210P PCI practical manual to design, group, summarize, preview, and print professional patient database reports in MS Access."
semester: 2
type: "Practical"
practicalType: "Database (MS Access)"
subjectCode: "BP210P"
subjectName: "Computer Applications in Pharmacy"
subject: "Computer Applications in Pharmacy"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp210p-exp-07-generate-and-print-patient-report-ms-access-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** While **Forms** handle data *entry*, **MS Access Reports** (`rpt_Patients`) transform `tbl_Patients` into clean, grouped, print-ready summaries with **headers, footers, page numbers, automatic totals (`=Count([PatientID])`), and PDF export**.

## 1. Aim
To generate, format, preview, and print a structured **Report from the Patient Database (`tbl_Patients`)** in **Microsoft Access** as per PCI B.Pharm `BP210P` syllabus.

## 2. Objectives
- Create a grouped and sorted patient report using the **Report Wizard**.
- Customise **Report Header, Page Header, Detail, Page Footer, and Report Footer** sections.
- Add summary expressions (`=Count([PatientID])`, `=Now()`, `Page X of Y`) and export to **PDF / Print**.

## 3. Apparatus & Materials
- **Hardware:** Computer + Laser/Inkjet Printer (optional).
- **Software:** Microsoft Access with existing **`PharmacyDB.accdb`** containing **`tbl_Patients`**.

## 4. Theory / Principle & Chemical Reactions
An **MS Access Report** is a **read-only**, presentation-ready output generated dynamically from a Table or Query.
- **5 Standard Report Sections:**
  1. **Report Header:** Prints **once** at the very top of Page 1 (institution title, report name, logo).
  2. **Page Header:** Repeats at the top of **every page** (column headings).
  3. **Detail:** Repeats once for **every patient record**.
  4. **Page Footer:** Repeats at the bottom of **every page** (date `=Now()`, `="Page " & [Page] & " of " & [Pages]`).
  5. **Report Footer:** Prints **once** at the very end of the final page (summary count `=Count([PatientID])`).

## 5. Labeled Diagram
<div class="bc-diagram-card"><svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MS Access Report Sections Layout">
<rect x="0" y="0" width="820" height="460" rx="16" fill="#f7fbf9" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="410" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP210P Exp-07: MS Access Report Structure (rpt_Patients)</text>
<rect x="85" y="58" width="650" height="372" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
<rect x="105" y="76" width="610" height="58" rx="8" fill="#0f766e"/>
<text x="125" y="102" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#ccfbf1">REPORT HEADER (Once — Page 1)</text>
<text x="410" y="122" text-anchor="middle" font-family="system-ui,sans-serif" font-size="15" font-weight="700" fill="#ffffff">Hospital Pharmacy — Patient Summary Report</text>
<rect x="105" y="144" width="610" height="36" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
<text x="125" y="166" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0369a1">PAGE HEADER (Every page): &nbsp; ID &nbsp;|&nbsp; Patient Name &nbsp;|&nbsp; Age &nbsp;|&nbsp; Diagnosis &nbsp;|&nbsp; Prescribed Drug</text>
<rect x="105" y="190" width="610" height="114" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
<text x="125" y="212" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#475569">DETAIL SECTION (Repeats for every record — grouped by Diagnosis)</text>
<line x1="105" y1="224" x2="715" y2="224" stroke="#e2e8f0" stroke-width="1"/>
<text x="125" y="246" font-family="monospace" font-size="11" fill="#0f172a">1 &nbsp; | Aarav Verma &nbsp;&nbsp; | 45 | Type 2 Diabetes &nbsp; | Metformin 500 mg</text>
<line x1="105" y1="258" x2="715" y2="258" stroke="#e2e8f0" stroke-width="1"/>
<text x="125" y="280" font-family="monospace" font-size="11" fill="#0f172a">2 &nbsp; | Meera Nair &nbsp;&nbsp;&nbsp; | 52 | Hypertension &nbsp;&nbsp;&nbsp;&nbsp; | Amlodipine 5 mg</text>
<rect x="105" y="314" width="610" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
<text x="125" y="340" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#92400e">REPORT FOOTER (Once — End): &nbsp; Total Patients: =Count([PatientID]) &rarr; 5 Records</text>
<rect x="105" y="368" width="610" height="42" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
<text x="125" y="393" font-family="system-ui,sans-serif" font-size="11" fill="#334155">PAGE FOOTER (Every page): &nbsp; Generated: =Now()</text>
<text x="695" y="393" text-anchor="end" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#334155">Page 1 of 1</text>
</svg></div>

## 6. Step-by-Step Procedure
1. **Launch Report Wizard:** Open `PharmacyDB.accdb`, select **`tbl_Patients`**, then click **Create → Report Wizard**.
2. **Choose Fields:** Move `PatientID`, `PatientName`, `Age`, `Gender`, `Diagnosis`, `PrescribedDrug`, and `VisitDate` to *Selected Fields*. Click **Next**.
3. **Add Grouping &amp; Sorting:** Group records by **`Diagnosis`** (optional) and sort ascending by **`PatientName`**. Click **Next**.
4. **Select Layout &amp; Orientation:** Choose **Tabular** layout and **Landscape** orientation (prevents clipped columns!). Title the report **`rpt_Patients`** and click **Finish**.
5. **Add Summary Total (Design View):** Switch to **Design View**, expand **Report Footer**, insert a **Text Box**, and type **`=Count([PatientID])`** with label *"Total Patients:"*.
6. **Print Preview &amp; Print / PDF:** Switch to **Print Preview** to inspect margins (`Page Setup → Narrow`), verify zero clipped headers/rows, then click **Print** or **PDF or XPS** to export **`Patient_Report.pdf`**.

## 7. Observations & Evaluation
| Report Check | Verification Criteria | Status |
|---|---|---|
| Page Orientation | Landscape — all columns fit on 1 page width | Passed |
| Grouping &amp; Sorting | Grouped by `Diagnosis`, sorted A–Z by Name | Passed |
| Dynamic Summary | `=Count([PatientID])` accurately matches rows | Passed |
| Print Preview | Crisp headers, zero `#Error` or `###` clipping | Passed |

## 8. Key Rule / Reference / Calculation
- **Prevent `###` Errors:** Whenever a date or number displays as `###` in Print Preview, widen that text box slightly in **Layout View**.
- **Landscape for Wide Tables:** Reports with 6+ columns almost always fit cleaner in **Landscape** orientation.

## 9. Result / Report
A formatted, grouped, and print-ready patient database report (**`rpt_Patients`**) with automatic record count and page numbering was successfully generated, previewed, and printed/exported as PDF in **MS Access**.

## 10. Precautions & Sources of Error
- **Form vs. Report Confusion:** Reports are strictly read-only for output/printing — do not try to add or edit patient records inside a report.
- **Unintentional Blank Pages:** Ensure total report width + Left/Right margins never exceed the paper width (297 mm for A4 Landscape).

## 11. Clinical & Pharmaceutical Relevance
Automated **hospital pharmacy reports** generate daily ward dispensing logs, **controlled-substance (Schedule X/NDPS) audits**, monthly ADR summaries, and patient discharge medication lists.

## 12. High-Yield Viva Questions & Answers
<details><summary><strong>1. What is the key difference between a Form and a Report in MS Access?</strong></summary><p>A <em>Form</em> is interactive (used to add, edit, and delete records); a <em>Report</em> is read-only and optimised for formatted viewing, summarising, and printing.</p></details>
<details><summary><strong>2. Which report section prints only ONCE at the very end of the report?</strong></summary><p>The <em>Report Footer</em> (ideal for grand totals and patient counts).</p></details>
<details><summary><strong>3. Which expression counts the total number of patient records in a report?</strong></summary><p><code>=Count([PatientID])</code></p></details>
<details><summary><strong>4. Why is Landscape orientation commonly chosen for multi-column reports?</strong></summary><p>It gives wider horizontal space so all table columns fit cleanly on a single page width without wrapping or splitting across extra pages.</p></details>
<details><summary><strong>5. What causes "###" to appear inside a report text box?</strong></summary><p>The control is too narrow to display the formatted number or date value.</p></details>
<details><summary><strong>6. What is the difference between Page Header and Report Header?</strong></summary><p><em>Report Header</em> appears once on Page 1; <em>Page Header</em> repeats at the top of every printed page.</p></details>
<details><summary><strong>7. How do you print a dynamic page number like "Page 1 of 3"?</strong></summary><p>Place a text box in the Page Footer with control source <code>="Page " &amp; [Page] &amp; " of " &amp; [Pages]</code>.</p></details>
<details><summary><strong>8. What happens if a report's width plus margins exceeds the paper width?</strong></summary><p>Access overflows the extra strip onto an alternating blank or nearly empty page during printing.</p></details>
