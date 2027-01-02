---
title: "BP608P DRC of Acetylcholine on Isolated Tissue (Simulated)"
description: "PCI B.Pharm Sem 6 BP608P manual: Graded Dose-Response Curve (DRC) of Acetylcholine on simulated isolated tissue, EC50, Emax, competitive antagonism diagram & 8 viva Q&As."
semester: 6
type: "Practical"
practicalType: "Pharmacology"
subjectCode: "BP608P"
subjectName: "Pharmacology III"
subject: "Pharmacology III"
cover: "/uploads/bp608p-drc-acetylcholine-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway**
> - **Aim:** To record the **graded Dose-Response Curve (DRC)** of **Acetylcholine (ACh)** on simulated **Isolated Frog Rectus Abdominis / Guinea Pig Ileum** and determine **EC<sub>50</sub>** and **E<sub>max</sub>**.
> - **Plot Shape:** Response (% E<sub>max</sub>) vs. **log<sub>10</sub>(Dose)** yields a classic **sigmoid (S-shaped) curve** with a linear middle segment (20%–80% response).
> - **Key Parameters:** **E<sub>max</sub>** = ceiling/maximal efficacy; **EC<sub>50</sub>** = concentration producing 50% of E<sub>max</sub> (measure of **potency**).
> - **Antagonism Shift:** A competitive antagonist (**Atropine** on ileum / **d-Tubocurarine** on rectus) shifts the DRC **parallel to the right** (↑ EC<sub>50</sub>, **unchanged E<sub>max</sub>**).

## 1. Aim

To record a **graded Dose-Response Curve (DRC)** of **Acetylcholine (ACh)** on a simulated isolated tissue preparation (Frog Rectus Abdominis / Guinea Pig Ileum) using CPCSEA-compliant software, determine **EC<sub>50</sub>** and **E<sub>max</sub>**, and demonstrate competitive antagonism.

## 2. Objectives

- To understand the **Student’s Organ Bath** assembly, physiological salt solutions (Frog Ringer’s / Tyrode’s), and isotonic frontal writing lever setup.
- To execute a standardized **dose-cycle protocol** (baseline → drug contact → washout → relaxation) using geometric doubling doses.
- To plot **% Maximal Response vs. log<sub>10</sub>(Dose)** and interpolate **EC<sub>50</sub>** and **pD<sub>2</sub> (−log EC<sub>50</sub>)**.
- To distinguish competitive vs. non-competitive antagonism from DRC shift patterns.

## 3. Apparatus & Simulated Reagents Required

| Category | Item | Specification / Purpose |
| :--- | :--- | :--- |
| **Simulation** | Ex-Pharm / Virtual Organ Bath Software | CPCSEA-approved pharmacology simulator |
| **Organ Bath** | Student’s Organ Bath (20 mL inner tube), Aerator | Temperature & O<sub>2</sub> control for tissue |
| **Recording** | Isotonic Frontal Writing Lever & Kymograph Drum | Records contraction height (mm) |
| **Agonist** | Acetylcholine Chloride (10 µg/mL & 100 µg/mL) | Cholinergic agonist (N<sub>M</sub> or M<sub>3</sub>) |
| **Antagonist** | Atropine (M<sub>3</sub> blocker) or d-Tubocurarine (N<sub>M</sub>) | Competitive antagonist shift demonstration |
| **Physiological Soln.** | Frog Ringer’s (RT) or Tyrode’s Solution (37°C) | Maintains tissue viability & ionic balance |

## 4. Theory, Principle & Receptor-Occupancy Law

According to **Clark’s Receptor Occupancy Theory**, the pharmacological response (*E*) is proportional to the fraction of receptors occupied by the agonist:

> **E = (E<sub>max</sub> × [D]) ÷ (EC<sub>50</sub> + [D])**

- Plotting response vs. arithmetic dose yields a **rectangular hyperbola**; plotting response vs. **log<sub>10</sub>(Dose)** transforms it into a **sigmoid curve** whose middle section (20%–80%) is nearly linear—ideal for bioassays (3-point/4-point matching bioassay).
- **Competitive Antagonist** (e.g., Atropine vs. ACh on Guinea Pig Ileum): Competes reversibly for the same orthosteric receptor site, producing a **parallel rightward shift** (EC<sub>50</sub> increases, **E<sub>max</sub> stays identical**).
- **Non-Competitive Antagonist:** Depresses **E<sub>max</sub>** (insurmountable blockade) with minimal change in EC<sub>50</sub>.

## 5. Labeled Apparatus Diagram (For Practical Record)

*Draw this semi-log Sigmoid DRC (Agonist alone vs. + Competitive Antagonist) and Organ Bath schematic on the blank (left-hand) page of your practical record book.*

<div class="bc-diagram-card">
<svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Semi-Log Dose Response Curve of Acetylcholine with Competitive Antagonist Shift">
  <rect x="0" y="0" width="820" height="460" rx="12" fill="#FFFFFF"/>
  <text x="32" y="34" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="15" font-weight="700" fill="#0F172A" letter-spacing="0.4">FIG.: GRADED LOG DOSE-RESPONSE CURVE (DRC) OF ACETYLCHOLINE &amp; COMPETITIVE SHIFT</text>
  <line x1="32" y1="48" x2="788" y2="48" stroke="#CBD5E1" stroke-width="1.2"/>
  <!-- Graph Axes -->
  <line x1="104" y1="358" x2="626" y2="358" stroke="#1E293B" stroke-width="2.2"/>
  <line x1="104" y1="84" x2="104" y2="358" stroke="#1E293B" stroke-width="2.2"/>
  <!-- Horizontal Grid Lines (0%, 50%, 100%) -->
  <line x1="104" y1="108" x2="620" y2="108" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="5,4"/>
  <line x1="104" y1="233" x2="620" y2="233" stroke="#BE123C" stroke-width="1.2" stroke-dasharray="5,4"/>
  <!-- Y-Axis Labels -->
  <text x="94" y="112" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">100%</text>
  <text x="94" y="237" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#BE123C">50%</text>
  <text x="94" y="362" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">0%</text>
  <text x="44" y="224" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="12" font-weight="700" fill="#334155" transform="rotate(-90 44 224)">% Maximal Response (E / Emax)</text>
  <!-- X-Axis Ticks -->
  <text x="156" y="376" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#475569">0.1</text>
  <text x="236" y="376" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#475569">0.4</text>
  <text x="316" y="376" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#475569">1.6</text>
  <text x="396" y="376" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#475569">6.4</text>
  <text x="476" y="376" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#475569">25.6</text>
  <text x="556" y="376" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#475569">100</text>
  <text x="364" y="396" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="12" font-weight="700" fill="#334155">Log₁₀ Dose of Acetylcholine (µg in 20 mL Organ Bath)</text>
  <!-- Sigmoid Curve 1: ACh Alone (Blue) -->
  <path d="M 124 352 C 188 350 220 330 258 233 C 296 136 332 110 420 108 L 580 108" fill="none" stroke="#2563EB" stroke-width="3"/>
  <circle cx="258" cy="233" r="5" fill="#2563EB"/>
  <line x1="258" y1="233" x2="258" y2="358" stroke="#2563EB" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="258" y="346" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">EC₅₀</text>
  <!-- Sigmoid Curve 2: ACh + Competitive Antagonist (Rose) -->
  <path d="M 244 352 C 308 350 340 330 378 233 C 416 136 452 110 540 108 L 610 108" fill="none" stroke="#BE123C" stroke-width="3" stroke-dasharray="8,4"/>
  <circle cx="378" cy="233" r="5" fill="#BE123C"/>
  <line x1="378" y1="233" x2="378" y2="358" stroke="#BE123C" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="378" y="346" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="700" fill="#BE123C">EC₅₀'</text>
  <!-- Rightward Shift Arrow -->
  <line x1="274" y1="214" x2="360" y2="214" stroke="#0F766E" stroke-width="2"/>
  <polygon points="360,209 370,214 360,219" fill="#0F766E"/>
  <text x="318" y="204" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="700" fill="#0F766E">Parallel Shift</text>
  <!-- Right Legend & Key Callouts -->
  <rect x="642" y="96" width="152" height="106" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
  <line x1="654" y1="118" x2="682" y2="118" stroke="#2563EB" stroke-width="3"/>
  <text x="688" y="122" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#1D4ED8">ACh Alone</text>
  <line x1="654" y1="146" x2="682" y2="146" stroke="#BE123C" stroke-width="3" stroke-dasharray="6,3"/>
  <text x="688" y="150" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#BE123C">+ Antagonist</text>
  <text x="654" y="176" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" font-weight="600" fill="#0F172A">Emax: Unchanged</text>
  <text x="654" y="192" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" font-weight="600" fill="#0F172A">EC₅₀: Increases</text>
  <rect x="642" y="220" width="152" height="92" rx="8" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.2"/>
  <text x="654" y="242" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#1D4ED8">Dose Cycle (3 min)</text>
  <text x="654" y="260" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#334155">• 30s Baseline</text>
  <text x="654" y="276" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#334155">• 90s ACh Contact</text>
  <text x="654" y="292" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#334155">• 3× Washout + Rest</text>
  <line x1="32" y1="414" x2="788" y2="414" stroke="#E2E8F0" stroke-width="1.2"/>
  <text x="410" y="438" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="12.5" font-weight="600" fill="#334155">Clark's Equation: E = (Emax · [D]) / (EC₅₀ + [D])   |   pD₂ = −log₁₀(EC₅₀)   |   Schild Plot → pA₂</text>
</svg>
</div>

## 6. Procedure (Simulated DRC Protocol)

1. Open **Ex-Pharm → DRC of Acetylcholine (Frog Rectus Abdominis / Guinea Pig Ileum)** and allow the tissue to stabilize for 30 simulated minutes under constant aeration (1 g resting tension).
2. Record a **30-second baseline** on the kymograph drum.
3. Add the lowest geometric dose of **ACh (0.1 µg)** to the 20 mL organ bath and record contraction for **90 seconds** (contact time).
4. Stop drum, drain bath, and wash tissue **3 times** with fresh physiological salt solution; allow relaxation back to baseline (3–5 min total cycle).
5. Repeat with geometric doubling doses (**0.2, 0.4, 0.8, 1.6, 3.2, 6.4, 12.8 µg**) until two consecutive doses produce identical ceiling height (**E<sub>max</sub>**).
6. Repeat the graded DRC in the presence of a fixed concentration of competitive antagonist (**Atropine 0.01 µg/mL** or **d-Tubocurarine**) and plot both curves on semi-log graph paper.

## 7. Observations (Sample Simulated DRC Data)

| Dose of ACh (µg) | log<sub>10</sub>(Dose) | Response Height (mm) | % Maximal Response (% E<sub>max</sub>) |
| :---: | :---: | :---: | :---: |
| **0.1** | −1.00 | 4 mm | 8.0% |
| **0.2** | −0.70 | 10 mm | 20.0% |
| **0.4** | −0.40 | 18 mm | 36.0% |
| **0.8** | −0.10 | **25 mm** | **50.0% (EC<sub>50</sub>)** |
| **1.6** | +0.20 | 36 mm | 72.0% |
| **3.2** | +0.51 | 45 mm | 90.0% |
| **6.4** | +0.81 | **50 mm** | **100.0% (E<sub>max</sub>)** |
| **12.8** | +1.11 | **50 mm** | **100.0% (Ceiling)** |

## 8. Calculations

- **% Maximal Response:** `(Response Height ÷ Emax) × 100` (e.g., at 0.8 µg: `(25 ÷ 50) × 100 = 50.0%`)
- **EC<sub>50</sub> (from graph):** **0.80 µg** in 20 mL bath = **0.04 µg/mL**
- **Dose Ratio (DR) with Antagonist (if EC<sub>50</sub>′ = 3.20 µg):**
  > **DR = EC<sub>50</sub>′ ÷ EC<sub>50</sub> = 3.20 ÷ 0.80 = 4.0**

## 9. Result / Report

A classic sigmoid **graded log Dose-Response Curve** of Acetylcholine was obtained with **E<sub>max</sub> = 50 mm** and **EC<sub>50</sub> = 0.80 µg** (0.04 µg/mL). Addition of a competitive antagonist shifted the DRC parallel to the right (DR = 4.0) without depressing E<sub>max</sub>.

## 10. Precautions & Sources of Error

- **Maintain uniform dose cycle:** Inconsistent contact or washout times cause receptor desensitization (tachyphylaxis).
- **Use geometric (doubling) doses:** Equal spacing on a log scale produces a smooth sigmoid curve.
- **Avoid air bubbles on tissue:** Gentle aeration keeps tissue oxygenated without mechanically jerking the lever.

## 11. Pharmacological & Bioassay Applications

Graded DRCs are the foundation of **matching, bracketing, 3-point, and 4-point bioassays**, potency comparison (EC<sub>50</sub> / pD<sub>2</sub>), and quantifying competitive antagonist affinity (**Schild pA<sub>2</sub> value**).

## 12. Viva Voce Questions & Answers (8 High-Yield Q&As)

<details>
<summary><strong>1. Why is response plotted against log(Dose) instead of arithmetic Dose?</strong></summary>
<p>Log-dose plotting compresses a wide dose range onto one graph, converts the hyperbola into a symmetrical <strong>sigmoid curve</strong> with a linear 20%–80% region, and makes parallel shifts by competitive antagonists visually obvious.</p>
</details>

<details>
<summary><strong>2. What is the difference between Potency and Efficacy?</strong></summary>
<p><strong>Potency</strong> (measured by lower EC<sub>50</sub>) is the dose required to produce a given effect; <strong>Efficacy</strong> (measured by higher E<sub>max</sub>) is the maximum ceiling response a drug can produce regardless of dose.</p>
</details>

<details>
<summary><strong>3. Which receptor mediates ACh contraction in Frog Rectus Abdominis vs. Guinea Pig Ileum?</strong></summary>
<p>Frog Rectus Abdominis (skeletal muscle): <strong>N<sub>M</sub> nicotinic receptors</strong> (blocked by d-tubocurarine). Guinea Pig Ileum (smooth muscle): <strong>M<sub>3</sub> muscarinic receptors</strong> (blocked by atropine).</p>
</details>

<details>
<summary><strong>4. How does a non-competitive antagonist alter the DRC compared to a competitive antagonist?</strong></summary>
<p>A <strong>competitive antagonist</strong> shifts the curve parallel to the right with <strong>unchanged E<sub>max</sub></strong>; a <strong>non-competitive antagonist</strong> lowers the slope and <strong>depresses E<sub>max</sub></strong> (insurmountable).</p>
</details>

<details>
<summary><strong>5. What is pD<sub>2</sub> and pA<sub>2</sub>?</strong></summary>
<p><strong>pD<sub>2</sub> = −log<sub>10</sub>(EC<sub>50</sub>)</strong> measures agonist potency; <strong>pA<sub>2</sub></strong> is the negative log molar concentration of a competitive antagonist that requires doubling the agonist dose (Dose Ratio = 2) to achieve the same response.</p>
</details>

<details>
<summary><strong>6. Why is Tyrode’s solution used for Guinea Pig Ileum?</strong></summary>
<p>Tyrode’s contains glucose (energy source), MgCl<sub>2</sub> (reduces spontaneous peristaltic contractions), and NaHCO<sub>3</sub> buffer at 37°C to keep mammalian smooth muscle stable.</p>
</details>

<details>
<summary><strong>7. Why does Frog Rectus Abdominis need a slower 90-second contact time than Guinea Pig Ileum (30 s)?</strong></summary>
<p>Frog rectus abdominis is a slow-contracting tonic amphibian skeletal muscle that takes longer to reach peak contraction and relax fully after washing.</p>
</details>

<details>
<summary><strong>8. What is a ceiling effect (E<sub>max</sub>)?</strong></summary>
<p>The plateau phase where further increases in agonist dose produce no additional increase in response because all functional receptors (or downstream effectors) are saturated.</p>
</details>
