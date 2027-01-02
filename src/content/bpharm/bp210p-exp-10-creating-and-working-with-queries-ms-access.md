---
title: "Creating and Working with Queries in MS Access (Select, Criteria, Parameter & Action Queries)"
description: "Complete BP210P PCI practical manual to build Select, Compound Criteria, Parameter, and Calculated Queries in MS Access Query Design View."
semester: 2
type: "Practical"
practicalType: "Database (MS Access)"
subjectCode: "BP210P"
subjectName: "Computer Applications in Pharmacy"
subject: "Computer Applications in Pharmacy"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp210p-exp-10-creating-and-working-with-queries-ms-access-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** **Queries** are the intelligence layer of MS Access. Use **Query Design View** (QBE grid) to ask complex questions — e.g., *"Show all diabetic patients over age 40"*, prompt users dynamically with **Parameter Queries (`[Enter Diagnosis:]`)**, or calculate summary totals without modifying the source table.

## 1. Aim
To create, execute, and save **Select, Compound Criteria, Parameter, and Summary Queries** in **Microsoft Access** using `PharmacyDB.accdb` as per PCI B.Pharm `BP210P` syllabus.

## 2. Objectives
- Build **Select Queries** using **Query Design View** (QBE grid).
- Apply comparison (`>`, `<`, `=`, `Between`), logical (`And`, `Or`), and wildcard (`Like "*..."`) **Criteria**.
- Create an interactive **Parameter Query** prompting for input at runtime.
- Save and view equivalent generated **SQL** statements in SQL View.

## 3. Apparatus & Materials
- **Hardware:** Computer running Windows.
- **Software:** Microsoft Access with **`PharmacyDB.accdb`** containing `tbl_Patients` and `tbl_Drugs`.

## 4. Theory / Principle & Chemical Reactions
A **Query** is a saved question that dynamically pulls matching rows and selected columns from one or more tables — every time you open a query, it runs against the *latest* data.
- **Major Query Types in MS Access:**
  - **Select Query:** Displays matching records without changing source data (most common).
  - **Parameter Query:** Prompts the user with a popup box (`[Enter Class:]`) each time it runs.
  - **Action Queries** (*Make Table, Append, Update, Delete*): Modify or move records in bulk.
  - **Crosstab Query:** Summarises data in a compact spreadsheet matrix.
- **`AND` vs. `OR` in Query Design Grid:** Placing two criteria on the **SAME row = `AND`**; placing criteria on **SEPARATE rows (`Criteria` vs. `or:`) = `OR`**.

## 5. Labeled Diagram
<div class="bc-diagram-card"><svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MS Access Query Design Grid and SQL View">
<rect x="0" y="0" width="820" height="460" rx="16" fill="#f7fbf9" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="410" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP210P Exp-10: Query Design View (QBE Grid) &harr; Equivalent SQL</text>
<rect x="34" y="60" width="752" height="210" rx="12" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
<rect x="34" y="60" width="752" height="36" rx="12" fill="#0f766e"/>
<text x="410" y="83" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#ffffff">Query Design Grid (qry_SeniorDiabetics)</text>
<rect x="52" y="108" width="716" height="142" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
<line x1="158" y1="108" x2="158" y2="250" stroke="#94a3b8" stroke-width="1"/>
<line x1="312" y1="108" x2="312" y2="250" stroke="#94a3b8" stroke-width="1"/>
<line x1="466" y1="108" x2="466" y2="250" stroke="#94a3b8" stroke-width="1"/>
<line x1="620" y1="108" x2="620" y2="250" stroke="#94a3b8" stroke-width="1"/>
<line x1="52" y1="136" x2="768" y2="136" stroke="#cbd5e1" stroke-width="1"/>
<line x1="52" y1="164" x2="768" y2="164" stroke="#cbd5e1" stroke-width="1"/>
<line x1="52" y1="192" x2="768" y2="192" stroke="#cbd5e1" stroke-width="1"/>
<line x1="52" y1="220" x2="768" y2="220" stroke="#cbd5e1" stroke-width="1"/>
<text x="64" y="126" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#334155">Field:</text>
<text x="170" y="126" font-family="monospace" font-size="10.5" fill="#0f172a">PatientName</text>
<text x="324" y="126" font-family="monospace" font-size="10.5" fill="#0f172a">Age</text>
<text x="478" y="126" font-family="monospace" font-size="10.5" fill="#0f172a">Diagnosis</text>
<text x="632" y="126" font-family="monospace" font-size="10.5" fill="#0f172a">PrescribedDrug</text>
<text x="64" y="154" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#334155">Table:</text>
<text x="170" y="154" font-family="monospace" font-size="10" fill="#475569">tbl_Patients</text>
<text x="324" y="154" font-family="monospace" font-size="10" fill="#475569">tbl_Patients</text>
<text x="478" y="154" font-family="monospace" font-size="10" fill="#475569">tbl_Patients</text>
<text x="632" y="154" font-family="monospace" font-size="10" fill="#475569">tbl_Patients</text>
<text x="64" y="182" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#334155">Sort:</text>
<text x="170" y="182" font-family="monospace" font-size="10" fill="#0369a1">Ascending</text>
<text x="64" y="210" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#b45309">Criteria (AND):</text>
<text x="324" y="210" font-family="monospace" font-size="10.5" font-weight="700" fill="#b45309">&gt;=40</text>
<text x="478" y="210" font-family="monospace" font-size="10.5" font-weight="700" fill="#b45309">Like "*Diabetes*"</text>
<text x="64" y="238" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#6d28d9">or: (OR):</text>
<text x="478" y="238" font-family="monospace" font-size="10" fill="#6d28d9">"Hypertension"</text>
<rect x="34" y="294" width="752" height="132" rx="12" fill="#0f172a" stroke="#334155" stroke-width="1.6"/>
<text x="56" y="322" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#38bdf8">Auto-Generated SQL View (Behind the Scenes):</text>
<text x="56" y="352" font-family="monospace" font-size="12" fill="#34d399">SELECT</text>
<text x="114" y="352" font-family="monospace" font-size="12" fill="#e2e8f0">PatientName, Age, Diagnosis, PrescribedDrug</text>
<text x="56" y="376" font-family="monospace" font-size="12" fill="#34d399">FROM</text>
<text x="98" y="376" font-family="monospace" font-size="12" fill="#e2e8f0">tbl_Patients</text>
<text x="56" y="400" font-family="monospace" font-size="12" fill="#34d399">WHERE</text>
<text x="106" y="400" font-family="monospace" font-size="12" fill="#fde68a">((Age&gt;=40) AND (Diagnosis Like "*Diabetes*")) ORDER BY PatientName;</text>
</svg></div>

## 6. Step-by-Step Procedure
1. **Open Query Design:** In `PharmacyDB.accdb`, click **Create → Query Design**. Add **`tbl_Patients`** and close the Add Tables popup.
2. **Add Fields to QBE Grid:** Double-click `PatientName`, `Age`, `Gender`, `Diagnosis`, and `PrescribedDrug`.
3. **Create a Select Query (`qry_AdultDiabetes`):**
   - Under `Age` → **Criteria:** `>=40`
   - Under `Diagnosis` → **Criteria (same row = AND):** `Like "*Diabetes*"`
   - Under `PatientName` → **Sort:** `Ascending`
4. **Run &amp; Save:** Click the red **`! Run`** button to inspect filtered results. Save as **`qry_AdultDiabetes`**.
5. **Create a Parameter Query (`qry_ByDiagnosis`):** Replace `"*Diabetes*"` with **`[Enter Diagnosis Keyword:]`**. Click **Run**, type `Hypertension` when prompted, and verify instant matching results!
6. **Inspect SQL View:** Click **View → SQL View** to read the underlying `SELECT ... FROM ... WHERE ... ORDER BY` code.

## 7. Observations & Evaluation
| Query Name | Criteria Syntax | Records Returned |
|---|---|---|
| `qry_AdultDiabetes` | `Age >=40` AND `Like "*Diabetes*"` | Only older diabetic patients |
| `qry_ByDiagnosis` | `[Enter Diagnosis Keyword:]` | Prompt-driven dynamic subset |
| `qry_ScheduleH` (on `tbl_Drugs`) | `Schedule = "H"` | Prescription-only drugs |

## 8. Key Rule / Reference / Calculation
- **Same Row = `AND`, Next Row (`or:`) = `OR`** in the Query Design Grid.
- **Always preview a Select Query** before converting it to a **Delete** or **Update** Action Query — Action Queries cannot be undone with `Ctrl + Z`!

## 9. Result / Report
Multiple functional queries (**Select, Compound Criteria, Wildcard `Like`, and interactive Parameter Query**) were successfully created, executed, inspected in SQL View, and saved in **MS Access**.

## 10. Precautions & Sources of Error
- **Text criteria quotes:** Access automatically wraps exact strings in double quotes (`"H"`) — never confuse single quotes with square brackets (`[Parameter]`).
- **Missing asterisk in `Like`:** Typing `Like "Diabetes"` matches *only* the exact word; use `Like "*Diabetes*"` to catch `"Type 2 Diabetes"`.

## 11. Clinical & Pharmaceutical Relevance
Database queries power **hospital drug-utilization reviews (DUR)**, **low-stock reorder alerts (`StockQty < 50`)**, **near-expiry batch tracking (`ExpiryDate <= Date()+90`)**, and **pharmacovigilance cohort filtering**.

## 12. High-Yield Viva Questions & Answers
<details><summary><strong>1. What is the difference between a Filter and a Query?</strong></summary><p>A Filter is temporary and operates on one open table; a Query is a saved, reusable database object that can join multiple tables, perform calculations, and feed Forms/Reports.</p></details>
<details><summary><strong>2. In Query Design View, how do you apply AND vs. OR logic?</strong></summary><p>Put criteria on the <em>same Criteria row</em> for <code>AND</code>; put them on <em>different rows</em> (Criteria and <code>or:</code>) for <code>OR</code>.</p></details>
<details><summary><strong>3. How do you create an interactive Parameter Query?</strong></summary><p>Type a prompt message inside square brackets in the Criteria row, e.g. <code>[Enter Diagnosis:]</code>.</p></details>
<details><summary><strong>4. Which SQL keyword filters rows based on conditions?</strong></summary><p><code>WHERE</code> (e.g., <code>WHERE Age &gt;= 40</code>).</p></details>
<details><summary><strong>5. Why is the Like "*Diabetes*" syntax used instead of = "Diabetes"?</strong></summary><p>Wildcards match partial substrings inside longer text entries like <em>"Type 2 Diabetes Mellitus"</em>.</p></details>
<details><summary><strong>6. Name two Action Queries in MS Access.</strong></summary><p>Update Query, Delete Query, Append Query, and Make-Table Query.</p></details>
<details><summary><strong>7. Does a Select Query alter or delete records in the source table?</strong></summary><p>No — a Select Query only retrieves and displays a read-only/live view of matching records.</p></details>
<details><summary><strong>8. What does the ! Run button do in Query Design View?</strong></summary><p>Executes the query and displays the resulting datasheet output.</p></details>
