---
title: "BP108P Exp 13: Conductometric Titration of Strong Acid vs Strong Base (HCl vs NaOH)"
description: "Official PCI B.Pharm Sem 1 BP108P manual for Conductometric Titration of Strong Acid (HCl) vs Strong Base (NaOH): V-shaped curve, ionic mobility, cell constant, diagram & 8 viva Q&As."
semester: 1
type: "Practical"
practicalType: "Assay"
subjectCode: "BP108P"
subjectName: "Pharmaceutical Analysis I"
subject: "Pharmaceutical Analysis"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp108p-exp-13-conductometric-titration-strong-acid-vs-strong-base-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** Titrating **Strong Acid (HCl)** with **Strong Base (NaOH)** conductometrically produces a sharp **V-shaped conductance curve**: conductance falls steeply as fast **H⁺ ions (λ° = 350)** are replaced by slower **Na⁺ ions (λ° = 50)**, hits a crisp minimum at the **equivalence point**, then rises sharply due to excess fast **OH⁻ ions (λ° = 198)**.

## 1. Aim

To determine the **normality and strength (g/L)** of a given **Strong Acid (HCl)** solution by **conductometric titration** against standardized **Strong Base (NaOH)**.

## 2. Objectives

- Calibrate a digital conductometer using standard 0.1 M KCl solution and verify cell constant (~1.0 cm⁻¹).
- Record conductance systematically after fixed small increments (0.5 mL) of concentrated NaOH (10× stronger than HCl to minimize dilution error).
- Plot a **V-shaped Conductance vs. Volume of NaOH** graph and determine the exact equivalence volume from the intersection of two straight lines.

## 3. Apparatus & Materials

| Item | Specification / Purpose | Quantity |
| :--- | :--- | :--- |
| Digital conductometer & conductivity cell | Platinized platinum electrode pair (cell constant ≈ 1.0 cm⁻¹) | 1 set |
| Micro-burette (10 mL / 25 mL) | Adding concentrated standardized ~0.5 N NaOH in 0.5 mL steps | 1 |
| Beaker (100 mL) & magnetic stirrer | Holding HCl aliquot (20 mL + 30 mL H₂O) with uniform mixing | 1 set |
| Standardized Strong Base (~0.5 N NaOH) | ~5–10× more concentrated than HCl to avoid volume-dilution curvature | 25 mL |
| Unknown Strong Acid (~0.1 N HCl) | Analyte whose exact normality is to be determined | 20 mL |
| Standard 0.1 M KCl & deionized water | Instrument calibration (κ = 12.88 mS/cm at 25 °C) & cell rinsing | As required |

## 4. Theory / Principle & Reactions

**Conductometry** measures the electrical conductance (**G = 1/R**, in mS or mmho) of an electrolyte solution, which depends on the **number of free ions** and their **ionic mobilities (λ°)**.

- **Reaction:** **(H⁺ + Cl⁻) + (Na⁺ + OH⁻) → (Na⁺ + Cl⁻) + H₂O (unionized)**
- **Limiting Molar Ionic Conductivities (at 25 °C, S·cm²/mol):**
  - **H⁺ = 349.8** (fastest — Grotthuss proton-hopping mechanism)
  - **OH⁻ = 198.3** (second fastest)
  - **Cl⁻ = 76.3** | **Na⁺ = 50.1** (slowest)

### Three Segments of the V-Shaped Curve

1. **Before Equivalence Point (Descending Arm):** Initial conductance is very high due to fast H⁺ ions. Each addition of NaOH neutralizes H⁺ into unionized H₂O and replaces it with slow **Na⁺** (λ° drops from 350 → 50), so conductance **decreases linearly**.
2. **At Equivalence Point (Sharp V-Minimum):** All H⁺ ions are neutralized; only Na⁺ and Cl⁻ remain, giving the **minimum conductance**.
3. **After Equivalence Point (Ascending Arm):** Excess **OH⁻ (λ° = 198)** and Na⁺ accumulate, causing conductance to **increase sharply and linearly**.

## 5. Labeled Diagram

<div class="bc-diagram-card">
<svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="V-Shaped Conductometric Titration Curve of Strong Acid HCl Against Strong Base NaOH">
  <rect x="0" y="0" width="820" height="460" rx="14" fill="#f7fbfa" stroke="#cbd8d5" stroke-width="1.5"/>
  <text x="410" y="30" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#173b36">Conductometric Titration: Strong Acid (HCl) vs Strong Base (NaOH)</text>
  <!-- Left: V-Shaped Graph -->
  <rect x="45" y="55" width="445" height="350" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="267" y="80" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#173b36">Sharp V-Shaped Conductance Curve</text>
  <!-- Axes -->
  <line x1="95" y1="340" x2="465" y2="340" stroke="#334155" stroke-width="1.8"/>
  <line x1="95" y1="98" x2="95" y2="340" stroke="#334155" stroke-width="1.8"/>
  <text x="86" y="112" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">12</text>
  <text x="86" y="185" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">8</text>
  <text x="86" y="258" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">4</text>
  <text x="86" y="340" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">0</text>
  <text x="64" y="220" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 64 220)">Conductance (mS)</text>
  <!-- Descending arm (H+ replaced by Na+) -->
  <line x1="105" y1="115" x2="275" y2="278" stroke="#be123c" stroke-width="3"/>
  <!-- Ascending arm (excess OH- + Na+) -->
  <line x1="275" y1="278" x2="445" y2="155" stroke="#0f766e" stroke-width="3"/>
  <!-- Data points -->
  <circle cx="105" cy="115" r="4" fill="#be123c"/>
  <circle cx="147" cy="156" r="4" fill="#be123c"/>
  <circle cx="190" cy="197" r="4" fill="#be123c"/>
  <circle cx="232" cy="237" r="4" fill="#be123c"/>
  <circle cx="275" cy="278" r="6" fill="#0284c7" stroke="#ffffff" stroke-width="2"/>
  <circle cx="318" cy="247" r="4" fill="#0f766e"/>
  <circle cx="360" cy="216" r="4" fill="#0f766e"/>
  <circle cx="402" cy="186" r="4" fill="#0f766e"/>
  <circle cx="445" cy="155" r="4" fill="#0f766e"/>
  <!-- Drop line to X-axis -->
  <line x1="275" y1="284" x2="275" y2="340" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="275" y="358" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0369a1">V_eq = 4.0 mL</text>
  <text x="280" y="384" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#475569">Volume of 0.5 N NaOH Added (mL)</text>
  <!-- Arm annotations -->
  <text x="155" y="135" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#be123c">Fast H⁺ (350) →</text>
  <text x="155" y="149" font-family="system-ui, sans-serif" font-size="10" fill="#9f1239">Slow Na⁺ (50)</text>
  <text x="342" y="155" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0f766e">Excess Fast OH⁻</text>
  <text x="342" y="169" font-family="system-ui, sans-serif" font-size="10" fill="#065f46">(λ° = 198)</text>
  <text x="275" y="264" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">Equiv. Point (NaCl)</text>
  <!-- Right Panel: Ionic Mobilities & Formula -->
  <rect x="510" y="55" width="270" height="190" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="645" y="80" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#173b36">Ionic Mobility (λ° at 25 °C)</text>
  <rect x="530" y="96" width="230" height="30" rx="5" fill="#fff1f2" stroke="#e11d48" stroke-width="1"/>
  <text x="645" y="116" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#be123c">H⁺ = 349.8 S·cm²/mol (Fastest)</text>
  <rect x="530" y="134" width="230" height="30" rx="5" fill="#ecfdf5" stroke="#059669" stroke-width="1"/>
  <text x="645" y="154" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#065f46">OH⁻ = 198.3 S·cm²/mol (2nd)</text>
  <rect x="530" y="172" width="230" height="30" rx="5" fill="#f1f5f9" stroke="#64748b" stroke-width="1"/>
  <text x="645" y="192" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#334155">Cl⁻ = 76.3 | Na⁺ = 50.1 (Slow)</text>
  <text x="645" y="228" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" fill="#475569">Slope 1 (H⁺→Na⁺) steeper than Slope 2</text>
  <!-- Bottom Right: Formula -->
  <rect x="510" y="262" width="270" height="143" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="645" y="288" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#173b36">Normality Calculation</text>
  <text x="645" y="318" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#0f766e">N₁V₁ (HCl) = N₂V₂ (NaOH)</text>
  <text x="645" y="346" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0369a1">N_HCl = (N_NaOH × V_eq) / V_HCl</text>
  <text x="645" y="376" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#475569">Strength (g/L) = N_HCl × 36.46</text>
</svg>
</div>

## 6. Step-by-Step Procedure

1. **Calibrate Conductometer:** Switch on the digital conductometer for 10 minutes. Rinse the conductivity cell with deionized water, immerse in standard 0.1 M KCl, and verify/adjust calibration to **12.88 mS/cm** (at 25 °C).
2. **Prepare Analyte Beaker:** Pipette exactly **20.0 mL** of unknown HCl (~0.1 N) into a clean 100 mL beaker and add **30 mL of deionized water** so both platinum plates of the conductivity cell are completely submerged (total initial volume = 50 mL).
3. **Record Initial Conductance (0.0 mL):** Stir gently, stop stirring momentarily, and record the initial conductance (**G₀** in mS).
4. **Add Standardized 0.5 N NaOH Incrementally:** Fill a 10 mL micro-burette with standardized **0.5 N NaOH** (5× stronger than HCl to keep dilution negligible). Add **0.5 mL** increments, stir thoroughly for 10 seconds, pause, and record conductance after each addition.
5. **Continue Past Minimum:** Observe conductance falling steadily, reaching a minimum around ~4.0 mL, then rising sharply. Continue adding 0.5 mL increments up to **7.0–8.0 mL** to get 6+ clean points on both arms.
6. **Plot & Extrapolate:** Plot Conductance (Y-axis) vs. Volume of NaOH added (X-axis). Draw two best-fit straight lines through the descending and ascending arms; their intersection gives exact **V_eq**.

## 7. Observations

*Representative conductometric readings (20.0 mL unknown HCl + 30 mL H₂O titrated against 0.500 N NaOH):*

| Volume of 0.500 N NaOH (mL) | Observed Conductance (mS) | Trend / Phase |
| :--- | :--- | :--- |
| 0.0 | 11.40 | Initial high conductance (free H⁺) |
| 1.0 | 9.35 | Decreasing linearly (H⁺ → Na⁺) |
| 2.0 | 7.30 | Decreasing linearly |
| 3.0 | 5.28 | Decreasing linearly |
| 3.5 | 4.26 | Approaching equivalence |
| **4.0** | **3.30** | **Minimum (Equivalence Point V_eq = 4.00 mL)** |
| 4.5 | 4.18 | Rising linearly (excess OH⁻) |
| 5.0 | 5.08 | Rising linearly |
| 6.0 | 6.86 | Rising linearly |
| 7.0 | 8.65 | Rising linearly |

## 8. Worked Calculations

- **Equivalence Volume from Graph (V_eq):** **4.00 mL** of 0.500 N NaOH
- **Volume of Unknown HCl (V₁):** **20.00 mL**
- **Normality of HCl (N₁):**
  - N₁ = (N₂ × V_eq) / V₁ = (0.500 × 4.00) / 20.00 = **0.1000 N** (0.1000 M)
- **Strength of HCl (g/L):**
  - Strength = N₁ × Equivalent Weight (36.46) = 0.1000 × 36.46 = **3.646 g/L**

## 9. Result

From the V-shaped conductometric titration curve (V_eq = **4.00 mL**), the exact normality of the given HCl solution was found to be **0.1000 N** (strength **3.646 g/L**).

## 10. Precautions & Sources of Error

- **Keep titrant 5–10× more concentrated than analyte:** Using dilute NaOH increases total volume significantly, curving the linear arms (otherwise apply volume correction: G_corr = G_obs × (V + v)/V).
- **Use alternating current (AC) conductometer:** Direct current (DC) causes electrolysis and polarization at the platinum electrodes.
- **Maintain constant temperature:** Ionic conductance increases by ~2% per 1 °C rise in temperature.
- **Ensure both platinum plates remain fully submerged** and avoid hitting them with the magnetic stir bar.

## 11. Clinical & Pharmaceutical Relevance

- **Colored, Turbid & Very Dilute Samples:** Conductometry requires **no visual indicator**, making it ideal for assaying dark pharmaceutical syrups, turbid suspensions, herbal extracts, and ultra-dilute electrolyte solutions.
- **Water for Injection (WFI) Quality Control:** Online conductivity measurement (IP/USP <645> Stage 1 limit ≤ 1.3 µS/cm at 25 °C) is mandatory in pharmaceutical manufacturing to verify pure water quality.

## 12. High-Yield Viva Questions & Answers

<details>
<summary>1. Why does the conductometric titration of HCl vs NaOH give a sharp V-shaped curve?</summary>
Before equivalence, fast H⁺ ions (λ° = 350) are replaced by slow Na⁺ ions (λ° = 50), causing conductance to drop linearly. After equivalence, excess fast OH⁻ ions (λ° = 198) accumulate, causing conductance to rise linearly, forming a crisp V-shape.
</details>

<details>
<summary>2. Why should the NaOH titrant be 5–10 times more concentrated than the HCl analyte?</summary>
Using concentrated titrant keeps the volume added small (< 10% of beaker volume), preventing dilution-induced curvature of the straight-line arms.
</details>

<details>
<summary>3. Why is alternating current (AC) used in a conductivity bridge instead of direct current (DC)?</summary>
DC causes electrolysis of the solution and gas deposition (polarization) on the platinum plates, distorting resistance measurements; high-frequency AC prevents polarization.
</details>

<details>
<summary>4. What is the Cell Constant (K_cell), and what are its units?</summary>
Cell constant <strong>K_cell = l / A</strong> (distance between electrodes divided by plate area), expressed in <strong>cm⁻¹</strong>. Specific conductance (κ) = Observed conductance (G) × K_cell.
</details>

<details>
<summary>5. Why are the platinum electrodes coated with platinum black?</summary>
Platinized platinum dramatically increases effective surface area, minimizing electrode polarization and improving measurement accuracy.
</details>

<details>
<summary>6. Why is the descending arm slightly steeper than the ascending arm in HCl vs NaOH?</summary>
Replacing H⁺ (350) with Na⁺ (50) produces a net drop of ~300 units per equivalent, whereas adding excess Na⁺ (50) + OH⁻ (198) produces a net rise of ~248 units per equivalent.
</details>

<details>
<summary>7. State two major advantages of conductometric titration over indicator titration.</summary>
(1) Works accurately on <strong>colored or turbid solutions</strong> where visual indicators fail, and (2) no extra care is needed right at the equivalence point because the end-point is found by graphical extrapolation of straight lines.
</details>

<details>
<summary>8. How does temperature affect electrical conductance of an electrolyte solution?</summary>
Increasing temperature lowers solvent viscosity and increases ionic mobility, raising conductance by roughly <strong>2% per °C</strong>.
</details>
