---
title: "Exporting Tables, Queries, Forms, and Reports to Web Pages (HTML) in MS Access"
description: "Complete BP210P PCI practical manual to export MS Access Tables, Queries, Forms, and Reports as standalone HTML web pages viewable in any browser."
semester: 2
type: "Practical"
practicalType: "Data Export (HTML)"
subjectCode: "BP210P"
subjectName: "Computer Applications in Pharmacy"
subject: "Computer Applications in Pharmacy"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp210p-exp-11-export-access-objects-to-html-webpages-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** Not everyone has MS Access installed. Use **External Data → Export → More → HTML Document** to publish any **Table, Query, Form, or Report** as a universal **`.html` webpage** that opens natively in Chrome, Edge, Firefox, or any smartphone browser.

## 1. Aim
To export **Tables, Queries, Forms, and Reports** from **Microsoft Access** (`PharmacyDB.accdb`) into **HTML web pages** and verify their rendering in a web browser as per PCI B.Pharm `BP210P` syllabus.

## 2. Objectives
- Export `tbl_Patients`, `qry_AdultDiabetes`, `frm_Patients`, and `rpt_Patients` to **`.html`** format.
- Preserve formatting and column layouts using the HTML Export Wizard options.
- Verify output files by inspecting both the **rendered webpage** and its underlying **HTML source (`Ctrl + U`)**.

## 3. Apparatus & Materials
- **Hardware:** Computer running Windows.
- **Software:** Microsoft Access (`PharmacyDB.accdb`) + Web Browser (Chrome / Edge / Firefox).

## 4. Theory / Principle & Chemical Reactions
**HTML (HyperText Markup Language)** is the universal presentation format of the web. When MS Access exports an object to HTML, it automatically generates structured **`<table>`, `<tr>`, `<th>`, and `<td>`** tags (plus styling metadata) inside a standalone `.html` file.
- **Static Snapshot:** Exported HTML files are **read-only snapshots** of the database at the time of export — editing the `.html` file does *not* update `.accdb`, and new records added later require re-exporting.

## 5. Labeled Diagram
<div class="bc-diagram-card"><svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exporting MS Access Objects to HTML Webpages">
<rect x="0" y="0" width="820" height="460" rx="16" fill="#f7fbf9" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="410" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP210P Exp-11: MS Access &rarr; HTML Web Page Export Pipeline</text>
<rect x="34" y="72" width="190" height="310" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
<text x="129" y="102" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#0369a1">MS Access Objects</text>
<rect x="54" y="122" width="150" height="46" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
<text x="129" y="150" text-anchor="middle" font-family="monospace" font-size="11" fill="#0c4a6e">tbl_Patients</text>
<rect x="54" y="182" width="150" height="46" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
<text x="129" y="210" text-anchor="middle" font-family="monospace" font-size="11" fill="#0c4a6e">qry_AdultDiabetes</text>
<rect x="54" y="242" width="150" height="46" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
<text x="129" y="270" text-anchor="middle" font-family="monospace" font-size="11" fill="#0c4a6e">frm_Patients</text>
<rect x="54" y="302" width="150" height="46" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
<text x="129" y="330" text-anchor="middle" font-family="monospace" font-size="11" fill="#0c4a6e">rpt_Patients</text>
<line x1="228" y1="226" x2="274" y2="226" stroke="#0f766e" stroke-width="2.5" marker-end="url(#arr)"/>
<rect x="278" y="140" width="210" height="172" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
<text x="383" y="172" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#b45309">Export Wizard</text>
<text x="383" y="204" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#92400e">External Data Tab</text>
<text x="383" y="228" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#92400e">&rarr; More &rarr; HTML Document</text>
<text x="383" y="256" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#78350f">&#9745; Preserve formatting</text>
<text x="383" y="278" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#78350f">&#9745; Open destination file</text>
<line x1="492" y1="226" x2="538" y2="226" stroke="#0f766e" stroke-width="2.5" marker-end="url(#arr)"/>
<rect x="542" y="72" width="244" height="310" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
<text x="664" y="102" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#15803d">Browser-Ready HTML Files</text>
<rect x="562" y="122" width="204" height="46" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.2"/>
<text x="664" y="150" text-anchor="middle" font-family="monospace" font-size="11" fill="#166534">tbl_Patients.html</text>
<rect x="562" y="182" width="204" height="46" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.2"/>
<text x="664" y="210" text-anchor="middle" font-family="monospace" font-size="11" fill="#166534">qry_AdultDiabetes.html</text>
<rect x="562" y="242" width="204" height="46" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.2"/>
<text x="664" y="270" text-anchor="middle" font-family="monospace" font-size="11" fill="#166534">frm_Patients.html</text>
<rect x="562" y="302" width="204" height="46" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.2"/>
<text x="664" y="330" text-anchor="middle" font-family="monospace" font-size="11" fill="#166534">rpt_Patients.html</text>
<text x="410" y="422" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0f766e">Zero MS Access license needed to view exported .html pages on any device!</text>
<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/></marker></defs>
</svg></div>

## 6. Step-by-Step Procedure
1. **Select Object:** Open `PharmacyDB.accdb` and single-click **`tbl_Patients`** in the Navigation Pane.
2. **Open Export Menu:** Go to **External Data → Export group → More → HTML Document**.
3. **Choose File Destination:** Click **Browse...**, pick your output folder (e.g., `BP210P_WebExport`), and confirm filename **`tbl_Patients.html`**.
4. **Select Options:** Check **Export data with formatting and layout** and **Open the destination file after the export operation is complete**. Click **OK**.
5. **Confirm Encoding:** Leave **Default encoding** (or **Unicode UTF-8** for symbols like `₹` or `µg`) and click **OK**.
6. **Repeat for Remaining Objects:** Repeat steps 1–5 for **`qry_AdultDiabetes`**, **`frm_Patients`**, and **`rpt_Patients`**.
7. **Inspect in Browser:** Verify all four `.html` files open cleanly in Chrome/Edge; press **`Ctrl + U`** to view the generated HTML `<table>` markup.

## 7. Observations & Evaluation
| Exported Access Object | Output File | Format Preserved? | Browser Verification |
|---|---|---|---|
| Table (`tbl_Patients`) | `tbl_Patients.html` | Yes (grid borders) | Passed |
| Query (`qry_AdultDiabetes`) | `qry_AdultDiabetes.html` | Yes (filtered rows) | Passed |
| Form (`frm_Patients`) | `frm_Patients.html` | Yes (record table view) | Passed |
| Report (`rpt_Patients`) | `rpt_Patients.html` | Yes (grouped layout) | Passed |

## 8. Key Rule / Reference / Calculation
- **UTF-8 Encoding Tip:** Select **Unicode (UTF-8)** when exporting tables containing `₹`, `°C`, `µg`, or `β` symbols to prevent garbled characters (`?` / `Ã¢`) in the browser.
- **Static Output:** Exported HTML files do *not* auto-refresh when Access data changes.

## 9. Result / Report
All four MS Access objects (**Table, Query, Form, and Report**) were successfully exported to standalone **HTML web pages** and verified cleanly inside a modern web browser.

## 10. Precautions & Sources of Error
- **Public sharing warning:** Never publish real patient names or phone numbers to a public website — anonymise or use fictitious sample data before exporting to HTML.
- **Missing Form buttons:** Command buttons inside Access Forms are desktop controls and do **not** remain interactive inside static exported `.html` pages.

## 11. Clinical & Pharmaceutical Relevance
Hospital intranets publish **static HTML formulary tables, drug-availability dashboards, and emergency dosing sheets** so ward nurses and physicians can view them instantly on any tablet without installing desktop database software.

## 12. High-Yield Viva Questions & Answers
<details><summary><strong>1. Where is the HTML export option located in MS Access?</strong></summary><p><em>External Data tab → Export group → More → HTML Document</em>.</p></details>
<details><summary><strong>2. Is an exported HTML page linked live to the Access database?</strong></summary><p>No — it is a static read-only snapshot captured at the time of export.</p></details>
<details><summary><strong>3. Which HTML tags does Access generate to display database records?</strong></summary><p><code>&lt;table&gt;</code>, <code>&lt;tr&gt;</code> (row), <code>&lt;th&gt;</code> (header), and <code>&lt;td&gt;</code> (data cell).</p></details>
<details><summary><strong>4. Do Access Form Command Buttons work inside an exported HTML page?</strong></summary><p>No — static HTML cannot execute Access macros or VBA button logic.</p></details>
<details><summary><strong>5. Why should you select UTF-8 encoding during HTML export?</strong></summary><p>To preserve special scientific and currency characters (<code>µg</code>, <code>°C</code>, <code>₹</code>, <code>α/β</code>) accurately across all browsers.</p></details>
<details><summary><strong>6. What keyboard shortcut lets you inspect raw HTML source code in Chrome or Edge?</strong></summary><p><code>Ctrl + U</code>.</p></details>
<details><summary><strong>7. Why is HTML export useful for sharing reports?</strong></summary><p>Recipients can open the formatted report on any OS, phone, or browser without needing MS Access installed.</p></details>
<details><summary><strong>8. What option keeps column colours, borders, and titles during export?</strong></summary><p>Checking <em>"Export data with formatting and layout."</em></p></details>
