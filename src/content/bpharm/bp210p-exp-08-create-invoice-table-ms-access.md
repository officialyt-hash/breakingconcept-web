---
title: "Creating an Invoice Table Using MS Access (Calculated Pharmacy Billing)"
description: "Complete BP210P PCI practical manual to create a Pharmacy Invoice Table in MS Access using Currency, Number, Quantity, GST, and Calculated Total fields."
semester: 2
type: "Practical"
practicalType: "Database (MS Access)"
subjectCode: "BP210P"
subjectName: "Computer Applications in Pharmacy"
subject: "Computer Applications in Pharmacy"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp210p-exp-08-create-invoice-table-ms-access-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** A **Pharmacy Invoice Table (`tbl_Invoice`)** in MS Access tracks medicine sales accurately by combining `AutoNumber` (`InvoiceID`), `Currency` (`UnitPrice`), `Number` (`Quantity`, `TaxPercent`), and **`Calculated`** fields (`LineTotal = [UnitPrice]*[Quantity]`) to eliminate manual arithmetic errors.

## 1. Aim
To create a structured **Invoice / Billing Table** in **Microsoft Access** (`tbl_Invoice`) with automated calculations for subtotals, discounts, GST, and net payable amount as per PCI B.Pharm `BP210P` syllabus.

## 2. Objectives
- Design a billing table with accurate **`Currency`**, **`Number`**, **`Date/Time`**, and **`Calculated`** data types.
- Enforce validation rules (`Quantity > 0`, `UnitPrice >= 0`).
- Enter realistic pharmacy invoice line items and verify automatic **Line Total / Grand Total** calculation.

## 3. Apparatus & Materials
- **Hardware:** Computer running Windows.
- **Software:** Microsoft Access (2016/2019/365) with **`PharmacyDB.accdb`**.

## 4. Theory / Principle & Chemical Reactions
Pharmacy billing requires exact monetary precision (avoiding floating-point rounding drift).
- **`Currency` Data Type:** Stores fixed-point values accurate to 4 decimal places with local symbol formatting (`₹` / `$`).
- **`Calculated` Field:** Automatically computes derived values inside the table row without storing redundant manual entries:
  - `Subtotal` = **`[UnitPrice] * [Quantity]`**
  - `GSTAmount` = **`([UnitPrice] * [Quantity]) * ([GSTPercent] / 100)`**
  - `NetAmount` = **`([UnitPrice] * [Quantity]) * (1 + [GSTPercent] / 100)`**

## 5. Labeled Diagram
<div class="bc-diagram-card"><svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MS Access Pharmacy Invoice Table Schema">
<rect x="0" y="0" width="820" height="460" rx="16" fill="#f7fbf9" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="410" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP210P Exp-08: Pharmacy Invoice Table (tbl_Invoice) &amp; Calculated Totals</text>
<rect x="34" y="60" width="752" height="220" rx="12" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
<rect x="34" y="60" width="752" height="40" rx="12" fill="#0f766e"/>
<text x="410" y="85" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" fill="#ffffff">tbl_Invoice — Datasheet Preview (Auto-Calculated Pharmacy Bill)</text>
<rect x="52" y="114" width="716" height="32" rx="4" fill="#e2e8f0"/>
<text x="64" y="134" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">InvID | Drug Name | Batch | Qty | UnitPrice | GST% | NetAmount (Calc)</text>
<line x1="52" y1="178" x2="768" y2="178" stroke="#e2e8f0" stroke-width="1"/>
<text x="64" y="166" font-family="monospace" font-size="10.5" fill="#1e293b">1001 &nbsp;| Paracetamol 500mg | B-204 | 10 | ₹25.00 | 12% | ₹280.00</text>
<line x1="52" y1="210" x2="768" y2="210" stroke="#e2e8f0" stroke-width="1"/>
<text x="64" y="198" font-family="monospace" font-size="10.5" fill="#1e293b">1002 &nbsp;| Amoxicillin 500mg | A-118 | &nbsp;5 | ₹80.00 | 12% | ₹448.00</text>
<line x1="52" y1="242" x2="768" y2="242" stroke="#e2e8f0" stroke-width="1"/>
<text x="64" y="230" font-family="monospace" font-size="10.5" fill="#1e293b">1003 &nbsp;| Pantoprazole 40mg | P-310 | &nbsp;4 | ₹60.00 | 12% | ₹268.80</text>
<text x="752" y="264" text-anchor="end" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#047857">Column Sum Total = ₹996.80</text>
<rect x="34" y="302" width="752" height="126" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
<text x="410" y="330" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" fill="#065f46">Formula Engine Inside MS Access Calculated Fields</text>
<rect x="64" y="348" width="210" height="58" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.2"/>
<text x="169" y="372" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#047857">Subtotal</text>
<text x="169" y="392" text-anchor="middle" font-family="monospace" font-size="10" fill="#334155">[UnitPrice] * [Qty]</text>
<rect x="305" y="348" width="210" height="58" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.2"/>
<text x="410" y="372" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#047857">GST Tax</text>
<text x="410" y="392" text-anchor="middle" font-family="monospace" font-size="10" fill="#334155">[Subtotal]*([GST]/100)</text>
<rect x="546" y="348" width="210" height="58" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.2"/>
<text x="651" y="372" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#047857">Net Payable</text>
<text x="651" y="392" text-anchor="middle" font-family="monospace" font-size="10" fill="#334155">[Subtotal] + [GST]</text>
</svg></div>

## 6. Step-by-Step Procedure
1. **Create New Table:** Open `PharmacyDB.accdb` → **Create → Table Design**. Save as **`tbl_Invoice`**.
2. **Add Invoice Fields &amp; Data Types:**
   - `InvoiceID` — **AutoNumber** (Primary Key)
   - `InvoiceDate` — **Date/Time** (Default: `Date()`)
   - `PatientName` — **Short Text (60)**
   - `DrugName` — **Short Text (80)**
   - `BatchNo` — **Short Text (20)**
   - `ExpiryDate` — **Date/Time**
   - `Quantity` — **Number (Integer)**, Validation Rule: **`>0`**
   - `UnitPrice` — **Currency**, Validation Rule: **`>=0`**
   - `GSTPercent` — **Number (Single)**, Default Value: **`12`**
   - `Subtotal` — **Calculated**: `[UnitPrice]*[Quantity]` (Result Type: Currency)
   - `NetAmount` — **Calculated**: `([UnitPrice]*[Quantity])*(1+[GSTPercent]/100)` (Result Type: Currency)
3. **Save &amp; Switch to Datasheet View:** Press `Ctrl + S`, enter 5 sample pharmacy sales records, and verify that `Subtotal` and `NetAmount` calculate **automatically**.
4. **Enable Totals Row:** On the **Home** ribbon in Datasheet View, click **Totals (`Σ`)** and choose **Sum** under `NetAmount`.

## 7. Observations & Evaluation
| Field | Data Type | Validation / Expression | Purpose |
|---|---|---|---|
| `InvoiceID` | AutoNumber (PK) | Unique sequential | Bill identifier |
| `Quantity` | Number (Integer) | `>0` | Prevents zero/negative units |
| `UnitPrice` | Currency | `>=0` | Exact fixed-point pricing |
| `Subtotal` | Calculated | `[UnitPrice]*[Quantity]` | Pre-tax line total |
| `NetAmount` | Calculated | `[UnitPrice]*[Quantity]*(1+[GSTPercent]/100)` | Final payable with GST |

## 8. Key Rule / Reference / Calculation
- **Never store calculated fields manually in a plain Number column** when using Access 2010+ — use the **`Calculated`** data type (or a Query) so totals stay accurate whenever prices or quantities are edited!
- **Currency Format:** Always verify Windows Regional Settings or set explicit `Format` (`₹#,##0.00`) inside Property Sheet.

## 9. Result / Report
A functional **Pharmacy Invoice Table (`tbl_Invoice`)** with validated numeric/currency fields, automated GST/net payable calculations, and a Totals summary row was successfully built and tested in **MS Access**.

## 10. Precautions & Sources of Error
- **Missing square brackets in expressions:** Always wrap field names in **`[Square Brackets]`** inside Calculated formulas (e.g., `[UnitPrice]*[Quantity]`).
- **Batch &amp; Expiry tracking:** Real pharmacy bills legally require **Batch No.** and **Expiry Date** for traceability during drug recalls.

## 11. Clinical & Pharmaceutical Relevance
Under the **Drugs and Cosmetics Rules, India**, retail pharmacies must retain itemised sales invoices displaying **batch number, expiry date, manufacturer, GST breakdown, and prescribing doctor** for prescription accountability and drug recall tracing.

## 12. High-Yield Viva Questions & Answers
<details><summary><strong>1. Why should UnitPrice use the Currency data type instead of Number (Single)?</strong></summary><p><code>Currency</code> uses fixed-point arithmetic (accurate to 4 decimal places), avoiding floating-point rounding errors common in financial totals.</p></details>
<details><summary><strong>2. What syntax wraps field names inside MS Access Calculated expressions?</strong></summary><p>Square brackets, e.g. <code>[UnitPrice]*[Quantity]</code>.</p></details>
<details><summary><strong>3. What validation rule prevents negative billing quantities?</strong></summary><p><code>&gt;0</code> on the <code>Quantity</code> field.</p></details>
<details><summary><strong>4. How do you display a Grand Total at the bottom of a table in Datasheet View?</strong></summary><p>Click the <em>Totals (Σ)</em> button on the Home tab, then select <em>Sum</em> in the bottom dropdown under the currency column.</p></details>
<details><summary><strong>5. Why must pharmacy invoices record Batch No. and Expiry Date?</strong></summary><p>For statutory traceability under Drugs and Cosmetics Rules, preventing expired dispensing and enabling targeted batch recalls.</p></details>
<details><summary><strong>6. What happens to NetAmount if you change Quantity from 5 to 10 in Datasheet View?</strong></summary><p>The <code>Calculated</code> field recalculates and updates automatically in real time.</p></details>
<details><summary><strong>7. Can you include a PatientID foreign key to link tbl_Invoice to tbl_Patients?</strong></summary><p>Yes — adding a <code>PatientID</code> (Number) field creates a <em>one-to-many relationship</em> between one patient and multiple pharmacy invoices.</p></details>
<details><summary><strong>8. What is the difference between a Calculated field in a Table and in a Query?</strong></summary><p>Table calculated fields store the formula directly inside the schema (Access 2010+), while Query calculated fields work in all versions and support cross-table calculations.</p></details>
