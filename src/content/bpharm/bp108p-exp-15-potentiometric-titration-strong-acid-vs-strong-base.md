---
title: "BP108P Exp 15: Potentiometric Titration of Strong Acid vs Strong Base (HCl vs NaOH)"
description: "Official PCI B.Pharm Sem 1 BP108P manual for Potentiometric Titration of Strong Acid (HCl) vs Strong Base (NaOH): glass-calomel electrode, sigmoidal & ΔE/ΔV derivative curves, diagram & 8 viva Q&As."
semester: 1
type: "Practical"
practicalType: "Assay"
subjectCode: "BP108P"
subjectName: "Pharmaceutical Analysis I"
subject: "Pharmaceutical Analysis"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp108p-exp-15-potentiometric-titration-strong-acid-vs-strong-base-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** **Potentiometric titration** measures the potential difference (**EMF in mV** or **pH**) between a pH-sensitive **glass indicator electrode** and a constant **saturated calomel reference electrode (SCE)** as NaOH is added to HCl. Plotting **E vs. V** produces a sharp **S-shaped (sigmoidal)** jump at **pH 7**, while plotting the **first derivative (ΔE/ΔV vs. V_avg)** gives a razor-sharp peak pinpointing the exact equivalence volume.

## 1. Aim

To determine the **normality and strength (g/L)** of a given **Strong Acid (HCl)** solution by **potentiometric titration** against standardized **Strong Base (0.1 N NaOH)** using a glass–calomel electrode assembly.

## 2. Objectives

- Calibrate a digital potentiometer / pH meter using standard pH 4.0 and pH 7.0 buffers.
- Understand the Nernst equation relationship between glass electrode potential and solution pH (**E = E° − 0.0591 × pH** at 25 °C).
- Construct both the **sigmoidal titration curve (E or pH vs. V)** and the **first-derivative curve (ΔE/ΔV vs. V_avg)** to pinpoint the exact equivalence point.

## 3. Apparatus & Materials

| Item | Specification / Purpose | Quantity |
| :--- | :--- | :--- |
| Digital potentiometer / pH-mV meter | High-impedance millivolt/pH readout (±1 mV / ±0.01 pH) | 1 |
| Combined glass–calomel (or Ag/AgCl) electrode | Indicator (H⁺-sensitive glass bulb) + Reference electrode | 1 |
| Burette (50 mL) & beaker (100 mL) | Dispensing standardized 0.1 N NaOH into 20 mL HCl | 1 set |
| Standardized 0.1 N NaOH & unknown ~0.1 N HCl | Titrant and strong acid analyte | 50 mL, 20 mL |
| Standard pH 4.0 & pH 7.0 buffer tablets/solns | Two-point instrument calibration | As required |

## 4. Theory / Principle & Reactions

In **potentiometry**, the cell EMF (**E_cell = E_ind − E_ref**) is monitored under zero-current conditions as titrant is added:

- **Indicator Electrode (Glass Electrode):** Its thin pH-sensitive hydrated glass membrane develops a boundary potential strictly proportional to [H⁺] (pH) according to the **Nernst equation** at 25 °C:
  - **E_glass = E°_glass − 0.0591 × pH** *(each 1-unit pH increase shifts EMF by **−59.1 mV**)*
- **Reference Electrode (Saturated Calomel Electrode, SCE, or Ag/AgCl):** Maintains a rock-steady constant potential (**+0.242 V vs. SHE** for SCE) independent of solution pH.
- **Neutralization Reaction:** **HCl + NaOH → NaCl + H₂O**

Initially, excess HCl keeps pH ~1–2 (high positive mV). Just before equivalence, [H⁺] plunges by 6–8 orders of magnitude across a single drop of NaOH (pH leaps from **~3.0 → ~11.0**, EMF drops by **~450 mV**), creating a steep vertical **sigmoidal inflection**. Plotting the **first derivative (ΔE/ΔV or ΔpH/ΔV)** against average volume (**V_avg**) converts this inflection into a **sharp vertical spike** whose peak gives the exact equivalence volume (**V_eq**).

## 5. Labeled Diagram

<div class="bc-diagram-card">
<svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Potentiometric Sigmoidal Curve and First Derivative Delta E Over Delta V Peak for HCl vs NaOH">
  <rect x="0" y="0" width="820" height="460" rx="14" fill="#f7fbfa" stroke="#cbd8d5" stroke-width="1.5"/>
  <text x="410" y="30" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#173b36">Potentiometric Titration (HCl vs NaOH): Sigmoidal &amp; First-Derivative Curves</text>
  <!-- Left: Sigmoidal pH / EMF Curve -->
  <rect x="45" y="55" width="355" height="255" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="222" y="80" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#173b36">1. Sigmoidal Curve (pH / EMF vs V)</text>
  <line x1="92" y1="270" x2="375" y2="270" stroke="#334155" stroke-width="1.6"/>
  <line x1="92" y1="98" x2="92" y2="270" stroke="#334155" stroke-width="1.6"/>
  <text x="84" y="112" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">pH 12</text>
  <text x="84" y="185" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#be123c">pH 7</text>
  <text x="84" y="258" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">pH 1</text>
  <!-- Sigmoidal S-curve -->
  <path d="M98,255 C145,252 195,248 218,236 C228,224 232,142 242,126 C260,114 315,112 368,110" fill="none" stroke="#0f766e" stroke-width="2.8"/>
  <circle cx="230" cy="182" r="5.5" fill="#be123c"/>
  <line x1="230" y1="188" x2="230" y2="270" stroke="#be123c" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="230" y="286" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#be123c">V_eq = 20.0 mL</text>
  <text x="250" y="186" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#be123c">Inflection Point</text>
  <text x="235" y="302" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" fill="#475569">Volume of 0.1 N NaOH Added (mL)</text>
  <!-- Right: First Derivative Peak (ΔpH/ΔV or ΔE/ΔV) -->
  <rect x="420" y="55" width="355" height="255" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="597" y="80" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#173b36">2. First Derivative Curve (|ΔE/ΔV| vs V_avg)</text>
  <line x1="468" y1="270" x2="750" y2="270" stroke="#334155" stroke-width="1.6"/>
  <line x1="468" y1="98" x2="468" y2="270" stroke="#334155" stroke-width="1.6"/>
  <text x="458" y="114" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">High</text>
  <text x="458" y="268" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">0</text>
  <!-- Sharp derivative spike -->
  <path d="M475,266 L565,264 L592,254 L605,112 L618,254 L645,264 L742,266" fill="none" stroke="#be123c" stroke-width="2.8"/>
  <circle cx="605" cy="112" r="5.5" fill="#0284c7"/>
  <line x1="605" y1="118" x2="605" y2="270" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4,3"/>
  <text x="616" y="122" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">Max |ΔE/ΔV| Peak</text>
  <text x="605" y="286" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">Exact V_eq = 20.0 mL</text>
  <text x="608" y="302" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" fill="#475569">Average Volume V_avg (mL)</text>
  <!-- Bottom Formula Card -->
  <rect x="45" y="326" width="730" height="90" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="410" y="352" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f766e">Nernst Equation (25 °C): E_glass = E° − 0.0591 × pH   |   E_cell = E_ind − E_ref (SCE +0.242 V)</text>
  <text x="410" y="380" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#be123c">N_HCl = (N_NaOH × V_eq) / V_HCl   |   Strength (g/L) = N_HCl × 36.46</text>
  <text x="410" y="403" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" fill="#475569">First Derivative Peak (|ΔE/ΔV|) eliminates visual subjectivity and works in dark/turbid samples</text>
</svg>
</div>

## 6. Step-by-Step Procedure

1. **Calibrate Instrument:** Switch on the digital potentiometer / pH meter for 10 minutes. Rinse the combined glass–calomel electrode with deionized water, blot gently with tissue, and calibrate using standard **pH 7.0** and **pH 4.0** buffers.
2. **Prepare Analyte Beaker:** Pipette **20.0 mL** of unknown HCl (~0.1 N) into a clean 100 mL beaker, add **30 mL** of distilled water so the glass bulb and reference junction are fully submerged, and place on a magnetic stirrer.
3. **Pilot Titration:** Add standardized **0.100 N NaOH** in **1.0 mL** increments, recording steady **EMF (mV)** and/or **pH** after each addition to locate the approximate jump region (e.g., 19–21 mL).
4. **Precision Titration:** Repeat with a fresh 20.0 mL HCl aliquot. Add NaOH in 1.0 mL steps up to 18.0 mL, then switch to fine **0.2 mL increments** between **18.0 mL and 22.0 mL** across the equivalence jump, followed by 1.0 mL steps up to 25.0 mL.
5. **Compute First Derivative:** Calculate **|ΔE/ΔV|** (and/or ΔpH/ΔV) between consecutive readings and plot both **E vs. V** and **|ΔE/ΔV| vs. V_avg** to determine exact **V_eq**.

## 7. Observations

*Representative potentiometric readings (20.0 mL unknown HCl + 30 mL H₂O vs. 0.1000 N NaOH at 25 °C):*

| Volume NaOH (V, mL) | EMF (E, mV) | pH | V_avg (mL) | \|ΔE/ΔV\| (mV/mL) |
| :--- | :--- | :--- | :--- | :--- |
| 0.0 | +328 | 1.45 | — | — |
| 10.0 | +306 | 1.82 | 5.0 | 2.2 |
| 18.0 | +262 | 2.57 | 14.0 | 5.5 |
| 19.5 | +226 | 3.18 | 18.75 | 24.0 |
| 19.8 | +202 | 3.58 | 19.65 | 80.0 |
| **20.0** | **+2** | **6.97** | **19.90** | **1000.0 (Peak)** |
| 20.2 | −198 | 10.35 | 20.10 | **1000.0 (Peak)** |
| 20.5 | −224 | 10.79 | 20.35 | 86.7 |
| 22.0 | −264 | 11.47 | 21.25 | 26.7 |
| 25.0 | −288 | 11.87 | 23.50 | 8.0 |

## 8. Worked Calculations

- **Equivalence Volume from |ΔE/ΔV| Peak (V_eq):** **20.00 mL** of 0.1000 N NaOH
- **Volume of Unknown HCl (V₁):** **20.00 mL**
- **Normality of HCl (N₁):**
  - N₁ = (0.1000 × 20.00) / 20.00 = **0.1000 N** (0.1000 M)
- **Strength of HCl (g/L):**
  - Strength = 0.1000 × 36.46 = **3.646 g/L**

## 9. Result

From the potentiometric sigmoidal inflection and maximum **|ΔE/ΔV|** first-derivative peak (**V_eq = 20.00 mL**), the normality of the given HCl solution was found to be **0.1000 N** (strength **3.646 g/L**).

## 10. Precautions & Sources of Error

- **Never touch or wipe the fragile glass bulb roughly:** Blot gently with soft tissue; scratching destroys the hydrated gel layer.
- **Keep electrode hydrated:** Never let the glass electrode dry out; store in 3 M KCl or pH 4 buffer when not in use.
- **Wait for steady reading:** Pause 15–20 seconds after each increment near the equivalence point so the potential stabilizes before recording.
- **Avoid stir-bar collision:** Clamp the electrode safely above the spinning magnetic stir bar.

## 11. Clinical & Pharmaceutical Relevance

- **Official IP/USP Auto-Titration Gold Standard:** Modern pharmaceutical QC labs use automated **potentiometric titrators** (acid-base, non-aqueous, argentometric, and Karl Fischer moisture assays) for 21 CFR Part 11 data integrity, completely eliminating human color-vision error.
- **pKₐ Determination of Drug Molecules:** Potentiometric titration curves determine exact drug **pKₐ** values (at half-neutralization, pH = pKₐ), essential for predicting oral GI absorption and salt selection.

## 12. High-Yield Viva Questions & Answers

<details>
<summary>1. Name the indicator electrode and reference electrode used in potentiometric acid-base titration.</summary>
<strong>Indicator electrode:</strong> Glass membrane electrode (sensitive to H⁺ activity). <strong>Reference electrode:</strong> Saturated Calomel Electrode (SCE, Hg/Hg₂Cl₂/sat. KCl, E = +0.242 V) or Silver–Silver Chloride (Ag/AgCl) electrode.
</details>

<details>
<summary>2. What is the Nernstian slope of a glass electrode at 25 °C?</summary>
<strong>59.1 mV per pH unit</strong> (2.303 RT / nF = 0.0591 V at 298 K).
</details>

<details>
<summary>3. Why is the first-derivative plot (|ΔE/ΔV| vs V_avg) preferred over the direct sigmoidal plot?</summary>
The direct sigmoidal curve has a steep vertical segment whose exact midpoint is visually harder to pinpoint, whereas the first derivative produces a sharp, unmistakable <strong>maximum spike</strong> directly at V_eq.
</details>

<details>
<summary>4. What is the composition of the glass bulb in a pH glass electrode?</summary>
Corning 015 pH-sensitive glass composed of roughly <strong>72% SiO₂, 22% Na₂O, and 6% CaO</strong>, which forms a thin hydrated silica gel layer on its surface capable of H⁺ ion exchange.
</details>

<details>
<summary>5. Why must a glass electrode be conditioned in distilled water or buffer before first use?</summary>
Soaking hydrates the outer ~100 nm of the glass membrane into an ion-exchanging silica gel layer; a dry glass bulb cannot respond accurately to H⁺ ions.
</details>

<details>
<summary>6. What is the "alkaline error" (sodium error) of a glass electrode?</summary>
At very high pH (&gt; 11–12) in the presence of high Na⁺ concentrations, the glass membrane starts responding to Na⁺ ions as if they were H⁺, causing falsely low pH readings.
</details>

<details>
<summary>7. Which indicator electrode is used for potentiometric redox titrations instead of a glass electrode?</summary>
An inert <strong>bright platinum (Pt) electrode</strong> paired with a calomel/Ag-AgCl reference electrode.
</details>

<details>
<summary>8. How does a potentiometric titration differ from a conductometric titration?</summary>
<strong>Potentiometry</strong> measures electrode potential (EMF, dependent on ion activity via the Nernst equation) at zero current and gives an S-shaped curve; <strong>conductometry</strong> measures bulk electrical conductance of all ions in solution using AC and gives intersecting straight lines.
</details>
