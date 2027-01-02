---
title: "BP209P Exp 12: Effect of Substrate Concentration on Salivary Amylase Activity"
description: "Official PCI B.Pharm Sem 2 BP209P Experiment 12: Michaelis-Menten hyperbolic kinetics, Vmax saturation, Km determination, and Lineweaver-Burk double-reciprocal plot."
semester: 2
type: "Practical"
practicalType: "Assay"
subjectCode: "BP209P"
subjectName: "Biochemistry – Practical"
subject: "Biochemistry"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp209p-exp-12-effect-of-substrate-concentration-on-salivary-amylase-activity-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** Official PCI **BP209P Experiment 12** varies starch concentration **[S] from 0.2% to 2.0% w/v** at fixed enzyme, pH (6.8), and 37 °C, generating a **Michaelis–Menten rectangular hyperbola** (first-order rise → zero-order **V<sub>max</sub>** saturation plateau) and extracting **V<sub>max</sub>** and **K<sub>m</sub>** via both direct interpolation and a **Lineweaver–Burk (1/v vs. 1/[S])** linear plot.

## 1. Aim
To study the **effect of varying substrate (starch) concentration** on the reaction velocity of **salivary α-amylase** and determine its kinetic constants **V<sub>max</sub>** and **K<sub>m</sub>**.

## 2. Objectives
- Quantify maltose liberation (DNSA at 540 nm) across five starch concentrations (0.2%, 0.5%, 1.0%, 1.5%, 2.0% w/v) while holding enzyme volume, pH (6.8), and temperature (37 °C) constant.
- Construct both the **Michaelis–Menten (v vs. [S])** saturation curve and **Lineweaver–Burk (1/v vs. 1/[S])** double-reciprocal plot.
- Calculate **V<sub>max</sub>** and **K<sub>m</sub>** and interpret enzyme–substrate affinity.

## 3. Apparatus & Chemicals Required

| Category | Equipment / Glassware | Reagents & Enzyme |
|---|---|---|
| **Optical & Bath** | Photoelectric colorimeter (540 nm), thermostatic water bath (37 °C), boiling bath | Soluble starch series (**0.2%, 0.5%, 1.0%, 1.5%, 2.0% w/v**), 0.1 M phosphate buffer (pH 6.8) |
| **Volumetric** | Graduated pipettes (0.5, 1, 2, 5 mL), 10 matched test tubes, stopwatch, graph paper | 1% NaCl, DNSA reagent, standard maltose (1 mg/mL), diluted saliva (1:20 in saline) |

## 4. Theory, Principle & Equations
- **Michaelis–Menten Equation:**
  - **v = (V<sub>max</sub> · [S]) / (K<sub>m</sub> + [S])**
  - **Low [S] ([S] ≪ K<sub>m</sub>):** Velocity is directly proportional to [S] (**first-order kinetics**).
  - **At [S] = K<sub>m</sub>:** **v = ½ V<sub>max</sub>** (lower K<sub>m</sub> = higher affinity of enzyme for substrate).
  - **High [S] ([S] ≫ K<sub>m</sub>):** All enzyme active sites are saturated as ES complex; velocity plateaus at **V<sub>max</sub>** (**zero-order kinetics**).
- **Lineweaver–Burk Double-Reciprocal Linearization:**
  - **1/v = (K<sub>m</sub> / V<sub>max</sub>) · (1/[S]) + (1 / V<sub>max</sub>)**
  - **y-intercept = 1 / V<sub>max</sub>** | **x-intercept = −1 / K<sub>m</sub>** | **slope = K<sub>m</sub> / V<sub>max</sub>**

## 5. Labeled Michaelis–Menten & Lineweaver–Burk Kinetics Diagram

<div class="bc-diagram-card">
<svg viewBox="0 0 820 460" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Michaelis-Menten hyperbolic saturation curve and Lineweaver-Burk double reciprocal plot for salivary amylase">
  <rect x="0" y="0" width="820" height="460" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="30" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP209P Exp 12: Michaelis–Menten &amp; Lineweaver–Burk Enzyme Kinetics</text>
  <rect x="28" y="54" width="372" height="378" rx="10" fill="#ffffff" stroke="#4f46e5" stroke-width="1.8"/>
  <text x="214" y="78" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#3730a3">A. Michaelis–Menten Curve (v vs. [S])</text>
  <line x1="78" y1="358" x2="372" y2="358" stroke="#334155" stroke-width="2"/>
  <line x1="78" y1="358" x2="78" y2="104" stroke="#334155" stroke-width="2"/>
  <line x1="78" y1="138" x2="372" y2="138" stroke="#6366f1" stroke-width="1.5" stroke-dasharray="6,4"/>
  <text x="342" y="130" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#4338ca">Vmax = 1.98</text>
  <path d="M 78 358 Q 112 224 196 176 Q 280 154 366 146" fill="none" stroke="#4f46e5" stroke-width="3.2"/>
  <circle cx="107" cy="276" r="4.5" fill="#4f46e5"/>
  <circle cx="150" cy="218" r="4.5" fill="#4f46e5"/>
  <circle cx="222" cy="176" r="4.5" fill="#4f46e5"/>
  <circle cx="294" cy="158" r="4.5" fill="#4f46e5"/>
  <circle cx="366" cy="148" r="4.5" fill="#4f46e5"/>
  <line x1="78" y1="248" x2="128" y2="248" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="4,3"/>
  <line x1="128" y1="248" x2="128" y2="358" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="4,3"/>
  <circle cx="128" cy="248" r="5" fill="#0f766e"/>
  <text x="103" y="240" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0f766e">½Vmax</text>
  <text x="128" y="376" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0f766e">Km ≈ 0.35%</text>
  <text x="225" y="400" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" fill="#334155">Starch Concentration [S] (% w/v)</text>
  <text x="48" y="232" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" fill="#334155" transform="rotate(-90 48 232)">Velocity v (µmol/min)</text>
  <text x="275" y="206" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" fill="#4338ca">Zero-Order Saturation</text>
  <rect x="420" y="54" width="372" height="378" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
  <text x="606" y="78" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#0f766e">B. Lineweaver–Burk Plot (1/v vs. 1/[S])</text>
  <line x1="450" y1="322" x2="770" y2="322" stroke="#334155" stroke-width="2"/>
  <line x1="576" y1="358" x2="576" y2="104" stroke="#334155" stroke-width="2"/>
  <line x1="478" y1="322" x2="754" y2="132" stroke="#0d9488" stroke-width="3.2"/>
  <circle cx="478" cy="322" r="5" fill="#dc2626"/>
  <text x="482" y="346" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#dc2626">−1/Km = −2.86</text>
  <circle cx="576" cy="255" r="5" fill="#4f46e5"/>
  <text x="634" y="262" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#4338ca">1/Vmax = 0.505</text>
  <circle cx="600" cy="238" r="4" fill="#0d9488"/>
  <circle cx="628" cy="219" r="4" fill="#0d9488"/>
  <circle cx="670" cy="190" r="4" fill="#0d9488"/>
  <circle cx="744" cy="139" r="4" fill="#0d9488"/>
  <text x="610" y="392" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" fill="#334155">1 / [S]  (%⁻¹)</text>
  <text x="556" y="130" text-anchor="end" font-family="system-ui, sans-serif" font-size="11" fill="#334155">1/v</text>
  <text x="606" y="418" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0f766e">Slope = Km/Vmax → Vmax = 1.98 µmol/min, Km = 0.35%</text>
</svg>
</div>

## 6. Step-by-Step Procedure
1. Label 5 reaction tubes (**S1–S5**) and add **2.0 mL** of starch solutions at **0.2%, 0.5%, 1.0%, 1.5%, and 2.0% w/v**, respectively, plus 1.0 mL pH 6.8 phosphate buffer and 0.5 mL 1% NaCl.
2. Pre-incubate all 5 tubes at **37 °C** for 5 minutes.
3. Add **0.5 mL diluted saliva (1:20)** to each tube at 30-second staggered intervals and incubate for exactly **10 minutes** at 37 °C.
4. Terminate each tube in exact order with **2.0 mL DNSA reagent**, boil for 5 minutes, cool, dilute with 4.0 mL distilled water, and read OD at **540 nm** against a reagent blank.
5. Convert OD readings to reaction velocity **v (µmol maltose/min)** and plot both **v vs. [S]** and **1/v vs. 1/[S]**.

## 7. Observations

| Tube | Starch [S] (% w/v) | 1/[S] (%<sup>−1</sup>) | OD (540 nm) | Velocity v (µmol/min) | 1/v (min/µmol) |
|---|---|---|---|---|---|
| **S1** | 0.2% | 5.00 | 0.252 | 0.72 | 1.389 |
| **S2** | 0.5% | 2.00 | 0.406 | 1.16 | 0.862 |
| **S3** | 1.0% | 1.00 | 0.515 | 1.47 | 0.680 |
| **S4** | 1.5% | 0.67 | 0.564 | 1.61 | 0.621 |
| **S5** | 2.0% | 0.50 | 0.592 | 1.69 | 0.592 |

## 8. Worked Kinetic Calculations (Lineweaver–Burk)
- Linear regression of 1/v vs. 1/[S]:
  - **y-intercept (1 / V<sub>max</sub>)** = **0.505 min/µmol** → **V<sub>max</sub> = 1 / 0.505 = 1.98 µmol/min**
  - **Slope (K<sub>m</sub> / V<sub>max</sub>)** = (1.389 − 0.592) / (5.00 − 0.50) = **0.177**
  - **K<sub>m</sub>** = Slope × V<sub>max</sub> = 0.177 × 1.98 = **0.35% w/v starch**

## 9. Result / Report
Increasing starch concentration from 0.2% to 2.0% w/v produced a classic **Michaelis–Menten hyperbolic saturation curve** for salivary α-amylase with **V<sub>max</sub> = 1.98 µmol/min** and **K<sub>m</sub> = 0.35% w/v**.

## 10. Precautions & Sources of Error
- **Stagger Addition & Termination:** Add saliva and stop with DNSA at exact 30-second intervals so every tube experiences exactly 10.0 minutes of catalysis.
- **Keep [E] Strictly Constant:** Use the same diluted saliva batch and micropipette across all five tubes.
- **Verify Low-[S] Data Points Carefully:** Small errors at low [S] (high 1/[S]) exert disproportionate leverage on Lineweaver–Burk slope.

## 11. Clinical & Pharmaceutical Relevance
- **Drug–Enzyme Inhibition Kinetics:**
  - **Competitive inhibitors** (e.g., statins, methotrexate) increase apparent **K<sub>m</sub>** without changing **V<sub>max</sub>** (overcome by high [S]).
  - **Non-competitive inhibitors** (e.g., heavy metals, allopurinol active metabolite) decrease **V<sub>max</sub>** without changing **K<sub>m</sub>**.
- **Zero-Order Pharmacokinetics:** Phenytoin and ethanol saturate hepatic metabolic enzymes at therapeutic doses (V<sub>max</sub> reached), causing disproportionate plasma spikes with small dose increases.

## 12. High-Yield Viva Questions & Answers

<details>
<summary>1. Define K<sub>m</sub> (Michaelis constant) and state its biological meaning.</summary>
<strong>K<sub>m</sub></strong> is the substrate concentration at which reaction velocity equals exactly <strong>half of V<sub>max</sub></strong>. It is an inverse measure of enzyme–substrate affinity: a <strong>low K<sub>m</sub> means high affinity</strong>.
</details>

<details>
<summary>2. Why does the velocity curve flatten out (plateau) at high substrate concentrations?</summary>
Because every available enzyme active site is saturated as enzyme–substrate (ES) complex; the reaction becomes <strong>zero-order</strong> and limited purely by enzyme concentration and turnover number (k<sub>cat</sub>).
</details>

<details>
<summary>3. How do competitive vs. non-competitive inhibitors alter a Lineweaver–Burk plot?</summary>
<strong>Competitive inhibitors</strong> intersect on the <strong>y-axis</strong> (same 1/V<sub>max</sub>, increased apparent K<sub>m</sub>). <strong>Non-competitive inhibitors</strong> intersect on the <strong>x-axis</strong> (same −1/K<sub>m</sub>, decreased V<sub>max</sub>).
</details>

<details>
<summary>4. Does changing enzyme concentration [E] alter K<sub>m</sub>?</summary>
<strong>No.</strong> K<sub>m</sub> is an intrinsic property of a specific enzyme–substrate pair; doubling [E] doubles <strong>V<sub>max</sub></strong> while leaving K<sub>m</sub> unchanged.
</details>

<details>
<summary>5. Why is the Lineweaver–Burk plot used alongside the Michaelis–Menten hyperbola?</summary>
A hyperbola approaches V<sub>max</sub> asymptotically and makes visual estimation imprecise, whereas the double-reciprocal straight line yields exact intercepts for <strong>1/V<sub>max</sub></strong> and <strong>−1/K<sub>m</sub></strong>.
</details>

<details>
<summary>6. What is the turnover number (k<sub>cat</sub>) of an enzyme?</summary>
<strong>k<sub>cat</sub> = V<sub>max</sub> / [E]<sub>total</sub></strong> — the maximum number of substrate molecules converted to product by one enzyme active site per second under saturating conditions.
</details>

<details>
<summary>7. Give a classic clinical example of two isoenzymes with different K<sub>m</sub> for glucose.</summary>
<strong>Hexokinase</strong> (low K<sub>m</sub> ~0.05 mM, high affinity, active even during fasting) vs. hepatic/pancreatic <strong>Glucokinase</strong> (high K<sub>m</sub> ~10 mM, acts as a blood-glucose sensor after meals).
</details>

<details>
<summary>8. What kinetic order applies when [S] ≪ K<sub>m</sub> vs. when [S] ≫ K<sub>m</sub>?</summary>
When <strong>[S] ≪ K<sub>m</sub></strong>, the reaction follows <strong>first-order kinetics</strong> (v ∝ [S]); when <strong>[S] ≫ K<sub>m</sub></strong>, it follows <strong>zero-order kinetics</strong> (v ≈ V<sub>max</sub>, independent of [S]).
</details>
