---
title: "Creating Mailing Labels Using Label Wizard and Generating Labels in MS Word (Mail Merge)"
description: "Complete BP210P PCI practical manual for creating batch pharmacy mailing and prescription labels using MS Word Mail Merge and Label Wizard."
semester: 2
type: "Practical"
practicalType: "Word Processing"
subjectCode: "BP210P"
subjectName: "Computer Applications in Pharmacy"
subject: "Computer Applications in Pharmacy"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp210p-exp-04-creating-mailing-labels-wizard-ms-word-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** **Mail Merge → Labels** in MS Word combines a **Main Label Template** (Avery/custom grid) with a **Recipient Data Source** (Excel/Access table) using merge fields (`<<Name>>`, `<<Address>>`, `<<City>>`) and `<<Next Record>>` to generate hundreds of error-free mailing or prescription labels in seconds.

## 1. Aim
To create, format, and generate **batch mailing labels** using the **Label Wizard / Mail Merge** feature in Microsoft Word linked to a structured recipient data list as per PCI B.Pharm `BP210P` syllabus.

## 2. Objectives
- Create a clean **recipient data source** in MS Excel or MS Word Table.
- Select standard **label sheet dimensions** (e.g., Avery 5160 — 30 labels/sheet) using MS Word Label Options.
- Insert **merge fields** (`«First_Name»`, `«Address»`, `«Pin_Code»`) and propagate via **Update Labels**.
- **Preview, verify, and merge** to a printable document or PDF without truncation errors.

## 3. Apparatus & Materials
- **Hardware:** Computer + Laser/Inkjet Printer + A4/Letter adhesive label sheets (optional).
- **Software:** Microsoft Word (2016/2019/365) & Microsoft Excel (for recipient data source).

## 4. Theory / Principle & Chemical Reactions
**Mail Merge** automates personalised bulk documents (letters, envelopes, **mailing labels**, prescription stickers, clinic dispatch tags) by merging two linked files:
1. **Main Document (Label Layout):** Holds the fixed layout, fonts, logo, and placeholder **merge fields** (`«FieldName»`).
2. **Data Source (Excel / Access / CSV):** Stores one row per recipient/patient/pharmacy with clear column headers (`Name`, `Pharmacy`, `Street`, `City`, `State`, `Pincode`).
3. **`«Next Record»` Rule:** Placed automatically at the start of cells 2 through *N* so Word advances to the next database row for every sticker on the page instead of repeating row 1!

## 5. Labeled Diagram
<div class="bc-diagram-card"><svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MS Word Mail Merge Mailing Label Workflow">
<rect x="0" y="0" width="820" height="460" rx="16" fill="#f7fbf9" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="410" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP210P Exp-04: MS Word Label Wizard &amp; Mail Merge Pipeline</text>
<rect x="30" y="70" width="210" height="145" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
<text x="135" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" fill="#047857">1. Data Source (.xlsx)</text>
<rect x="46" y="108" width="178" height="90" rx="4" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.2"/>
<line x1="46" y1="130" x2="224" y2="130" stroke="#059669" stroke-width="1"/>
<line x1="46" y1="154" x2="224" y2="154" stroke="#cbd5e1" stroke-width="1"/>
<line x1="46" y1="176" x2="224" y2="176" stroke="#cbd5e1" stroke-width="1"/>
<text x="135" y="123" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#065f46">Name | City | Pin</text>
<text x="135" y="146" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#334155">Dr. A. Sharma | Varanasi | 221001</text>
<text x="135" y="168" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#334155">Apex Pharma | Lucknow | 226001</text>
<text x="135" y="190" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#334155">City Meds | Kanpur | 208001</text>
<line x1="242" y1="142" x2="278" y2="142" stroke="#475569" stroke-width="2" marker-end="url(#arr)"/>
<rect x="282" y="70" width="230" height="145" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
<text x="397" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" fill="#0369a1">2. Main Label Grid</text>
<rect x="300" y="110" width="90" height="44" rx="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
<text x="345" y="128" text-anchor="middle" font-family="monospace" font-size="8.5" fill="#0369a1">&laquo;Name&raquo;</text>
<text x="345" y="142" text-anchor="middle" font-family="monospace" font-size="8.5" fill="#0369a1">&laquo;City&raquo; &laquo;Pin&raquo;</text>
<rect x="404" y="110" width="90" height="44" rx="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
<text x="449" y="126" text-anchor="middle" font-family="monospace" font-size="7.5" fill="#be185d">&laquo;Next Record&raquo;</text>
<text x="449" y="141" text-anchor="middle" font-family="monospace" font-size="8.5" fill="#0369a1">&laquo;Name&raquo;</text>
<rect x="300" y="162" width="194" height="36" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
<text x="397" y="184" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#92400e">Click "Update Labels" to sync all!</text>
<line x1="514" y1="142" x2="550" y2="142" stroke="#475569" stroke-width="2" marker-end="url(#arr)"/>
<rect x="554" y="70" width="236" height="145" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/>
<text x="672" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" fill="#6d28d9">3. Merged Output</text>
<rect x="572" y="110" width="96" height="42" rx="4" fill="#ffffff" stroke="#7c3aed" stroke-width="1.2"/>
<text x="620" y="127" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8.5" font-weight="700" fill="#1e293b">Dr. A. Sharma</text>
<text x="620" y="141" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#475569">Varanasi 221001</text>
<rect x="676" y="110" width="96" height="42" rx="4" fill="#ffffff" stroke="#7c3aed" stroke-width="1.2"/>
<text x="724" y="127" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8.5" font-weight="700" fill="#1e293b">Apex Pharma</text>
<text x="724" y="141" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#475569">Lucknow 226001</text>
<rect x="572" y="160" width="200" height="40" rx="4" fill="#ffffff" stroke="#7c3aed" stroke-width="1.2"/>
<text x="672" y="184" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#5b21b6">Finish &amp; Merge &rarr; Print / PDF</text>
<rect x="30" y="250" width="760" height="175" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
<text x="410" y="280" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#0f172a">Step-by-Step MS Word Ribbon Navigation Path</text>
<rect x="56" y="302" width="126" height="54" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
<text x="119" y="325" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0f172a">Mailings Tab</text>
<text x="119" y="343" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">Start Mail Merge</text>
<line x1="184" y1="329" x2="204" y2="329" stroke="#475569" stroke-width="1.8" marker-end="url(#arr)"/>
<rect x="208" y="302" width="126" height="54" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
<text x="271" y="325" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0f172a">Labels...</text>
<text x="271" y="343" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">Avery 5160 / Custom</text>
<line x1="336" y1="329" x2="356" y2="329" stroke="#475569" stroke-width="1.8" marker-end="url(#arr)"/>
<rect x="360" y="302" width="126" height="54" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
<text x="423" y="325" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0f172a">Select Recipients</text>
<text x="423" y="343" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">Use Existing List</text>
<line x1="488" y1="329" x2="508" y2="329" stroke="#475569" stroke-width="1.8" marker-end="url(#arr)"/>
<rect x="512" y="302" width="126" height="54" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
<text x="575" y="325" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0f172a">Insert Fields</text>
<text x="575" y="343" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">+ Update Labels</text>
<line x1="640" y1="329" x2="660" y2="329" stroke="#475569" stroke-width="1.8" marker-end="url(#arr)"/>
<rect x="664" y="302" width="104" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
<text x="716" y="325" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#15803d">Preview &amp;</text>
<text x="716" y="343" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#166534">Finish Merge</text>
<text x="410" y="395" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#b45309">Always run a plain-paper test print first to verify margin alignment before using sticker sheets!</text>
<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/></marker></defs>
</svg></div>

## 6. Step-by-Step Procedure
1. **Prepare Data Source:** Create an Excel sheet (`recipients.xlsx`) with headers in Row 1: `Name`, `Organization`, `Street`, `City`, `State`, `Pincode`, `Phone`. Enter 10–15 sample pharmacy/patient records and save/close Excel.
2. **Start Label Wizard:** Open **MS Word → Mailings → Start Mail Merge → Labels...** (or *Step-by-Step Mail Merge Wizard*).
3. **Select Label Format:** Choose Vendor (e.g., **Avery US Letter → 5160 Easy Peel Address Labels**, 3 columns × 10 rows) or click **New Label...** to enter custom mm/inch dimensions. Click **OK**.
4. **Link Data Source:** Click **Mailings → Select Recipients → Use an Existing List...** and browse to `recipients.xlsx` (select `Sheet1$` with *First row of data contains column headers* checked).
5. **Insert Merge Fields:** Click inside the **first (top-left) label cell**. Click **Insert Merge Field** to add `«Name»`, `«Organization»`, `«Street»`, `«City»`, `«State» - «Pincode»`. Format font cleanly (Arial 9–10 pt).
6. **Propagate All Cells:** Click **Mailings → Update Labels** so every cell copies your layout *while keeping `«Next Record»` intact*.
7. **Preview &amp; Generate:** Click **Preview Results** to spot-check alignment, then **Finish &amp; Merge → Edit Individual Documents... → All** to create the final printable label sheet!

## 7. Observations & Evaluation
| Step | Action | Expected Result |
|---|---|---|
| Label Options | Avery 5160 (3×10 grid) | 30 blank uniform table cells on page |
| Link Recipients | Connect `recipients.xlsx` | `«Next Record»` appears in cells 2–30 |
| Update Labels | Propagate first cell design | Identical formatting across all 30 labels |
| Preview Results | Toggle preview ON | Real names/addresses replace placeholders |
| Final Merge | Finish &amp; Merge → All | New multi-record printable `.docx` created |

## 8. Key Rule / Reference / Calculation
- **Never delete `«Next Record»`:** If missing in a cell, Word prints the **same person's name twice** in a row instead of advancing to the next record!
- **Close Excel Before Merging:** Leaving `recipients.xlsx` open in Excel often causes a read-lock error in MS Word.

## 9. Result / Report
A batch of personalised **mailing labels** linked to an external recipient spreadsheet (`recipients.xlsx`) was successfully designed, previewed, and generated using **MS Word Mail Merge / Label Wizard**.

## 10. Precautions & Sources of Error
- **Paper scaling mismatch:** Set printer scaling strictly to **100% / Actual Size** (never *Fit to Page*), or bottom-row labels will drift off the sticker borders.
- **Long addresses overflowing:** Reduce font size to 8.5–9 pt or keep Street lines concise so text does not clip silently.

## 11. Clinical & Pharmaceutical Relevance
Automated label generation powers **hospital pharmacy dispensing stickers**, **patient-specific IV bag labels**, **clinical trial kit distribution**, and **regulatory bulk recall notices** to registered medical stores.

## 12. High-Yield Viva Questions & Answers
<details><summary><strong>1. What are the two essential files required for Mail Merge?</strong></summary><p>The <em>Main Document</em> (label template with layout and merge fields) and the <em>Data Source</em> (Excel, Access, CSV, or Word table containing recipient records).</p></details>
<details><summary><strong>2. What is the role of the «Next Record» field in mailing labels?</strong></summary><p>It instructs Word to advance to the next row of the data source so each sticker displays a different recipient.</p></details>
<details><summary><strong>3. What does clicking "Update Labels" do?</strong></summary><p>It copies the exact formatting and merge fields from the top-left label cell to every remaining label cell on the sheet.</p></details>
<details><summary><strong>4. Why should you print a test sheet on plain paper first?</strong></summary><p>Holding the plain print behind a blank sticker sheet against light lets you verify exact border alignment without wasting expensive adhesive label stock.</p></details>
<details><summary><strong>5. What printer scale setting must be selected when printing labels?</strong></summary><p><em>100% / Actual Size</em> — never "Fit to Page" or "Shrink Oversized Pages."</p></details>
<details><summary><strong>6. Can MS Access tables be used directly as a Mail Merge data source?</strong></summary><p>Yes — MS Word connects natively to `.accdb` / `.mdb` Access tables and queries via Select Recipients.</p></details>
<details><summary><strong>7. How do you filter specific cities before printing labels?</strong></summary><p>Use <em>Mailings → Edit Recipient List → Filter</em> to select only matching records (e.g., City = "Varanasi").</p></details>
<details><summary><strong>8. What is the difference between Edit Individual Documents and Print Documents in Finish &amp; Merge?</strong></summary><p><em>Edit Individual Documents</em> saves a new merged Word file you can inspect or export to PDF; <em>Print Documents</em> sends output straight to the printer.</p></details>
