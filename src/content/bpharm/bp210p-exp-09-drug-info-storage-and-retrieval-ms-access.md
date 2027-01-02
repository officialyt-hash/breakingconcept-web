---
title: "Drug Information Storage and Retrieval Using MS Access"
description: "Complete BP210P PCI practical manual to build a searchable Drug Information Database in MS Access for storing, filtering, and retrieving drug monographs."
semester: 2
type: "Practical"
practicalType: "Database (MS Access)"
subjectCode: "BP210P"
subjectName: "Computer Applications in Pharmacy"
subject: "Computer Applications in Pharmacy"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp210p-exp-09-drug-info-storage-and-retrieval-ms-access-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** Storing **Drug Monographs** inside a structured MS Access table (`tbl_Drugs`) turns slow paper lookup into **instant filtering &amp; retrieval** by **Generic Name**, **Therapeutic Class**, **Schedule (H/H1/X)**, **MOA**, or **Adverse Drug Reactions** using **Search, Filters, and Forms**.

## 1. Aim
To design and populate a **Drug Information Database (`tbl_Drugs`)** in **MS Access** enabling rapid storage, sorting, filtering, and retrieval of essential drug details as per PCI B.Pharm `BP210P` syllabus.

## 2. Objectives
- Design a comprehensive **`tbl_Drugs`** monograph table with appropriate text, number, yes/no, and long-text fields.
- Populate verified entries for common essential medicines across therapeutic classes.
- Perform rapid retrieval using **Filter by Selection**, **Advanced Filter/Sort**, **Wildcard Search (`*`)**, and a lookup **Form**.

## 3. Apparatus & Materials
- **Hardware:** Computer running Windows.
- **Software:** Microsoft Access with **`PharmacyDB.accdb`**.

## 4. Theory / Principle & Chemical Reactions
**Information Storage &amp; Retrieval (IS&amp;R)** structures unstructured drug facts into indexed, queryable fields so pharmacists can answer clinical questions accurately in seconds.
- **Indexed Fields:** Setting `Indexed = Yes (Duplicates OK)` on `GenericName` and `TherapeuticClass` speeds up lookups dramatically as the database grows to thousands of drugs.
- **Wildcard Retrieval:** Using **`*`** in Search/Filter matches partial strings (e.g., `*statin*` retrieves *Atorvastatin, Rosuvastatin, Simvastatin*).

## 5. Labeled Diagram
<div class="bc-diagram-card"><svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Drug Information Storage and Retrieval in MS Access">
<rect x="0" y="0" width="820" height="460" rx="16" fill="#f7fbf9" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="410" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP210P Exp-09: Drug Information Storage &amp; Retrieval Architecture</text>
<rect x="34" y="64" width="240" height="170" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
<text x="154" y="92" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#0369a1">STORAGE (tbl_Drugs)</text>
<text x="54" y="122" font-family="monospace" font-size="10.5" fill="#0c4a6e">PK  DrugID (Auto)</text>
<text x="54" y="142" font-family="monospace" font-size="10.5" fill="#0c4a6e">    GenericName (Indexed)</text>
<text x="54" y="162" font-family="monospace" font-size="10.5" fill="#0c4a6e">    Category / Class</text>
<text x="54" y="182" font-family="monospace" font-size="10.5" fill="#0c4a6e">    MOA (Long Text)</text>
<text x="54" y="202" font-family="monospace" font-size="10.5" fill="#0c4a6e">    ADRs / Schedule</text>
<text x="54" y="222" font-family="monospace" font-size="10.5" fill="#0c4a6e">    Dose_mg / RxRequired</text>
<line x1="278" y1="149" x2="316" y2="149" stroke="#0f766e" stroke-width="2.5" marker-end="url(#arr)"/>
<rect x="320" y="64" width="205" height="170" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
<text x="422" y="92" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#b45309">RETRIEVAL ENGINE</text>
<text x="422" y="126" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#92400e">&bull; Ctrl + F Search Box</text>
<text x="422" y="150" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#92400e">&bull; Filter by Class</text>
<text x="422" y="174" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#92400e">&bull; Wildcard: *statin*</text>
<text x="422" y="198" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#92400e">&bull; Parameter Lookup</text>
<line x1="529" y1="149" x2="567" y2="149" stroke="#0f766e" stroke-width="2.5" marker-end="url(#arr)"/>
<rect x="571" y="64" width="215" height="170" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
<text x="678" y="92" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#15803d">OUTPUT VIEW</text>
<text x="678" y="128" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#166534">Instant Monograph Card</text>
<text x="678" y="152" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#166534">via Form (frm_Drugs)</text>
<text x="678" y="178" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#065f46">e.g. "NSAIDs" &rarr; Aspirin,</text>
<text x="678" y="196" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#065f46">Ibuprofen, Diclofenac</text>
<rect x="34" y="262" width="752" height="164" rx="12" fill="#ffffff" stroke="#0f766e" stroke-width="1.5"/>
<text x="410" y="290" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" fill="#0f766e">Sample Stored Drug Records (tbl_Drugs)</text>
<rect x="54" y="306" width="712" height="28" rx="4" fill="#e2e8f0"/>
<text x="68" y="324" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">ID | GenericName | Class | Route | Schedule | Key ADR</text>
<text x="68" y="352" font-family="monospace" font-size="10.5" fill="#1e293b">1  | Paracetamol | Analgesic   | Oral | OTC | Hepatotoxicity (&gt;4g/d)</text>
<text x="68" y="376" font-family="monospace" font-size="10.5" fill="#1e293b">2  | Amoxicillin | Antibiotic  | Oral | H   | GI upset, Allergy</text>
<text x="68" y="400" font-family="monospace" font-size="10.5" fill="#1e293b">3  | Metformin   | Antidiabetic| Oral | H   | Lactic acidosis (rare)</text>
<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/></marker></defs>
</svg></div>

## 6. Step-by-Step Procedure
1. **Create Table (`tbl_Drugs`):** In `PharmacyDB.accdb`, click **Create → Table Design** and define:
   - `DrugID` (AutoNumber, **Primary Key**)
   - `GenericName` (Short Text 80, **Indexed = Yes (Duplicates OK)**)
   - `BrandExample` (Short Text 60)
   - `TherapeuticClass` (Short Text 60, Indexed)
   - `DosageForm` (Short Text 40 — e.g., Tablet, Syrup, Injection)
   - `Schedule` (Short Text 10 — e.g., `OTC`, `H`, `H1`, `X`)
   - `MechanismOfAction` (Long Text)
   - `AdverseEffects` (Long Text)
   - `StorageCondition` (Short Text 60)
2. **Enter 8–10 Drug Monographs:** Populate verified drug profiles in Datasheet View.
3. **Create a Retrieval Form (`frm_Drugs`):** Use **Create → Form Wizard** on `tbl_Drugs` to display one clean drug monograph card per screen.
4. **Retrieve Information (3 Methods):**
   - **Quick Search:** Press `Ctrl + F`, type `"Metformin"` (or partial `"*cillin"`), choose *Match: Any Part of Field*.
   - **Filter by Class:** Click the dropdown arrow beside `TherapeuticClass` → check `"Antibiotic"`.
   - **Sort:** Click `GenericName` dropdown → **Sort A to Z**.

## 7. Observations & Evaluation
| Retrieval Task | Method Used | Result Returned |
|---|---|---|
| Locate `"Amoxicillin"` | `Ctrl + F` Search | Exact monograph displayed instantly |
| Find all antibiotics | Column Filter (`Class = Antibiotic`) | Matching subset isolated |
| Find drugs with `H1` schedule | Filter (`Schedule = H1`) | Controlled antibiotics listed |
| Clear filter | Toggle Filter OFF | All records restored |

## 8. Key Rule / Reference / Calculation
- **Long Text vs. Short Text:** Store **Mechanism of Action** and **Adverse Effects** as **`Long Text`** (formerly *Memo*) so detailed clinical notes never truncate at 255 characters.
- **Indexing for Speed:** Index lookup columns (`GenericName`, `TherapeuticClass`), NOT Long Text paragraphs.

## 9. Result / Report
A searchable **Drug Information Storage and Retrieval database (`tbl_Drugs` + `frm_Drugs`)** was successfully created, populated with sample monographs, and tested via filtering, sorting, and wildcard search in **MS Access**.

## 10. Precautions & Sources of Error
- **Data accuracy:** Always verify doses, schedules, and ADRs from official pharmacopoeias or DrugBank/DailyMed before entering into a clinical database.
- **Forgetting to clear filters:** Toggle Filter **OFF** before closing if you expect to view all records on the next launch.

## 11. Clinical & Pharmaceutical Relevance
Hospital **Drug Information Centres (DICs)** and clinical pharmacy software (e.g., Lexicomp, Micromedex) rely on indexed relational drug databases to look up **therapeutic class, storage temperature, Schedule compliance, and ADR profiles** in seconds.

## 12. High-Yield Viva Questions & Answers
<details><summary><strong>1. Why should MOA and AdverseEffects use Long Text instead of Short Text?</strong></summary><p>Short Text caps at 255 characters; Long Text stores up to ~65,535 characters of descriptive clinical text without truncation.</p></details>
<details><summary><strong>2. What is the benefit of indexing the GenericName field?</strong></summary><p>Indexing creates an internal sorted lookup structure that makes searches, sorts, and queries significantly faster on large tables.</p></details>
<details><summary><strong>3. Which wildcard character matches any sequence of characters in MS Access search?</strong></summary><p>The asterisk (<code>*</code>), e.g., <code>*cillin</code> matches Amoxicillin and Ampicillin.</p></details>
<details><summary><strong>4. What does Schedule H signify in Indian pharmacy practice?</strong></summary><p>Prescription-only medicines that must be sold only against a valid prescription from a Registered Medical Practitioner (RMP).</p></details>
<details><summary><strong>5. How do you remove an active filter in Datasheet View?</strong></summary><p>Click the <em>Toggle Filter</em> button on the Home ribbon (or click the column dropdown → Clear Filter).</p></details>
<details><summary><strong>6. What is the difference between Searching and Filtering?</strong></summary><p>Searching jumps the cursor directly to a matching record while keeping all rows visible; Filtering temporarily hides all non-matching rows.</p></details>
<details><summary><strong>7. Why should GenericName remain separate from BrandExample?</strong></summary><p>One generic drug (e.g., Paracetamol) has dozens of brands; keeping separate atomic fields enables accurate class/molecule queries.</p></details>
<details><summary><strong>8. What does "Match: Any Part of Field" allow in Find (Ctrl+F)?</strong></summary><p>It locates keywords appearing anywhere inside a cell (start, middle, or end), useful for finding ADR terms like <em>"hepatotoxicity"</em>.</p></details>
