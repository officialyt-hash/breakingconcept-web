---
title: "Retrieve Drug Information and Its Adverse Effects Using Online Tools (DrugBank, PubChem, MedlinePlus & FDA)"
description: "Complete BP210P PCI practical manual for retrieving verified drug monographs, MOA, interactions, and adverse drug reactions using online biomedical databases."
semester: 2
type: "Practical"
practicalType: "Drug Informatics"
subjectCode: "BP210P"
subjectName: "Computer Applications in Pharmacy"
subject: "Computer Applications in Pharmacy"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp210p-exp-03-retrieve-drug-info-and-adverse-effects-online-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** Never rely on random blogs for drug safety. Query **authoritative primary/tertiary online drug databases** — **DrugBank** (pharmacology/PK), **PubChem** (chemical structure/formula), **MedlinePlus / DailyMed (US FDA)** (patient ADRs &amp; boxed warnings), and **PvPI / WHO VigiAccess** (post-marketing ADR reports).

## 1. Aim
To retrieve verified **drug monograph details, mechanism of action, indications, contraindications, drug interactions, and adverse drug reactions (ADRs)** for a selected drug using authoritative online tools as per PCI B.Pharm `BP210P` syllabus.

## 2. Objectives
- Navigate primary/tertiary online biomedical databases (**DrugBank, PubChem, DailyMed, MedlinePlus, PubMed**).
- Extract accurate physicochemical, pharmacological, and **ADR/toxicity** data for a model drug (e.g., *Paracetamol / Metformin / Aspirin*).
- Record **source URLs, access dates, and evidence verification** properly in a pharmacy record table.

## 3. Apparatus & Materials
- **Hardware:** Computer/Tablet with active internet connection.
- **Software:** Web browser (Chrome / Edge / Firefox) + word processor or spreadsheet for logging results.
- **Target Online Databases:**
  - `pubchem.ncbi.nlm.nih.gov` (chemical structure, MW, IUPAC, properties)
  - `go.drugbank.com` (MOA, PK, metabolism, interactions)
  - `dailymed.nlm.nih.gov` (FDA official package inserts / boxed warnings)
  - `medlineplus.gov/druginformation.html` (patient-friendly uses &amp; side effects)
  - `pubmed.ncbi.nlm.nih.gov` (peer-reviewed ADR case reports)

## 4. Theory / Principle & Chemical Reactions
**Drug Information Retrieval** is the systematic search, evaluation, and synthesis of evidence-based biomedical data to answer clinical or formulation queries.
- **Primary Sources:** Original peer-reviewed studies &amp; clinical trials (PubMed, ClinicalTrials.gov).
- **Secondary Sources:** Indexing &amp; abstracting databases (MEDLINE, Embase, Scopus).
- **Tertiary Sources:** Compiled monographs &amp; reference portals (DrugBank, Martindale, British National Formulary, DailyMed, MedlinePlus).
- **Boolean Search Operators:** Combining terms with **`AND`**, **`OR`**, and **`NOT`** (e.g., `"metformin" AND "lactic acidosis"`) narrows thousands of irrelevant pages down to precise clinical ADR evidence.

## 5. Labeled Diagram
<div class="bc-diagram-card"><svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Online Drug Information Retrieval Workflow">
<rect x="0" y="0" width="820" height="460" rx="16" fill="#f7fbf9" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="410" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP210P Exp-03: Authoritative Online Drug Information &amp; ADR Workflow</text>
<rect x="34" y="64" width="166" height="84" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
<text x="117" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" fill="#0369a1">1. Identify Drug</text>
<text x="117" y="118" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#0c4a6e">Generic INN Name</text>
<text x="117" y="134" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#0c4a6e">(e.g. Paracetamol)</text>
<line x1="202" y1="106" x2="226" y2="106" stroke="#475569" stroke-width="2" marker-end="url(#arr)"/>
<rect x="230" y="64" width="166" height="84" rx="10" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.8"/>
<text x="313" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" fill="#115e59">2. Query Databases</text>
<text x="313" y="118" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#134e4a">PubChem / DrugBank</text>
<text x="313" y="134" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#134e4a">DailyMed / MedlinePlus</text>
<line x1="398" y1="106" x2="422" y2="106" stroke="#475569" stroke-width="2" marker-end="url(#arr)"/>
<rect x="426" y="64" width="166" height="84" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
<text x="509" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" fill="#b45309">3. Filter ADRs</text>
<text x="509" y="118" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#92400e">Common vs. Serious</text>
<text x="509" y="134" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#92400e">Boxed Warnings</text>
<line x1="594" y1="106" x2="618" y2="106" stroke="#475569" stroke-width="2" marker-end="url(#arr)"/>
<rect x="622" y="64" width="164" height="84" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/>
<text x="704" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" fill="#6d28d9">4. Document &amp; Cite</text>
<text x="704" y="118" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#5b21b6">Structured profile</text>
<text x="704" y="134" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#5b21b6">URL + Access date</text>
<rect x="34" y="176" width="752" height="252" rx="12" fill="#ffffff" stroke="#0f766e" stroke-width="1.5"/>
<text x="410" y="204" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#0f766e">Database Specialisation Matrix (What to Retrieve Where)</text>
<rect x="54" y="226" width="166" height="178" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.4"/>
<text x="137" y="254" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" fill="#0369a1">PubChem</text>
<text x="137" y="280" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; IUPAC Name</text>
<text x="137" y="302" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Molecular Formula</text>
<text x="137" y="324" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; 2D/3D Structure</text>
<text x="137" y="346" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; logP, pKa, Solub.</text>
<text x="137" y="368" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; CAS Number</text>
<rect x="236" y="226" width="166" height="178" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
<text x="319" y="254" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" fill="#047857">DrugBank</text>
<text x="319" y="280" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Mechanism (MOA)</text>
<text x="319" y="302" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Targets / Enzymes</text>
<text x="319" y="324" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; ADME &amp; Half-life</text>
<text x="319" y="346" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Drug Interactions</text>
<text x="319" y="368" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Toxicity / LD50</text>
<rect x="418" y="226" width="166" height="178" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
<text x="501" y="254" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" fill="#c2410c">DailyMed / FDA</text>
<text x="501" y="280" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Boxed Warnings</text>
<text x="501" y="302" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Exact Dosing</text>
<text x="501" y="324" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Contraindications</text>
<text x="501" y="346" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Pregnancy Info</text>
<text x="501" y="368" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Official Package SPL</text>
<rect x="600" y="226" width="166" height="178" rx="10" fill="#fdf2f8" stroke="#be185d" stroke-width="1.4"/>
<text x="683" y="254" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" fill="#9d174d">PubMed / VigiAccess</text>
<text x="683" y="280" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Case Reports</text>
<text x="683" y="302" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Boolean Search</text>
<text x="683" y="324" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; ADR Frequency</text>
<text x="683" y="346" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Post-marketing Signals</text>
<text x="683" y="368" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#334155">&bull; Clinical Trials</text>
<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/></marker></defs>
</svg></div>

## 6. Step-by-Step Procedure
1. **Select a Model Drug:** Choose an essential medicine by its generic **INN name** (e.g., *Paracetamol / Acetaminophen*).
2. **Retrieve Chemical Profile (`PubChem`):** Open `pubchem.ncbi.nlm.nih.gov`, search `"Acetaminophen"`, and record IUPAC name, molecular formula (**C<sub>8</sub>H<sub>9</sub>NO<sub>2</sub>**), molecular weight (**151.16 g/mol**), and CAS number (**103-90-2**).
3. **Retrieve Pharmacology (`DrugBank`):** Open `go.drugbank.com`, search the drug, and log **Mechanism of Action**, **Protein binding**, **Half-life (t<sub>1/2</sub>)**, **Metabolism (CYP2E1/glucuronidation)**, and **DrugBank ID**.
4. **Retrieve ADRs &amp; Warnings (`DailyMed` / `MedlinePlus`):** Open `dailymed.nlm.nih.gov` or `medlineplus.gov`, search the drug monograph, and record **Common side effects**, **Serious/rare ADRs**, and **Boxed Warnings** (e.g., *hepatotoxicity above 4 g/day*).
5. **Run a Boolean Search (`PubMed`):** Search `"acetaminophen" AND "hepatotoxicity" AND "adverse effects"` to find recent peer-reviewed safety evidence.
6. **Compile Structured Record:** Record all parameters with **exact database URLs and access dates** in the record table below.

## 7. Observations & Evaluation (Sample Monograph: Paracetamol)
| Parameter | Retrieved Value (Verified Example) | Online Source |
|---|---|---|
| Generic Name (INN) | Paracetamol (Acetaminophen) | PubChem / DrugBank |
| Molecular Formula &amp; MW | C<sub>8</sub>H<sub>9</sub>NO<sub>2</sub> (151.16 g/mol) | PubChem |
| Therapeutic Class | Analgesic &amp; Antipyretic | DrugBank |
| Common Adverse Effects | Nausea, mild rash, headache | MedlinePlus |
| Serious / Boxed ADR | **Severe hepatotoxicity** (acute liver injury &gt;4 g/day) | DailyMed (FDA) |
| Overdose Antidote | ***N*-Acetylcysteine (NAC)** | DrugBank / FDA |

## 8. Key Rule / Reference / Calculation
- **CRAAP Evaluation Rule:** Always verify online medical sites for **C**urrency, **R**elevance, **A**uthority (`.gov`, `.edu`, WHO, PCI), **A**ccuracy (citations), and **P**urpose (unbiased vs. promotional).
- **Generic Name First:** Always search international non-proprietary names (e.g., *acetaminophen* alongside *paracetamol*) so US databases return full monographs.

## 9. Result / Report
Comprehensive chemical, pharmacological, safety, and adverse drug reaction information for **________________** *(drug name)* was successfully retrieved and verified from authoritative online databases (**PubChem, DrugBank, MedlinePlus/DailyMed, and PubMed**).

## 10. Precautions & Sources of Error
- **Brand vs. Generic Confusion:** Different countries market identical drugs under different brand names (and sometimes same brand names for *different* drugs) — always verify by **INN generic name + CAS number**.
- **Outdated Web Pages:** Always record the **last updated date** and **date accessed**, especially for safety warnings and regulatory withdrawals.

## 11. Clinical & Pharmaceutical Relevance
Evidence-based **drug information retrieval** prevents prescribing errors, supports **hospital Drug Information Centres (DICs)**, enables **ADR causality assessment** in **pharmacovigilance (PvPI)**, and strengthens patient counselling in community pharmacy practice.

## 12. High-Yield Viva Questions & Answers
<details><summary><strong>1. Name three authoritative free online databases for drug information.</strong></summary><p>PubChem (chemical data), DrugBank (pharmacology/PK/interactions), DailyMed / MedlinePlus (FDA safety &amp; ADRs), and PubMed (clinical literature).</p></details>
<details><summary><strong>2. What is the difference between primary, secondary, and tertiary drug info sources?</strong></summary><p>Primary = original clinical studies; Secondary = indexing/abstracting databases (MEDLINE/PubMed); Tertiary = compiled textbooks, pharmacopoeias, and monographs (DrugBank, BNF).</p></details>
<details><summary><strong>3. Which Boolean operator narrows a search so BOTH terms must appear?</strong></summary><p><code>AND</code> (e.g., <em>"aspirin" AND "Reye syndrome"</em>).</p></details>
<details><summary><strong>4. Why should you search "acetaminophen" in addition to "paracetamol" on US FDA sites?</strong></summary><p><em>Acetaminophen</em> is the USAN (United States Adopted Name), whereas <em>paracetamol</em> is the INN/British name used in India and Europe.</p></details>
<details><summary><strong>5. What is a Boxed Warning (Black Box Warning)?</strong></summary><p>The strongest safety alert issued by the US FDA highlighting serious or life-threatening adverse reactions or restrictions.</p></details>
<details><summary><strong>6. What is the national pharmacovigilance programme in India?</strong></summary><p>PvPI — Pharmacovigilance Programme of India (coordinated by the Indian Pharmacopoeia Commission, Ghaziabad).</p></details>
<details><summary><strong>7. Why is Wikipedia or a commercial blog unsuitable as a clinical drug reference?</strong></summary><p>Lack of guaranteed peer review, formal regulatory accountability, and frequent outdated or incomplete ADR dosing warnings.</p></details>
<details><summary><strong>8. What information does the CAS Registry Number uniquely identify?</strong></summary><p>A unique numerical identifier assigned to every chemical substance described in scientific literature, eliminating synonym ambiguity.</p></details>
