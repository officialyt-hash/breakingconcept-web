---
title: "Design a Form in MS Access to View, Add, Delete, and Modify Patient Records"
description: "Complete BP210P PCI practical manual to build a user-friendly MS Access Form with CRUD navigation buttons (View, Add, Save, Delete, Modify) for patient records."
semester: 2
type: "Practical"
practicalType: "Database (MS Access)"
subjectCode: "BP210P"
subjectName: "Computer Applications in Pharmacy"
subject: "Computer Applications in Pharmacy"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp210p-exp-06-design-patient-record-form-ms-access-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** Never let clinic staff edit raw database tables directly. Build an **MS Access Form (`frm_Patients`)** bound to `tbl_Patients` with **Command Buttons** for full **CRUD** control: **Add New**, **Save**, **Edit/Modify**, **Delete**, and **First / Previous / Next / Last** navigation.

## 1. Aim
To design an interactive **Data Entry Form in MS Access** (`frm_Patients`) linked to the patient table (`tbl_Patients`) to **view, add, modify, and delete** patient records easily as per PCI B.Pharm `BP210P` syllabus.

## 2. Objectives
- Generate a bound form using **Form Wizard** or **Form Design View**.
- Add custom **Command Buttons** using the Control Wizard for **Add, Save, Delete, Find, Next, and Previous** actions.
- Style the form header, logo, labels, and tab order for fast, error-free clinical data entry.

## 3. Apparatus & Materials
- **Hardware:** Computer running Windows.
- **Software:** Microsoft Access with existing **`PharmacyDB.accdb`** containing **`tbl_Patients`**.

## 4. Theory / Principle & Chemical Reactions
An MS Access **Form** is the graphical front-end interface sitting on top of a table or query.
- **CRUD Operations:**
  - **C**reate → *Add New Record* button
  - **R**ead → *Next / Previous / Find Record* navigation
  - **U**pdate → Edit text boxes directly + *Save Record*
  - **D**elete → *Delete Record* button (with confirmation prompt)
- **Bound vs. Unbound Controls:** Text boxes linked directly to table columns (`Control Source = PatientName`) are **bound controls**; decorative titles, images, and command buttons are **unbound controls**.

## 5. Labeled Diagram
<div class="bc-diagram-card"><svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MS Access Patient Entry Form Mockup">
<rect x="0" y="0" width="820" height="460" rx="16" fill="#f7fbf9" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="410" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP210P Exp-06: MS Access Form Design — frm_Patients (CRUD Interface)</text>
<rect x="70" y="60" width="680" height="366" rx="14" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
<rect x="70" y="60" width="680" height="58" rx="14" fill="#0f766e"/>
<text x="410" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#ffffff">Patient Record Management Form (frm_Patients)</text>
<text x="112" y="160" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#334155">Patient ID:</text>
<rect x="230" y="140" width="140" height="30" rx="5" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
<text x="242" y="160" font-family="monospace" font-size="11.5" fill="#0f766e">101 (Auto)</text>
<text x="410" y="160" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#334155">Visit Date:</text>
<rect x="500" y="140" width="210" height="30" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
<text x="512" y="160" font-family="monospace" font-size="11.5" fill="#334155">02-01-2027</text>
<text x="112" y="206" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#334155">Patient Name:</text>
<rect x="230" y="186" width="480" height="30" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
<text x="242" y="206" font-family="system-ui,sans-serif" font-size="11.5" fill="#0f172a">Aarav Verma</text>
<text x="112" y="252" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#334155">Age / Gender:</text>
<rect x="230" y="232" width="100" height="30" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
<text x="242" y="252" font-family="system-ui,sans-serif" font-size="11.5" fill="#0f172a">45</text>
<rect x="348" y="232" width="130" height="30" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
<text x="360" y="252" font-family="system-ui,sans-serif" font-size="11.5" fill="#0f172a">Male</text>
<text x="112" y="298" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#334155">Diagnosis:</text>
<rect x="230" y="278" width="480" height="30" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
<text x="242" y="298" font-family="system-ui,sans-serif" font-size="11.5" fill="#0f172a">Type 2 Diabetes Mellitus — Metformin 500 mg BD</text>
<rect x="106" y="336" width="608" height="62" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
<rect x="122" y="350" width="90" height="34" rx="6" fill="#0284c7"/>
<text x="167" y="371" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#ffffff">&larr; Prev</text>
<rect x="224" y="350" width="90" height="34" rx="6" fill="#0284c7"/>
<text x="269" y="371" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#ffffff">Next &rarr;</text>
<rect x="326" y="350" width="110" height="34" rx="6" fill="#059669"/>
<text x="381" y="371" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#ffffff">+ Add New</text>
<rect x="448" y="350" width="110" height="34" rx="6" fill="#d97706"/>
<text x="503" y="371" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#ffffff">Save / Edit</text>
<rect x="570" y="350" width="128" height="34" rx="6" fill="#dc2626"/>
<text x="634" y="371" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#ffffff">Delete Record</text>
</svg></div>

## 6. Step-by-Step Procedure
1. **Open Database:** Launch `PharmacyDB.accdb` and select **`tbl_Patients`** in the Navigation Pane.
2. **Launch Form Wizard:** Go to **Create → Form Wizard**. Move all required fields from *Available Fields* to *Selected Fields* using `>>`.
3. **Choose Layout &amp; Title:** Select **Columnar** layout (best for single-patient viewing/editing). Name the form **`frm_Patients`** and choose **Modify the form's design → Finish**.
4. **Add CRUD Command Buttons (Design View):** Use **Form Design → Button** and follow the Command Button Wizard to create:
   - *Record Navigation → Go to Previous Record* (**Prev**)
   - *Record Navigation → Go to Next Record* (**Next**)
   - *Record Operations → Add New Record* (**+ Add New**)
   - *Record Operations → Save Record* (**Save**)
   - *Record Operations → Delete Record* (**Delete**)
5. **Protect AutoNumber Field:** Select the `PatientID` text box → **Property Sheet → Data → Locked = Yes** so users cannot overwrite the key.
6. **Save &amp; Test in Form View:** Save (`Ctrl + S`), switch to **Form View**, and test **adding 1 new patient**, **modifying an existing diagnosis**, **navigating records**, and **deleting the test entry**.

## 7. Observations & Evaluation
| Form Action Tested | Expected Behaviour | Observed Status |
|---|---|---|
| View (`Prev` / `Next`) | Cycles through all `tbl_Patients` rows | Passed |
| Add (`+ Add New`) | Clears fields; auto-assigns next `PatientID` | Passed |
| Modify (`Edit` + `Save`) | Updates record immediately inside `tbl_Patients` | Passed |
| Delete (`Delete Record`) | Prompts confirmation; removes record permanently | Passed |

## 8. Key Rule / Reference / Calculation
- **Changes Sync Instantly:** Any record added, edited, or deleted inside `frm_Patients` immediately updates the underlying **`tbl_Patients`** table — there is only one single source of truth.
- **Keep `PatientID` Locked:** Set `Locked = Yes` on AutoNumber fields in forms for clean UI hygiene.

## 9. Result / Report
An interactive, user-friendly **MS Access Form (`frm_Patients`)** supporting full **view, add, modify, and delete (CRUD)** operations on `tbl_Patients` was successfully designed, styled, and tested.

## 10. Precautions & Sources of Error
- **Accidental deletions:** Always ensure the **Delete confirmation prompt** remains enabled (never disable Access warnings on delete buttons).
- **Tab Order confusion:** Right-click the form in Design View → **Tab Order → Auto Order** so pressing `Tab` moves logically top-to-bottom across fields.

## 11. Clinical & Pharmaceutical Relevance
Hospital dispensing counters use **form-driven pharmacy interfaces** to speed up registration, prevent accidental edits to unrelated rows, and keep sensitive patient fields cleanly validated.

## 12. High-Yield Viva Questions & Answers
<details><summary><strong>1. What is the advantage of using a Form instead of editing a Table directly?</strong></summary><p>A form shows one clean patient record at a time, enforces friendly navigation buttons, protects primary keys, and dramatically reduces accidental data-entry errors.</p></details>
<details><summary><strong>2. What does CRUD stand for in database management?</strong></summary><p>Create, Read, Update, and Delete.</p></details>
<details><summary><strong>3. Which layout is most suitable for single-patient data entry forms?</strong></summary><p><em>Columnar</em> layout.</p></details>
<details><summary><strong>4. Distinguish between Bound and Unbound form controls.</strong></summary><p>Bound controls connect directly to a table field (e.g., <code>PatientName</code> text box); unbound controls (headings, logos, buttons) do not store data inside the table.</p></details>
<details><summary><strong>5. Where are records physically saved when entered through a Form?</strong></summary><p>Directly inside the underlying bound Table (<code>tbl_Patients</code>), not inside the Form itself.</p></details>
<details><summary><strong>6. Which property prevents users from altering the PatientID text box on a form?</strong></summary><p>Setting <code>Locked = Yes</code> in the Property Sheet (Data tab).</p></details>
<details><summary><strong>7. How do you change the order in which pressing Tab jumps between fields?</strong></summary><p>Open Form Design View → Tab Order → rearrange field list or click <em>Auto Order</em>.</p></details>
<details><summary><strong>8. What happens if you delete a record via the Form?</strong></summary><p>It is permanently removed from the underlying table (Access cannot undo a deleted record with Ctrl+Z).</p></details>
