---
title: "BP108P Exp 14: Conductometric Titration of Strong Acid & Weak Acid Mixture vs Strong Base"
description: "Official PCI B.Pharm Sem 1 BP108P manual for Conductometric Titration of Strong Acid (HCl) + Weak Acid (CH₃COOH) mixture vs NaOH: 2-break curve, calculations, diagram & 8 viva Q&As."
semester: 1
type: "Practical"
practicalType: "Assay"
subjectCode: "BP108P"
subjectName: "Pharmaceutical Analysis I"
subject: "Pharmaceutical Analysis"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp108p-exp-14-conductometric-titration-strong-and-weak-acid-vs-strong-base-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** Conductometric titration of a mixture of **Strong Acid (HCl)** + **Weak Acid (CH₃COOH)** against **NaOH** resolves both acids in a **single run** with **two distinct breaks**: **V₁** (steep drop → gentle rise = **HCl neutralized**), followed by **V₂ − V₁** (gentle rise → steep rise = **CH₃COOH neutralized**), because HCl suppresses acetic acid ionization via the common-ion effect until all HCl is consumed.

## 1. Aim

To determine the individual **normalities and strengths (g/L)** of **Strong Acid (HCl)** and **Weak Acid (CH₃COOH)** present together in a mixture by **conductometric titration** against standardized **Strong Base (NaOH)**.

## 2. Objectives

- Explain how the **common-ion effect** forces HCl to neutralize completely before CH₃COOH begins reacting with NaOH.
- Record conductance systematically across all three linear segments of the mixture titration curve.
- Locate both equivalence breaks (**V₁** for HCl and **V₂ − V₁** for CH₃COOH) graphically and compute individual strengths.

## 3. Apparatus & Materials

| Item | Specification / Purpose | Quantity |
| :--- | :--- | :--- |
| Digital conductometer & conductivity cell | Platinized platinum electrode pair (K_cell ≈ 1.0 cm⁻¹) | 1 set |
| Micro-burette (10 mL / 25 mL) | Adding standardized concentrated ~0.5 N NaOH in 0.5 mL steps | 1 |
| Beaker (100 mL) & magnetic stirrer | Holding 20 mL acid mixture + 30 mL deionized water | 1 set |
| Unknown Acid Mixture (HCl + CH₃COOH) | Mixture of ~0.05 N HCl and ~0.05 N CH₃COOH | 20 mL |
| Standardized Strong Base (~0.5 N NaOH) | Concentrated titrant minimizing dilution curvature | 25 mL |

## 4. Theory / Principle & Reactions

Visual indicator titration cannot resolve a mixture of strong acid (HCl) and weak acid (CH₃COOH) cleanly in one titration because there is no sharp pH break between the two neutralization regions. **Conductometry**, however, distinguishes both acids clearly across **three linear segments**:

1. **Segment AB (0 to V₁ — Neutralization of Strong Acid HCl):**
   - **HCl + NaOH → NaCl + H₂O**
   - Strong HCl suppresses dissociation of weak CH₃COOH completely (**common-ion effect**). Replacing fast **H⁺ (350)** with slow **Na⁺ (50)** causes a **steep linear drop** in conductance until **V₁** (first break = exact HCl equivalence).
2. **Segment BC (V₁ to V₂ — Neutralization of Weak Acid CH₃COOH):**
   - **CH₃COOH (poorly ionized) + NaOH → CH₃COONa (strong electrolyte) + H₂O**
   - Weakly ionized acetic acid is converted into completely dissociated **CH₃COO⁻ (41) + Na⁺ (50)**, causing a **gentle linear rise** in conductance up to **V₂** (second break = total acids; **V₂ − V₁ = exact CH₃COOH equivalence**).
3. **Segment CD (Beyond V₂ — Excess Strong Base NaOH):**
   - Accumulation of excess fast **OH⁻ (198) + Na⁺ (50)** produces a **steep linear rise** in conductance.

## 5. Labeled Diagram

<div class="bc-diagram-card">
<svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-Segment Conductometric Titration Curve for HCl and Acetic Acid Mixture Against NaOH">
  <rect x="0" y="0" width="820" height="460" rx="14" fill="#f7fbfa" stroke="#cbd8d5" stroke-width="1.5"/>
  <text x="410" y="30" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#173b36">Conductometric Titration: Strong Acid (HCl) + Weak Acid (CH₃COOH) vs NaOH</text>
  <!-- Left: 3-Segment Curve -->
  <rect x="45" y="55" width="465" height="350" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="277" y="80" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#173b36">Two-Break Conductance Graph (V₁ = HCl, V₂ − V₁ = CH₃COOH)</text>
  <!-- Axes -->
  <line x1="92" y1="340" x2="485" y2="340" stroke="#334155" stroke-width="1.8"/>
  <line x1="92" y1="98" x2="92" y2="340" stroke="#334155" stroke-width="1.8"/>
  <text x="64" y="220" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 64 220)">Conductance (mS)</text>
  <!-- Segment AB: Steep drop (HCl) -->
  <line x1="105" y1="125" x2="215" y2="288" stroke="#be123c" stroke-width="3"/>
  <!-- Segment BC: Gentle rise (CH3COOH -> CH3COONa) -->
  <line x1="215" y1="288" x2="345" y2="250" stroke="#d97706" stroke-width="3"/>
  <!-- Segment CD: Steep rise (Excess NaOH) -->
  <line x1="345" y1="250" x2="465" y2="120" stroke="#0f766e" stroke-width="3"/>
  <!-- Break points -->
  <circle cx="215" cy="288" r="6" fill="#be123c" stroke="#ffffff" stroke-width="2"/>
  <circle cx="345" cy="250" r="6" fill="#0f766e" stroke="#ffffff" stroke-width="2"/>
  <!-- Dashed drop lines -->
  <line x1="215" y1="294" x2="215" y2="340" stroke="#be123c" stroke-width="1.6" stroke-dasharray="5,3"/>
  <line x1="345" y1="256" x2="345" y2="340" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5,3"/>
  <text x="215" y="357" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#be123c">V₁ (2.0 mL)</text>
  <text x="345" y="357" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0f766e">V₂ (4.5 mL)</text>
  <text x="290" y="384" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#475569">Volume of 0.500 N NaOH Added (mL)</text>
  <!-- Labels on segments -->
  <text x="165" y="160" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#be123c">AB: HCl</text>
  <text x="165" y="174" font-family="system-ui, sans-serif" font-size="9.5" fill="#9f1239">(H⁺ → Na⁺)</text>
  <text x="280" y="246" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#b45309">BC: CH₃COOH</text>
  <text x="280" y="260" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" fill="#92400e">(→ CH₃COONa)</text>
  <text x="415" y="165" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0f766e">CD: Excess</text>
  <text x="415" y="179" font-family="system-ui, sans-serif" font-size="9.5" fill="#065f46">Fast OH⁻</text>
  <!-- Right Panel: Segment Breakdown & Formulas -->
  <rect x="528" y="55" width="252" height="175" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="654" y="80" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#173b36">Why Two Breaks Occur</text>
  <text x="654" y="108" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#be123c">1. HCl Suppresses CH₃COOH</text>
  <text x="654" y="124" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">Common-ion effect (H⁺) keeps</text>
  <text x="654" y="138" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">acetic acid unionized until V₁</text>
  <text x="654" y="168" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#b45309">2. Salt Formation (V₁ → V₂)</text>
  <text x="654" y="184" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">Unionized CH₃COOH becomes</text>
  <text x="654" y="198" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">ionized CH₃COONa (gentle rise)</text>
  <rect x="528" y="246" width="252" height="159" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="654" y="272" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#173b36">Dual Assay Formulas</text>
  <text x="654" y="302" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#be123c">N_HCl = (N_NaOH × V₁) / V_mix</text>
  <text x="654" y="324" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" fill="#475569">Strength HCl = N_HCl × 36.46 g/L</text>
  <text x="654" y="356" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0f766e">N_AcOH = (N_NaOH × (V₂−V₁)) / V_mix</text>
  <text x="654" y="378" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" fill="#475569">Strength AcOH = N_AcOH × 60.05 g/L</text>
</svg>
</div>

## 6. Step-by-Step Procedure

1. **Calibrate Conductometer:** Calibrate the conductometer with standard 0.1 M KCl solution and rinse the cell cleanly with deionized water.
2. **Prepare Mixture Beaker:** Pipette **20.0 mL** of the unknown acid mixture (HCl + CH₃COOH) into a 100 mL beaker and dilute with **30 mL** of deionized water to submerge the conductivity plates completely.
3. **Measure Initial Conductance:** Stir gently, stop stirring, and record conductance at **0.0 mL**.
4. **Titrate Incrementally with 0.500 N NaOH:** Add standardized **0.500 N NaOH** in **0.5 mL** increments from a micro-burette, stirring briefly after each addition and recording conductance.
5. **Capture All Three Regions:** Continue adding 0.5 mL increments well past the second break (up to ~7.5 mL) so all three straight-line segments (steep fall, gentle rise, steep rise) contain at least 4–5 clean points.
6. **Graphical Extrapolation:** Plot Conductance vs. Volume of NaOH. Extrapolate the three linear segments to obtain two crisp intersection points: **V₁** (HCl) and **V₂** (HCl + CH₃COOH).

## 7. Observations

*Representative conductometric readings (20.0 mL acid mixture + 30 mL H₂O vs. 0.500 N NaOH):*

| Volume of 0.500 N NaOH (mL) | Conductance (mS) | Linear Segment |
| :--- | :--- | :--- |
| 0.0 | 6.80 | Segment AB (HCl neutralizing — steep drop) |
| 0.5 | 5.65 | Segment AB |
| 1.0 | 4.52 | Segment AB |
| 1.5 | 3.40 | Segment AB |
| **2.0** | **2.35** | **1st Break (V₁ = 2.00 mL — HCl complete)** |
| 2.5 | 2.56 | Segment BC (CH₃COOH → CH₃COONa — gentle rise) |
| 3.0 | 2.78 | Segment BC |
| 3.5 | 3.01 | Segment BC |
| 4.0 | 3.24 | Segment BC |
| **4.5** | **3.48** | **2nd Break (V₂ = 4.50 mL — CH₃COOH complete)** |
| 5.5 | 5.22 | Segment CD (Excess NaOH — steep rise) |
| 6.5 | 6.98 | Segment CD |
| 7.5 | 8.74 | Segment CD |

## 8. Worked Calculations

1. **Strong Acid (HCl) — Volume V₁ = 2.00 mL:**
   - N_HCl = (0.500 × 2.00) / 20.00 = **0.0500 N**
   - Strength of HCl = 0.0500 × 36.46 = **1.823 g/L**
2. **Weak Acid (CH₃COOH) — Volume (V₂ − V₁) = 4.50 − 2.00 = 2.50 mL:**
   - N_CH₃COOH = (0.500 × 2.50) / 20.00 = **0.0625 N**
   - Strength of CH₃COOH = 0.0625 × 60.05 = **3.753 g/L**

## 9. Result

From the two-break conductometric curve (**V₁ = 2.00 mL**, **V₂ = 4.50 mL**), the acid mixture contains:
- **HCl (Strong Acid):** Normality = **0.0500 N** (Strength = **1.823 g/L**)
- **CH₃COOH (Weak Acid):** Normality = **0.0625 N** (Strength = **3.753 g/L**)

## 10. Precautions & Sources of Error

- **Avoid slight rounding right near V₁:** Near V₁, as HCl runs out, acetic acid begins ionizing slightly, rounding the corner slightly—always extrapolate the straight outer regions of segments AB and BC rather than connecting curved points.
- **Use CO₂-free NaOH:** Carbonate contamination blurs the gentle BC slope.
- **Keep NaOH 5–10× concentrated** to maintain linear slopes without dilution curvature.

## 11. Clinical & Pharmaceutical Relevance

- **Multi-Component Acid Formulations:** Used in pharmaceutical QC to quantify mixtures of strong mineral acids and weak organic acids (e.g., HCl + acetic/citric/salicylic acid in buffer systems, gastric fluid acidity studies, and aspirin hydrolysis degradation profiling).

## 12. High-Yield Viva Questions & Answers

<details>
<summary>1. Why does HCl neutralize completely before CH₃COOH starts reacting with NaOH?</summary>
HCl is a completely dissociated strong acid whose high [H⁺] suppresses the ionization of weak CH₃COOH via the <strong>common-ion effect</strong>; NaOH therefore consumes all free H⁺ from HCl first.
</details>

<details>
<summary>2. Why does conductance rise gently between V₁ and V₂ instead of dropping?</summary>
Acetic acid is weakly ionized (almost non-conducting), whereas its neutralization product <strong>sodium acetate (CH₃COONa)</strong> is a completely dissociated strong electrolyte (Na⁺ + CH₃COO⁻), increasing the total number of conducting ions.
</details>

<details>
<summary>3. Why is the slope after V₂ much steeper than the slope between V₁ and V₂?</summary>
Between V₁ and V₂, relatively slow ions (Na⁺ = 50, CH₃COO⁻ = 41) are formed. After V₂, highly mobile <strong>OH⁻ ions (λ° = 198)</strong> accumulate rapidly, causing a steep rise.
</details>

<details>
<summary>4. How do you calculate the volume of NaOH consumed solely by acetic acid?</summary>
Subtract the first break from the second break: <strong>V_AcOH = V₂ − V₁</strong>.
</details>

<details>
<summary>5. Why can visual indicators (phenolphthalein / methyl orange) not resolve this mixture cleanly in one step?</summary>
At the HCl equivalence point, the presence of weak CH₃COOH buffers the pH around ~3, preventing a sharp pH jump for visual indicator detection; conductometry tracks linear ionic mobility changes instead of pH alone.
</details>

<details>
<summary>6. What happens if weak base (NH₄OH) is used instead of NaOH to titrate this mixture?</summary>
Beyond V₂, excess weakly ionized NH₄OH adds almost no ions, so segment CD becomes nearly <strong>horizontal (flat)</strong> instead of rising steeply.
</details>

<details>
<summary>7. Why is slight curvature observed immediately around break V₁?</summary>
Just before all HCl is consumed, [H⁺] drops enough for a small fraction of CH₃COOH to dissociate; extrapolating the straight linear parts of AB and BC gives the exact true V₁.
</details>

<details>
<summary>8. What is the equivalent weight of acetic acid (CH₃COOH) used to compute g/L strength?</summary>
CH₃COOH is a monoprotic acid (n-factor = 1), so its equivalent weight equals its molecular weight: <strong>60.05 g/eq</strong>.
</details>
