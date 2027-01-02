---
title: "BP705P UV-Visible Spectrophotometric Assay of Paracetamol"
description: "PCI B.Pharm Sem 7 BP705P manual: UV-Vis spectrophotometric assay of Paracetamol tablets at 257 nm (Beer-Lambert Law, A1%,1cm = 715), diagram, calculations & 8 viva Q&As."
semester: 7
type: "Practical"
practicalType: "Assay"
subjectCode: "BP705P"
subjectName: "Instrumental Methods of Analysis"
subject: "Instrumental Methods of Analysis"
cover: "/uploads/bp705p-uv-spectrophotometry-paracetamol-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway**
> - **Aim:** To perform the **UV-Visible Spectrophotometric Assay** of **Paracetamol Tablets (500 mg)** using **Beer–Lambert’s Law** as per IP.
> - **Optical Parameters:** Solvent = **0.1 M NaOH**; **λ<sub>max</sub> = 257 nm**; Cuvette = **1 cm Quartz**; Specific Absorbance **A(1%, 1 cm) = 715**.
> - **Beer–Lambert Equation:** **A = ε · b · c = A(1%, 1 cm) · b · c<sub>(% w/v)</sub>** (linear range: **2 – 12 µg/mL**).
> - **IP Tablet Assay Limit:** **95.0% – 105.0%** of the labeled claim (500 mg Paracetamol per tablet).

## 1. Aim

To construct a Beer–Lambert calibration curve and determine the **percentage labeled claim of Paracetamol Tablets (500 mg)** by **UV-Visible Spectrophotometry** at **257 nm** in 0.1 M NaOH as per the Indian Pharmacopoeia (IP).

## 2. Objectives

- To verify **Beer–Lambert’s Law** linearity (R² ≥ 0.999) for Paracetamol in 0.1 M NaOH at λ<sub>max</sub> = 257 nm.
- To operate a double-beam UV-Visible spectrophotometer properly using matched **1 cm quartz cuvettes** and solvent blanking.
- To compute Paracetamol content per tablet using both the **calibration curve equation** and the **official IP specific absorbance [A(1%, 1 cm) = 715]**.

## 3. Apparatus & Chemicals Required

| Category | Item | Specification / Purpose |
| :--- | :--- | :--- |
| **Instrument** | Double-Beam UV-Visible Spectrophotometer | Deuterium lamp (UV 190–400 nm) |
| **Optics** | Matched 1 cm **Quartz Cuvettes** (Pair) | UV-transparent below 320 nm (never glass) |
| **Glassware** | Volumetric Flasks (10 mL, 100 mL), Pipettes, Mortar | Serial dilution & tablet trituration |
| **Chemicals** | Paracetamol Reference Standard (IP) & 500 mg Tablets | Calibration standard & test formulation |
| **Solvent** | **0.1 M NaOH** & Distilled Water | Alkaline extraction & UV solvent blank |

## 4. Theory, Principle & Beer–Lambert’s Law

Paracetamol (*p*-hydroxyacetanilide) contains a conjugated phenolic chromophore. In **0.1 M NaOH**, its phenolic –OH ionizes to the **phenolate anion**, producing a **bathochromic (red) shift** and **hyperchromic increase** with a sharp absorption maximum at **λ<sub>max</sub> = 257 nm**.

According to **Beer–Lambert’s Law**, absorbance (*A*) of a monochromatic light beam passing through a dilute absorbing solution is directly proportional to concentration (*c*) and optical path length (*b*):

> **A = log<sub>10</sub>(I<sub>0</sub> ÷ I) = ε · b · c = A(1%, 1 cm) · b · c<sub>(% w/v)</sub>**

- For Paracetamol in 0.1 M NaOH at 257 nm, **A(1%, 1 cm) = 715** (meaning a 1% w/v = 10,000 µg/mL theoretical solution in a 1 cm cell gives A = 715; hence a **10 µg/mL** = 0.001% w/v solution gives **A ≈ 0.715**).

## 5. Labeled Apparatus Diagram (For Practical Record)

*Draw this Double-Beam UV-Visible Spectrophotometer optical path and Beer–Lambert calibration plot on the blank (left-hand) page of your practical record book.*

<div class="bc-diagram-card">
<svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Double Beam UV-Visible Spectrophotometer Optical Path and Beer-Lambert Calibration Curve">
  <rect x="0" y="0" width="820" height="460" rx="12" fill="#FFFFFF"/>
  <text x="32" y="34" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="15" font-weight="700" fill="#0F172A" letter-spacing="0.4">FIG.: DOUBLE-BEAM UV-VIS SPECTROPHOTOMETER &amp; BEER–LAMBERT CALIBRATION (257 nm)</text>
  <line x1="32" y1="48" x2="788" y2="48" stroke="#CBD5E1" stroke-width="1.2"/>
  <!-- Top Half: Optical Path Block Diagram -->
  <text x="36" y="74" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#1D4ED8">A. DOUBLE-BEAM UV-VIS OPTICAL PATH (D₂ LAMP → 257 nm)</text>
  <!-- Source -->
  <rect x="36" y="114" width="86" height="48" rx="6" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8"/>
  <text x="79" y="135" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="700" fill="#92400E">D₂ Lamp</text>
  <text x="79" y="150" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="9.5" fill="#78350F">190–400 nm</text>
  <line x1="122" y1="138" x2="156" y2="138" stroke="#2563EB" stroke-width="2.2"/>
  <!-- Monochromator -->
  <rect x="156" y="110" width="112" height="56" rx="6" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.8"/>
  <text x="212" y="134" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">Monochromator</text>
  <text x="212" y="150" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="9.5" fill="#475569">Grating → 257 nm</text>
  <line x1="268" y1="138" x2="306" y2="138" stroke="#2563EB" stroke-width="2.2"/>
  <!-- Beam Splitter -->
  <polygon points="306,138 334,114 362,138 334,162" fill="#F1F5F9" stroke="#334155" stroke-width="1.8"/>
  <text x="334" y="142" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="9.5" font-weight="700" fill="#0F172A">Split</text>
  <!-- Upper Beam -> Reference Blank Quartz Cuvette -->
  <polyline points="334,114 334,98 410,98" fill="none" stroke="#64748B" stroke-width="2"/>
  <rect x="410" y="80" width="96" height="36" rx="4" fill="#F8FAFC" stroke="#475569" stroke-width="1.8"/>
  <text x="458" y="96" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#334155">Blank (0.1 M NaOH)</text>
  <text x="458" y="109" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="9" fill="#64748B">1 cm Quartz (I₀)</text>
  <polyline points="506,98 564,98 564,124" fill="none" stroke="#64748B" stroke-width="2"/>
  <!-- Lower Beam -> Sample Quartz Cuvette -->
  <polyline points="334,162 334,178 410,178" fill="none" stroke="#BE123C" stroke-width="2"/>
  <rect x="410" y="160" width="96" height="36" rx="4" fill="#FFE4E6" stroke="#BE123C" stroke-width="1.8"/>
  <text x="458" y="176" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#BE123C">Paracetamol Sample</text>
  <text x="458" y="189" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="9" fill="#9F1239">1 cm Quartz (I)</text>
  <polyline points="506,178 564,178 564,152" fill="none" stroke="#BE123C" stroke-width="2"/>
  <!-- Detector & Readout -->
  <rect x="546" y="124" width="94" height="28" rx="5" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.8"/>
  <text x="593" y="142" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="700" fill="#0F766E">PMT Detector</text>
  <line x1="640" y1="138" x2="674" y2="138" stroke="#0F766E" stroke-width="2"/>
  <rect x="674" y="114" width="110" height="48" rx="6" fill="#0F172A"/>
  <text x="729" y="135" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="700" fill="#38BDF8">A = 0.712</text>
  <text x="729" y="150" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="9.5" fill="#CBD5E1">at 257 nm</text>
  <!-- Bottom Half: Calibration Curve -->
  <text x="36" y="226" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#0F766E">B. BEER–LAMBERT LINEAR CALIBRATION CURVE (2–12 µg/mL, R² = 0.9998)</text>
  <line x1="112" y1="372" x2="540" y2="372" stroke="#1E293B" stroke-width="2"/>
  <line x1="112" y1="242" x2="112" y2="372" stroke="#1E293B" stroke-width="2"/>
  <line x1="112" y1="372" x2="508" y2="252" stroke="#0F766E" stroke-width="2.6"/>
  <circle cx="178" cy="352" r="4" fill="#0F766E"/>
  <circle cx="244" cy="332" r="4" fill="#0F766E"/>
  <circle cx="310" cy="312" r="4" fill="#0F766E"/>
  <circle cx="376" cy="292" r="4" fill="#0F766E"/>
  <circle cx="442" cy="272" r="4.5" fill="#BE123C"/>
  <circle cx="508" cy="252" r="4" fill="#0F766E"/>
  <line x1="112" y1="272" x2="442" y2="272" stroke="#BE123C" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="442" y1="272" x2="442" y2="372" stroke="#BE123C" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="102" y="276" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#BE123C">0.715</text>
  <text x="442" y="388" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#BE123C">10 µg/mL</text>
  <text x="178" y="388" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10" fill="#475569">2</text>
  <text x="244" y="388" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10" fill="#475569">4</text>
  <text x="310" y="388" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10" fill="#475569">6</text>
  <text x="376" y="388" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10" fill="#475569">8</text>
  <text x="508" y="388" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10" fill="#475569">12 µg/mL</text>
  <rect x="572" y="248" width="212" height="122" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
  <text x="586" y="272" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">IP Official Constants</text>
  <text x="586" y="294" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" fill="#334155">• λmax = 257 nm (0.1 M NaOH)</text>
  <text x="586" y="314" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" fill="#334155">• A(1%, 1 cm) = 715</text>
  <text x="586" y="334" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" fill="#334155">• Optimal A = 0.2 – 0.8 AU</text>
  <text x="586" y="354" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="700" fill="#0F766E">• IP Limit: 95.0% – 105.0%</text>
  <line x1="32" y1="414" x2="788" y2="414" stroke="#E2E8F0" stroke-width="1.2"/>
  <text x="410" y="438" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="12.5" font-weight="600" fill="#334155">Beer–Lambert Law: A = A(1%, 1 cm) × b × c (% w/v)   |   Always use 1 cm Quartz Cuvettes below 320 nm</text>
</svg>
</div>

## 6. Procedure

1. **Standard Stock (100 µg/mL):** Weigh **10.0 mg** pure Paracetamol IP, dissolve in **15 mL of 0.1 M NaOH**, and make up to **100 mL** with distilled water.
2. **Calibration Standards (2–12 µg/mL):** Pipette **0.2, 0.4, 0.6, 0.8, 1.0, and 1.2 mL** of stock into 10 mL volumetric flasks, add 1 mL 0.1 M NaOH to each, and dilute to 10 mL with water.
3. **Blank & Scan:** Auto-zero the spectrophotometer at **257 nm** using **0.1 M NaOH** in both matched 1 cm quartz cuvettes; record absorbance of each calibration standard.
4. **Tablet Sample Preparation:** Weigh and powder **20 Paracetamol 500 mg tablets** (determine average tablet weight, e.g., **580 mg**). Weigh powder equivalent to **100 mg Paracetamol** (**116.0 mg** powder), shake with **50 mL 0.1 M NaOH** + 50 mL water in a 200 mL volumetric flask (500 µg/mL), filter through Whatman #41, discarding the first 10 mL.
5. **Final Dilution (Target ~10 µg/mL):** Pipette **2.0 mL** filtrate into a **100 mL** volumetric flask (adding 10 mL 0.1 M NaOH) and dilute to volume (Dilution Factor = 200 × 50 = **10,000 mL** per 100 mg theoretical). Measure absorbance at **257 nm** in triplicate.

## 7. Observations (Sample Data at λ<sub>max</sub> = 257 nm)

| Concentration (µg/mL) | Absorbance (AU) | Sample / Tablet Reading | Value |
| :---: | :---: | :--- | :---: |
| **2.0** | 0.143 | Average Weight of 20 Tablets | 580.0 mg |
| **4.0** | 0.286 | Powder Taken (≡ 100 mg Paracetamol) | 116.0 mg |
| **6.0** | 0.429 | **Test Sample Absorbance (Mean, n=3)** | **0.712 AU** |
| **8.0** | 0.572 | Official IP A(1%, 1 cm) at 257 nm | **715** |
| **10.0** | 0.715 | Calibration Regression Slope | y = 0.0715x (R² = 0.9999) |

## 8. Worked Calculations (IP A1%, 1 cm Method)

- **Concentration of Test Solution (% w/v):**
  > **c (% w/v) = A ÷ [A(1%, 1 cm) × b] = 0.712 ÷ (715 × 1) = 0.0009958% w/v = 9.958 µg/mL**
- **Paracetamol Found in 116.0 mg Powder (Total Dilution = 10,000 mL):**
  > **Drug Found = 9.958 µg/mL × 10,000 mL = 99,580 µg = 99.58 mg**
- **Paracetamol per Tablet (580 mg) & % Labeled Claim (500 mg):**
  > **Content per Tablet = (99.58 ÷ 116.0) × 580.0 = 497.9 mg**
  >
  > **% Labeled Claim = (497.9 ÷ 500.0) × 100 = 99.58%**

## 9. Result / Report

The Paracetamol 500 mg tablets contained **497.9 mg/tablet**, corresponding to **99.58% of the labeled claim**, which **complies with the IP limit (95.0% – 105.0%)**.

## 10. Precautions & Sources of Error

- **Never use glass or plastic cuvettes at 257 nm:** Glass absorbs strongly below 320 nm; always use **quartz (fused silica)** cuvettes.
- **Hold cuvettes by frosted sides only:** Fingerprints on clear optical faces scatter UV light and inflate absorbance.
- **Keep absorbance within 0.2 – 0.8 AU:** Below 0.2 or above 1.0 AU, photometric Ringbom error rises sharply.

## 11. Industrial QC Applications

UV-Vis spectrophotometry is the fastest routine IP/USP analytical method for tablet assay, **dissolution testing (% drug release)**, and content uniformity in pharmaceutical QC labs.

## 12. Viva Voce Questions & Answers (8 High-Yield Q&As)

<details>
<summary><strong>1. Why must quartz cuvettes be used at 257 nm instead of glass cuvettes?</strong></summary>
<p>Ordinary borosilicate glass absorbs UV radiation below ~320 nm; quartz (fused silica) transmits cleanly down to ~190 nm.</p>
</details>

<details>
<summary><strong>2. Which light source is used for UV (190–400 nm) vs. Visible (400–800 nm) regions?</strong></summary>
<p><strong>Deuterium (D<sub>2</sub>) lamp</strong> for the UV region; <strong>Tungsten-halogen lamp</strong> for the Visible region.</p>
</details>

<details>
<summary><strong>3. Why is Paracetamol dissolved in 0.1 M NaOH rather than plain water?</strong></summary>
<p>Alkali ionizes Paracetamol’s phenolic –OH to the phenolate ion, causing a bathochromic shift to 257 nm and higher molar absorptivity (A1%,1cm = 715), boosting sensitivity and solubility.</p>
</details>

<details>
<summary><strong>4. What is the difference between a Chromophore and an Auxochrome?</strong></summary>
<p>A <strong>chromophore</strong> is an unsaturated group responsible for UV-Vis absorption (benzene ring, C=O); an <strong>auxochrome</strong> (–OH, –NH<sub>2</sub>) carries lone pairs that intensify and shift absorption to longer wavelengths.</p>
</details>

<details>
<summary><strong>5. Why should absorbance readings be kept between 0.2 and 0.8 AU?</strong></summary>
<p>Relative concentration error is minimized near A = 0.434 (optimal window 0.2–0.8 AU); above 1.0 AU stray light causes negative deviation from Beer’s Law.</p>
</details>

<details>
<summary><strong>6. What causes chemical deviations from Beer–Lambert’s Law?</strong></summary>
<p>Concentration-dependent ionization, association/dimerization, complex formation, or pH shifts in unbuffered solutions.</p>
</details>

<details>
<summary><strong>7. Why is the first 10 mL of filtrate discarded during tablet sample filtration?</strong></summary>
<p>To saturate filter-paper binding sites with drug so adsorption onto cellulose does not cause falsely low absorbance.</p>
</details>

<details>
<summary><strong>8. What is the advantage of a Double-Beam spectrophotometer over a Single-Beam unit?</strong></summary>
<p>A double-beam instrument splits light simultaneously through blank and sample cells, automatically compensating for lamp intensity fluctuations and solvent absorbance drift.</p>
</details>
