---
title: "Exporting Tables, Queries, Forms, and Reports to XML Pages in MS Access"
description: "Complete BP210P PCI practical manual to export MS Access Tables, Queries, Forms, and Reports to structured XML and XSD schema files for data exchange."
semester: 2
type: "Practical"
practicalType: "Data Export (XML)"
subjectCode: "BP210P"
subjectName: "Computer Applications in Pharmacy"
subject: "Computer Applications in Pharmacy"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp210p-exp-12-export-access-objects-to-xml-pages-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** **HTML** is built for *displaying* data to humans; **XML (eXtensible Markup Language)** is built for **storing and exchanging structured data between software systems** (like hospital EHRs, regulatory submissions, and pharmacies) using self-describing custom tags (`<PatientName>...</PatientName>`).

## 1. Aim
To export **Tables, Queries, Forms, and Reports** from **Microsoft Access** (`PharmacyDB.accdb`) into **XML documents** (with optional **XSD schema** and **XSL presentation**) as per PCI B.Pharm `BP210P` syllabus.

## 2. Objectives
- Export `tbl_Patients`, `qry_AdultDiabetes`, `frm_Patients`, and `rpt_Patients` using the **XML File** export wizard.
- Understand the 3 companion files Access can generate: **`.xml`** (data), **`.xsd`** (schema), and **`.xsl`** (presentation).
- Inspect well-formed hierarchical XML structure inside a browser or text editor.

## 3. Apparatus & Materials
- **Hardware:** Computer running Windows.
- **Software:** Microsoft Access (`PharmacyDB.accdb`) + Text Editor (Notepad / VS Code) or Web Browser.

## 4. Theory / Principle & Chemical Reactions
**XML (eXtensible Markup Language)** uses strict, self-describing, case-sensitive custom tags inside a single root node (`<dataroot>`):
- **Well-Formed XML Rules:**
  1. Must contain **one single root element** (`<dataroot>...</dataroot>`).
  2. Every opening tag must have a matching closing tag (`<Age>45</Age>`).
  3. Tags are strictly **case-sensitive** (`<Name>` ≠ `<name>`).
  4. Attributes must be quoted and tags must be properly nested.
- **The 3 XML Export Companion Files:**
  - **`.xml` (Data):** Actual records wrapped in field-named tags.
  - **`.xsd` (XML Schema Definition):** Data types, field lengths, and validation rules.
  - **`.xsl` (eXtensible Stylesheet Language):** Optional formatting template for browser display.

## 5. Labeled Diagram
<div class="bc-diagram-card"><svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MS Access XML Export Tree and Companion Files">
<rect x="0" y="0" width="820" height="460" rx="16" fill="#f7fbf9" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="410" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP210P Exp-12: MS Access &rarr; XML Hierarchical Data &amp; Schema Export</text>
<rect x="30" y="60" width="380" height="366" rx="12" fill="#0f172a" stroke="#334155" stroke-width="1.6"/>
<text x="50" y="88" font-family="monospace" font-size="11.5" fill="#94a3b8">&lt;?xml version="1.0" encoding="UTF-8"?&gt;</text>
<text x="50" y="116" font-family="monospace" font-size="12" fill="#38bdf8">&lt;dataroot&gt;</text>
<text x="68" y="144" font-family="monospace" font-size="12" fill="#34d399">&lt;tbl_Patients&gt;</text>
<text x="90" y="170" font-family="monospace" font-size="11.5" fill="#fde68a">&lt;PatientID&gt;1&lt;/PatientID&gt;</text>
<text x="90" y="194" font-family="monospace" font-size="11.5" fill="#fde68a">&lt;PatientName&gt;Aarav Verma&lt;/PatientName&gt;</text>
<text x="90" y="218" font-family="monospace" font-size="11.5" fill="#fde68a">&lt;Age&gt;45&lt;/Age&gt;</text>
<text x="90" y="242" font-family="monospace" font-size="11.5" fill="#fde68a">&lt;Diagnosis&gt;Diabetes&lt;/Diagnosis&gt;</text>
<text x="68" y="268" font-family="monospace" font-size="12" fill="#34d399">&lt;/tbl_Patients&gt;</text>
<text x="68" y="296" font-family="monospace" font-size="12" fill="#34d399">&lt;tbl_Patients&gt;</text>
<text x="90" y="322" font-family="monospace" font-size="11.5" fill="#cbd5e1">&lt;PatientID&gt;2&lt;/PatientID&gt; ...</text>
<text x="68" y="348" font-family="monospace" font-size="12" fill="#34d399">&lt;/tbl_Patients&gt;</text>
<text x="50" y="378" font-family="monospace" font-size="12" fill="#38bdf8">&lt;/dataroot&gt;</text>
<rect x="434" y="60" width="356" height="366" rx="12" fill="#ffffff" stroke="#0f766e" stroke-width="1.6"/>
<text x="612" y="92" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#0f766e">3 Export Companion Files</text>
<rect x="460" y="114" width="304" height="72" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
<text x="480" y="140" font-family="monospace" font-size="12.5" font-weight="700" fill="#047857">.xml (Data File)</text>
<text x="480" y="164" font-family="system-ui,sans-serif" font-size="11" fill="#065f46">Stores actual records wrapped in field tags</text>
<rect x="460" y="204" width="304" height="72" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
<text x="480" y="230" font-family="monospace" font-size="12.5" font-weight="700" fill="#0369a1">.xsd (Schema File)</text>
<text x="480" y="254" font-family="system-ui,sans-serif" font-size="11" fill="#0c4a6e">Stores data types, sizes &amp; validation structure</text>
<rect x="460" y="294" width="304" height="72" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
<text x="480" y="320" font-family="monospace" font-size="12.5" font-weight="700" fill="#b45309">.xsl (Stylesheet File)</text>
<text x="480" y="344" font-family="system-ui,sans-serif" font-size="11" fill="#92400e">Optional layout rules for browser presentation</text>
<text x="612" y="400" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#334155">HTML = Display &nbsp;|&nbsp; XML = Data Exchange</text>
</svg></div>

## 6. Step-by-Step Procedure
1. **Select Object:** Open `PharmacyDB.accdb` and select **`tbl_Patients`** in the Navigation Pane.
2. **Launch XML Export:** Go to **External Data → Export group → XML File**.
3. **Choose Output Path:** Enter filename **`tbl_Patients.xml`** inside your export folder (e.g., `BP210P_XMLExport`) and click **OK**.
4. **Choose Export Options:** In the *Export XML* dialog, check:
   - ☑ **Data (XML)**
   - ☑ **Schema of the data (XSD)**
   - ☐ *Presentation of your data (XSL)* *(optional — check for Reports/Forms)*
5. Click **OK** to generate `.xml`, `.xsd` (and `.xsl`).
6. **Repeat for Remaining Objects:** Export **`qry_AdultDiabetes`**, **`frm_Patients`**, and **`rpt_Patients`** to `.xml`.
7. **Verify XML Structure:** Open `tbl_Patients.xml` in Chrome/Edge or VS Code/Notepad and confirm balanced `<dataroot>` → `<tbl_Patients>` → field tags with zero syntax errors.

## 7. Observations & Evaluation
| Aspect | HTML Export (`Exp-11`) | XML Export (`Exp-12`) |
|---|---|---|
| Primary Purpose | Displaying data nicely to humans | Storing &amp; exchanging data between systems |
| Tags | Fixed predefined (`<table>`, `<td>`) | Custom self-describing (`<PatientName>`) |
| Case Sensitivity | Not case-sensitive | **Strictly case-sensitive** |
| Schema Support | None | Built-in via `.xsd` |

## 8. Key Rule / Reference / Calculation
- **One Root Rule:** A valid XML document must always enclose every record inside **one single root element** (Access uses `<dataroot>`).
- **Avoid spaces in field names:** Spaces break XML element tags; MS Access replaces them with `_x0020_` (ugly &amp; error-prone!).

## 9. Result / Report
All four MS Access objects (**Table, Query, Form, and Report**) were successfully exported to well-formed **XML documents** alongside their **XSD schemas**, and verified cleanly in a text editor and web browser.

## 10. Precautions & Sources of Error
- **Reserved characters:** Avoid unescaped `&`, `<`, `>` inside text fields (XML encoders convert `&` to `&amp;`).
- **Missing closing tag:** Never manually delete closing tags while editing `.xml` — browsers will immediately flag a parsing error.

## 11. Clinical & Pharmaceutical Relevance
XML is the backbone of **global pharmaceutical regulatory submissions**: **US FDA Structured Product Labeling (SPL)**, **HL7 / FHIR healthcare interoperability**, **ICSR (Individual Case Safety Reports) in pharmacovigilance (E2B(R3))**, and **electronic prescription (eRx)** data exchange.

## 12. High-Yield Viva Questions & Answers
<details><summary><strong>1. What does XML stand for?</strong></summary><p>eXtensible Markup Language — a platform-independent format for storing and transporting structured data.</p></details>
<details><summary><strong>2. State the primary difference between HTML and XML.</strong></summary><p>HTML focuses on <em>displaying</em> data visually using predefined tags; XML focuses on <em>describing, storing, and transporting</em> data using custom tags.</p></details>
<details><summary><strong>3. What are the three companion files generated by MS Access XML Export?</strong></summary><p><code>.xml</code> (data records), <code>.xsd</code> (XML Schema Definition — types &amp; structure), and <code>.xsl</code> (stylesheet for presentation).</p></details>
<details><summary><strong>4. Are XML tags case-sensitive?</strong></summary><p>Yes — <code>&lt;PatientName&gt;</code> and <code>&lt;patientname&gt;</code> are treated as completely different tags.</p></details>
<details><summary><strong>5. What is the single root element generated by MS Access XML export?</strong></summary><p><code>&lt;dataroot&gt;</code> ... <code>&lt;/dataroot&gt;</code>.</p></details>
<details><summary><strong>6. What happens if a table field name contains a space during XML export?</strong></summary><p>MS Access encodes the space as <code>_x0020_</code> (e.g., <code>Patient_x0020_Name</code>) because spaces are illegal in XML tag names.</p></details>
<details><summary><strong>7. Name one major pharmaceutical regulatory standard built on XML.</strong></summary><p>US FDA <em>Structured Product Labeling (SPL)</em> and ICH <em>E2B(R3)</em> Individual Case Safety Reports for pharmacovigilance.</p></details>
<details><summary><strong>8. What does "well-formed XML" mean?</strong></summary><p>XML that follows all syntax rules: single root element, properly nested &amp; closed tags, matching case, and quoted attributes.</p></details>
