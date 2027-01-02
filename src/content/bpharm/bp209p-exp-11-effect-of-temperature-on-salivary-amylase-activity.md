---
title: "BP209P Exp 11: Effect of Temperature on Salivary Amylase Activity"
description: "Official PCI B.Pharm Sem 2 BP209P Experiment 11: investigating temperature dependence (0 °C to 75 °C), optimum temperature (37 °C), Q10, and thermal denaturation."
semester: 2
type: "Practical"
practicalType: "Assay"
subjectCode: "BP209P"
subjectName: "Biochemistry – Practical"
subject: "Biochemistry"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp209p-exp-11-effect-of-temperature-on-salivary-amylase-activity-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** Official PCI **BP209P Experiment 11** plots salivary α-amylase activity from **0 °C to 75 °C**, producing an asymmetric **bell-shaped curve** peaking at **T<sub>opt</sub> = 37 °C** (Q<sub>10</sub> ≈ 2 below optimum), followed by sharp collapse above **55–60 °C** due to irreversible **thermal denaturation** of the enzyme's 3D active site.

## 1. Aim
To study the **effect of temperature** (0 °C, 20 °C, 37 °C, 55 °C, and 75 °C) on the catalytic activity of **salivary α-amylase** and determine its **optimum temperature (T<sub>opt</sub>)**.

## 2. Objectives
- Measure maltose liberated (DNSA at 540 nm) across five controlled temperature baths while holding pH (6.8), starch concentration (1%), and incubation time (10 min) constant.
- Plot Enzyme Velocity (v) vs. Temperature (°C) and calculate the temperature coefficient (**Q<sub>10</sub>**).
- Differentiate reversible cold inactivation (0 °C) from irreversible thermal denaturation (75 °C).

## 3. Apparatus & Chemicals Required

| Category | Equipment / Glassware | Reagents & Enzyme |
|---|---|---|
| **Temperature Control** | Ice bath (0 °C), thermostatic water baths (20, 37, 55, 75 °C), boiling bath, thermometers | 1% Soluble starch, 0.1 M phosphate buffer (pH 6.8), 1% NaCl |
| **Optical & Volumetric** | Photoelectric colorimeter (540 nm), 12 test tubes, graduated pipettes, stopwatch | DNSA reagent, standard maltose (1 mg/mL), diluted saliva (1:20 in 0.9% NaCl) |

## 4. Theory, Principle & Equations
Temperature exerts **two opposing effects** on enzyme-catalyzed reactions:
1. **Kinetic Activation (Arrhenius Effect, 0 °C → 37 °C):** Rising thermal energy increases molecular collision frequency and fraction of molecules exceeding activation energy (E<sub>a</sub>). For most enzymes, velocity roughly doubles for every 10 °C rise (**Q<sub>10</sub> = v<sub>T+10</sub> / v<sub>T</sub> ≈ 1.8–2.0**).
2. **Thermal Denaturation (&gt;50–60 °C):** Excess kinetic vibration disrupts non-covalent hydrogen bonds, ionic salt bridges, and hydrophobic interactions maintaining tertiary structure, unfolding the active site irreversibly and crashing velocity to zero.
3. **Optimum Temperature (T<sub>opt</sub>):** The balance point where kinetic gain is maximized just before denaturation dominates (**37 °C** for human salivary α-amylase).

## 5. Labeled Temperature–Activity Bell Curve Diagram

<div class="bc-diagram-card">
<svg viewBox="0 0 820 460" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bell-shaped temperature vs salivary amylase activity curve peaking at 37 degrees Celsius with cold inactivation and thermal denaturation zones">
  <rect x="0" y="0" width="820" height="460" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="30" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP209P Exp 11: Effect of Temperature on Salivary α-Amylase Activity</text>
  <rect x="28" y="52" width="510" height="380" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
  <text x="283" y="76" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">Enzyme Velocity (OD 540 nm) vs. Temperature (°C)</text>
  <line x1="86" y1="364" x2="508" y2="364" stroke="#334155" stroke-width="2"/>
  <line x1="86" y1="364" x2="86" y2="100" stroke="#334155" stroke-width="2"/>
  <rect x="88" y="102" width="110" height="260" fill="#dbeafe" fill-opacity="0.35"/>
  <rect x="370" y="102" width="136" height="260" fill="#fee2e2" fill-opacity="0.40"/>
  <path d="M 96 348 Q 180 315 268 158 Q 294 114 322 162 Q 368 250 420 356 L 486 361" fill="none" stroke="#0d9488" stroke-width="3.5"/>
  <circle cx="96" cy="348" r="5" fill="#2563eb"/>
  <circle cx="204" cy="242" r="5" fill="#0d9488"/>
  <circle cx="294" cy="134" r="6" fill="#dc2626"/>
  <circle cx="384" cy="264" r="5" fill="#ea580c"/>
  <circle cx="486" cy="360" r="5" fill="#991b1b"/>
  <line x1="294" y1="134" x2="294" y2="364" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
  <text x="294" y="116" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#dc2626">Topt = 37 °C (Max)</text>
  <text x="142" y="132" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#1e40af">Cold Slowing</text>
  <text x="142" y="146" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" fill="#1e40af">(Reversible)</text>
  <text x="438" y="132" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#991b1b">Denaturation</text>
  <text x="438" y="146" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" fill="#991b1b">(Irreversible)</text>
  <text x="296" y="394" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" fill="#334155">Temperature (°C):   0°      20°      37°      55°      75°</text>
  <text x="52" y="234" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" fill="#334155" transform="rotate(-90 52 234)">Maltose Formed (µmol/min)</text>
  <text x="283" y="420" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#0f766e">Asymmetric bell curve: steeper drop right of 37 °C due to cooperative unfolding</text>
  <rect x="556" y="52" width="236" height="380" rx="10" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
  <text x="674" y="78" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0f172a">5 Controlled Bath States</text>
  <rect x="574" y="98" width="200" height="52" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="674" y="119" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#1e40af">0 °C (Ice Bath)</text>
  <text x="674" y="137" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">OD 0.042 • Low KE</text>
  <rect x="574" y="162" width="200" height="52" rx="6" fill="#ecfeff" stroke="#06b6d4"/>
  <text x="674" y="183" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0e7490">20 °C (Room Bath)</text>
  <text x="674" y="201" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">OD 0.280 • Rising Rate</text>
  <rect x="574" y="226" width="200" height="56" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="674" y="248" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#166534">37 °C (Optimum)</text>
  <text x="674" y="267" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#15803d">OD 0.560 • Peak Activity</text>
  <rect x="574" y="294" width="200" height="52" rx="6" fill="#ffedd5" stroke="#ea580c"/>
  <text x="674" y="315" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#c2410c">55 °C (Partial Loss)</text>
  <text x="674" y="333" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">OD 0.315 • Unfolding Begins</text>
  <rect x="574" y="358" width="200" height="54" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="674" y="380" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#991b1b">75 °C (Denatured)</text>
  <text x="674" y="398" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">OD 0.015 • Zero Activity</text>
</svg>
</div>

## 6. Step-by-Step Procedure
1. Label 5 substrate tubes (**T1–T5**) containing 2.0 mL 1% starch + 1.0 mL pH 6.8 phosphate buffer + 0.5 mL 1% NaCl, plus 5 separate small tubes each with 0.5 mL diluted saliva (1:20).
2. Place pairs (substrate + enzyme) into five separate temperature baths: **0 °C (ice)**, **20 °C**, **37 °C**, **55 °C**, and **75 °C**, and **pre-equilibrate for 5 minutes** before mixing.
3. Pour each pre-equilibrated enzyme aliquot into its matching substrate tube, mix, and incubate at that exact temperature for **10 minutes**.
4. Immediately add **2.0 mL DNSA reagent** to all 5 tubes (plus a reagent blank), boil in a boiling water bath for **5 minutes**, cool, dilute with 4.0 mL distilled water, and read OD at **540 nm**.

## 7. Observations

| Tube | Temperature (°C) | Absorbance (540 nm) | Maltose Formed (µmol/10 min) | Velocity v (µmol/min) |
|---|---|---|---|---|
| **T1** | 0 °C (Ice Bath) | 0.042 | 0.38 | 0.038 |
| **T2** | 20 °C | 0.280 | 2.55 | 0.255 |
| **T3** | **37 °C (Optimum)** | **0.560** | **5.09** | **0.509** |
| **T4** | 55 °C | 0.315 | 2.86 | 0.286 |
| **T5** | 75 °C (Denatured) | 0.015 | 0.14 | 0.014 |

## 8. Worked Q<sub>10</sub> Temperature Coefficient Calculation
- Between 20 °C and 37 °C (ΔT = 17 °C):
  - **Q<sub>10</sub> = (v<sub>2</sub> / v<sub>1</sub>)<sup>10 / (T2 − T1)</sup> = (0.509 / 0.255)<sup>10 / 17</sup> = (1.996)<sup>0.588</sup> = 1.50** (consistent with enzymatic Q<sub>10</sub> ≈ 1.5–2.0).

## 9. Result / Report
Salivary α-amylase displayed a classic asymmetric bell-shaped temperature–activity profile with an **optimum temperature of 37 °C** (v = 0.509 µmol/min), minimal reversible slowing at 0 °C, and near-complete **irreversible thermal denaturation at 75 °C**.

## 10. Precautions & Sources of Error
- **Pre-Equilibrate Enzyme and Substrate Separately:** Mixing at room temperature before placing in the 75 °C bath lets the enzyme digest starch during warm-up, giving false residual OD.
- **Monitor Bath Thermometers Continuously:** Keep the 37 °C and 55 °C baths within ±1 °C.

## 11. Clinical & Pharmaceutical Relevance
- **Fever & Hyperthermia:** Core body temperatures &gt;41–42 °C denature critical CNS and metabolic enzymes, making antipyretic cooling a medical emergency.
- **Cold-Chain Biologics:** Vaccines, insulin, and therapeutic enzymes (alteplase, asparaginase) require **2–8 °C refrigeration** to prevent thermal unfolding while preserving reversible native structure.

## 12. High-Yield Viva Questions & Answers

<details>
<summary>1. Why does enzyme activity drop sharply above 55–60 °C?</summary>
High thermal energy breaks weak hydrogen bonds, salt bridges, and hydrophobic interactions maintaining the enzyme's tertiary structure, irreversibly destroying the active site (<strong>thermal denaturation</strong>).
</details>

<details>
<summary>2. If you warm the 0 °C tube back to 37 °C, does amylase activity return? What about cooling the 75 °C tube back to 37 °C?</summary>
Warming the <strong>0 °C tube restores full activity</strong> (cold only reduces kinetic energy reversibly). Cooling the <strong>75 °C tube does NOT restore activity</strong> because thermal denaturation is irreversible.
</details>

<details>
<summary>3. Define the temperature coefficient Q<sub>10</sub>.</summary>
Q<sub>10</sub> is the factor by which the rate of a reaction increases for every <strong>10 °C rise in temperature</strong> below the optimum (typically 1.5–2.0 for enzyme-catalyzed reactions).
</details>

<details>
<summary>4. Why are thermophilic enzymes like Taq polymerase stable at 95 °C?</summary>
Thermophilic proteins (from <em>Thermus aquaticus</em>) possess dense hydrophobic cores, extra salt bridges, and rigid proline-rich loops that resist thermal unfolding during PCR.
</details>

<details>
<summary>5. Which bonds are broken during thermal denaturation, and which remain intact?</summary>
Non-covalent bonds (<strong>hydrogen bonds, ionic bonds, hydrophobic interactions</strong>) break, while covalent <strong>peptide bonds</strong> (primary structure) remain intact.
</details>

<details>
<summary>6. Why is human salivary amylase's optimum temperature exactly ~37 °C?</summary>
Human enzymes evolved to maximize catalytic efficiency while remaining structurally stable at normal human physiological core body temperature (37 °C).
</details>

<details>
<summary>7. Why must enzyme and substrate be pre-incubated separately at 75 °C before mixing?</summary>
If mixed at room temperature first, significant starch hydrolysis occurs before the tube heats up to 75 °C, producing a false-positive maltose reading.
</details>

<details>
<summary>8. How does temperature affect K<sub>m</sub> and V<sub>max</sub>?</summary>
Below T<sub>opt</sub>, rising temperature primarily increases <strong>V<sub>max</sub></strong> (higher k<sub>cat</sub>); above T<sub>opt</sub>, active enzyme concentration [E]<sub>total</sub> falls due to denaturation, crashing V<sub>max</sub>.
</details>
