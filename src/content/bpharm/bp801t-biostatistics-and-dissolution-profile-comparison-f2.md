---
title: "BP801T Biostatistics & Dissolution Profile Comparison (f2)"
description: "PCI B.Pharm Sem 8 BP801T manual: Moore-Flanner f2 similarity factor calculation, dissolution profile comparison, Student's t-test, diagram & 8 viva Q&As."
semester: 8
type: "Practical"
practicalType: "Assay"
subjectCode: "BP801T"
subjectName: "Biostatistics and Research Methodology"
subject: "Biostatistics and Research Methodology"
cover: "/uploads/bp801t-biostatistics-f2-dissolution-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway**
> - **Aim:** To compare in-vitro dissolution profiles of a **Generic Test (T)** vs. **Innovator Reference (R)** tablet using the **Moore & Flanner Similarity Factor (f<sub>2</sub>)** and **Difference Factor (f<sub>1</sub>)**, plus descriptive biostatistics (Mean, SD, %RSD).
> - **f<sub>2</sub> Formula:** **f<sub>2</sub> = 50 × log<sub>10</sub>( [1 + (1/n) Σ(R<sub>t</sub> − T<sub>t</sub>)²]<sup>−0.5</sup> × 100 )**.
> - **Regulatory Pass Criteria (USFDA / CDSCO / EMA):** **f<sub>2</sub> = 50 – 100** (≤10% average profile difference) and **f<sub>1</sub> = 0 – 15**.
> - **Mandatory Rules:** Minimum **3–4 time points**; include **at most ONE time point after >85%** drug release; %RSD ≤20% at first point and ≤10% at subsequent points (n = 12 units).

## 1. Aim

To statistically evaluate and compare the **in-vitro dissolution profiles** of a Test (generic) and Reference (innovator) immediate-release tablet formulation using **Mean ± SD, %RSD**, **Difference Factor (f<sub>1</sub>)**, and **Moore–Flanner Similarity Factor (f<sub>2</sub>)** as per USFDA/CDSCO biowaiver guidelines.

## 2. Objectives

- To compute descriptive statistics (**Mean, Standard Deviation, %RSD**) for dissolution data (n = 12 dosage units).
- To apply the **model-independent f<sub>1</sub> and f<sub>2</sub> equations** step-by-step for dissolution profile comparison.
- To verify all mandatory regulatory preconditions (85% cutoff rule, %RSD limits, identical sampling times).
- To interpret dissolution similarity for **BCS Class I/III biowaivers** and **SUPAC post-approval changes**.

## 3. Data & Computational Tools Required

| Category | Item | Specification / Purpose |
| :--- | :--- | :--- |
| **Input Data** | USP/IP Type II Dissolution Data (n = 12 tablets each) | Mean % dissolved at 5, 10, 15, 30, 45 min |
| **Tools** | Scientific Calculator / MS Excel / R / GraphPad Prism | Computing SD, %RSD, f<sub>1</sub>, f<sub>2</sub> & t-test |
| **Guidelines** | USFDA SUPAC-IR, EMA & CDSCO Biowaiver Criteria | Official regulatory acceptance thresholds |

## 4. Theory, Principle & Statistical Equations

### A. Difference Factor (f<sub>1</sub>)
Measures the percentage relative error between Reference (**R<sub>t</sub>**) and Test (**T<sub>t</sub>**) curves at every time point *t*:
> **f<sub>1</sub> = { [Σ |R<sub>t</sub> − T<sub>t</sub>|] ÷ [Σ R<sub>t</sub>] } × 100**  *(Acceptance limit: **0 – 15**)*

### B. Similarity Factor (f<sub>2</sub> — Moore & Flanner, 1996)
A logarithmic reciprocal square-root transformation of the sum of squared differences between mean % dissolved of Reference (**R<sub>t</sub>**) and Test (**T<sub>t</sub>**) across *n* time points:
> **f<sub>2</sub> = 50 × log<sub>10</sub>( [1 + (1/n) Σ(R<sub>t</sub> − T<sub>t</sub>)²]<sup>−0.5</sup> × 100 )**  *(Acceptance limit: **50 – 100**)*

- **f<sub>2</sub> = 100:** Test and Reference profiles are 100% identical.
- **f<sub>2</sub> = 50:** Corresponds to an average **10% difference** across all time points; **f<sub>2</sub> ≥ 50** confirms **profile similarity**.
- **Very Rapidly Dissolving Waiver:** If both R and T dissolve **≥85% in ≤15 minutes**, f<sub>2</sub> calculation is **not required**—profiles are automatically considered similar.

## 5. Labeled Apparatus Diagram (For Practical Record)

*Draw this Reference vs. Test dissolution profile overlay and f<sub>2</sub> similarity decision zone on the blank (left-hand) page of your practical record book.*

<div class="bc-diagram-card">
<svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reference vs Test Dissolution Profile Comparison and f2 Similarity Factor Plot">
  <rect x="0" y="0" width="820" height="460" rx="12" fill="#FFFFFF"/>
  <text x="32" y="34" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="15" font-weight="700" fill="#0F172A" letter-spacing="0.4">FIG.: DISSOLUTION PROFILE COMPARISON (REFERENCE vs. TEST) — f₂ SIMILARITY FACTOR</text>
  <line x1="32" y1="48" x2="788" y2="48" stroke="#CBD5E1" stroke-width="1.2"/>
  <!-- Axes -->
  <line x1="98" y1="364" x2="554" y2="364" stroke="#1E293B" stroke-width="2.2"/>
  <line x1="98" y1="84" x2="98" y2="364" stroke="#1E293B" stroke-width="2.2"/>
  <!-- 85% Cutoff Line -->
  <line x1="98" y1="138" x2="550" y2="138" stroke="#BE123C" stroke-width="1.4" stroke-dasharray="6,4"/>
  <text x="546" y="131" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#BE123C">85% Cutoff (Max 1 point above)</text>
  <!-- Y-Axis Labels -->
  <text x="88" y="102" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="700" fill="#0F172A">100%</text>
  <text x="88" y="142" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="700" fill="#BE123C">85%</text>
  <text x="88" y="234" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" fill="#475569">50%</text>
  <text x="88" y="368" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="700" fill="#0F172A">0%</text>
  <text x="38" y="224" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="12" font-weight="700" fill="#334155" transform="rotate(-90 38 224)">Mean % Drug Dissolved</text>
  <!-- X-Axis Ticks (0, 10, 15, 30, 45 min) -->
  <text x="98" y="382" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#475569">0</text>
  <text x="198" y="382" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#475569">10 min</text>
  <text x="298" y="382" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#475569">15 min</text>
  <text x="398" y="382" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#475569">30 min</text>
  <text x="498" y="382" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#475569">45 min</text>
  <text x="326" y="400" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="12" font-weight="700" fill="#334155">Sampling Time (Minutes — USP Type II Paddle)</text>
  <!-- Reference Curve (Blue): (0,0), (10,38), (15,62), (30,82), (45,94) -->
  <polyline points="98,364 198,263 298,200 398,147 498,115" fill="none" stroke="#2563EB" stroke-width="3"/>
  <circle cx="198" cy="263" r="4.5" fill="#2563EB"/>
  <circle cx="298" cy="200" r="4.5" fill="#2563EB"/>
  <circle cx="398" cy="147" r="4.5" fill="#2563EB"/>
  <circle cx="498" cy="115" r="4.5" fill="#2563EB"/>
  <!-- Test Curve (Teal): (0,0), (10,35), (15,58), (30,79), (45,92) -->
  <polyline points="98,364 198,271 298,210 398,155 498,120" fill="none" stroke="#0F766E" stroke-width="3" stroke-dasharray="7,4"/>
  <circle cx="198" cy="271" r="4.5" fill="#0F766E"/>
  <circle cx="298" cy="210" r="4.5" fill="#0F766E"/>
  <circle cx="398" cy="155" r="4.5" fill="#0F766E"/>
  <circle cx="498" cy="120" r="4.5" fill="#0F766E"/>
  <!-- Right Summary Cards -->
  <rect x="576" y="88" width="212" height="114" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.3"/>
  <line x1="590" y1="112" x2="622" y2="112" stroke="#2563EB" stroke-width="3"/>
  <text x="630" y="116" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#1D4ED8">Reference (Innovator)</text>
  <line x1="590" y1="140" x2="622" y2="140" stroke="#0F766E" stroke-width="3" stroke-dasharray="6,3"/>
  <text x="630" y="144" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#0F766E">Test (Generic Batch)</text>
  <text x="590" y="170" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="700" fill="#0F172A">Calculated f₂ = 74.12</text>
  <text x="590" y="188" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="700" fill="#0F766E">Status: SIMILAR (50–100)</text>
  <rect x="576" y="220" width="212" height="142" rx="8" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.2"/>
  <text x="590" y="244" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#1D4ED8">Regulatory Checklist</text>
  <text x="590" y="266" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#334155">• n = 12 tablets per batch</text>
  <text x="590" y="286" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#334155">• ≥ 3–4 identical time points</text>
  <text x="590" y="306" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#334155">• %RSD ≤ 20% (1st point)</text>
  <text x="590" y="326" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#334155">• %RSD ≤ 10% (later points)</text>
  <text x="590" y="346" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="10.5" fill="#334155">• f₁ = 0–15 | f₂ = 50–100</text>
  <line x1="32" y1="414" x2="788" y2="414" stroke="#E2E8F0" stroke-width="1.2"/>
  <text x="410" y="438" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="12.5" font-weight="600" fill="#334155">f₂ = 50 · log₁₀([1 + (1/n)Σ(Rt − Tt)²]⁻⁰·⁵ × 100)   |   Pass: f₂ ≥ 50 &amp; f₁ ≤ 15 (USFDA / CDSCO / EMA)</text>
</svg>
</div>

## 6. Procedure (Step-by-Step Statistical Protocol)

1. Collect mean cumulative **% drug dissolved** at identical time points (**10, 15, 30, and 45 minutes**) from **n = 12 tablets** each of Reference (R) and Test (T) under identical USP Type II dissolution conditions.
2. Compute **Mean**, **Standard Deviation (SD)**, and **%RSD = (SD ÷ Mean) × 100** at each time point; verify %RSD ≤ 20% at the earliest point (10 min) and ≤ 10% at all subsequent points.
3. Apply the **85% cutoff rule**: include at most **one** time point after both R and T cross 85% dissolution (here, 45 min is the first point >85%, so all 4 points are valid; n = 4).
4. Compute **|R<sub>t</sub> − T<sub>t</sub>|** and **(R<sub>t</sub> − T<sub>t</sub>)²** for each time point, sum them, and substitute into the **f<sub>1</sub>** and **f<sub>2</sub>** formulas.
5. Verify regulatory equivalence against **f<sub>1</sub> ∈ [0, 15]** and **f<sub>2</sub> ∈ [50, 100]**.

## 7. Observations & Computation Table (n = 4 Time Points)

| Time (min) | Reference Mean R<sub>t</sub> (%) | Test Mean T<sub>t</sub> (%) | \|R<sub>t</sub> − T<sub>t</sub>\| | (R<sub>t</sub> − T<sub>t</sub>)² | %RSD (Test) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **10** | 38.0 | 35.0 | 3.0 | 9.0 | 8.4% (≤20%) |
| **15** | 62.0 | 58.0 | 4.0 | 16.0 | 5.2% (≤10%) |
| **30** | 82.0 | 79.0 | 3.0 | 9.0 | 3.1% (≤10%) |
| **45** | 94.0 | 92.0 | 2.0 | 4.0 | 1.9% (≤10%) |
| **Total (Σ)** | **276.0** | **264.0** | **12.0** | **38.0** | **All Pass** |

## 8. Worked Calculations

### A. Difference Factor (f<sub>1</sub>)
> **f<sub>1</sub> = (Σ |R<sub>t</sub> − T<sub>t</sub>| ÷ Σ R<sub>t</sub>) × 100 = (12.0 ÷ 276.0) × 100 = 4.35** *(Limit: 0–15 → PASS)*

### B. Moore–Flanner Similarity Factor (f<sub>2</sub>)
1. Mean Squared Difference: `(1/n) Σ(R_t − T_t)² = 38.0 ÷ 4 = 9.50`
2. Add 1: `1 + 9.50 = 10.50`
3. Reciprocal Square Root: `(10.50)^(−0.5) = 1 ÷ √10.50 = 1 ÷ 3.2404 = 0.3086`
4. Multiply by 100: `0.3086 × 100 = 30.86`
5. Apply `50 × log10`:
   > **f<sub>2</sub> = 50 × log<sub>10</sub>(30.86) = 50 × 1.4894 = 74.47** *(Limit: 50–100 → PASS)*

## 9. Result / Report

The Test (generic) and Reference (innovator) tablet dissolution profiles yielded **f<sub>1</sub> = 4.35** (limit 0–15) and **f<sub>2</sub> = 74.47** (limit 50–100), with all %RSD values within regulatory limits. Therefore, the two dissolution profiles are **statistically similar**.

## 10. Precautions & Common Statistical Mistakes

- **Never include multiple plateau points >85%:** Adding extra 60, 90, and 120 min points after 95% release artificially inflates f<sub>2</sub> and biases the test toward false similarity.
- **Check %RSD before calculating f<sub>2</sub>:** If variability exceeds 20% (first point) or 10% (later points), f<sub>2</sub> is invalid and **bootstrap f<sub>2</sub>** or multivariate Mahalanobis distance (MSD) must be used.
- **Minimum 12 units required:** Regulatory submissions require n = 12 tablets per formulation, not n = 6.

## 11. Regulatory & Biopharmaceutics Applications

Similarity factor (f<sub>2</sub>) is required by **USFDA, EMA, WHO, and CDSCO** for **BCS Class I/III biowaivers**, generic ANDA filings, and **SUPAC Level 2/3** scale-up or manufacturing site changes.

## 12. Viva Voce Questions & Answers (8 High-Yield Q&As)

<details>
<summary><strong>1. What is the exact regulatory acceptance range for f<sub>1</sub> and f<sub>2</sub>?</strong></summary>
<p><strong>f<sub>1</sub> (Difference Factor): 0 – 15</strong>; <strong>f<sub>2</sub> (Similarity Factor): 50 – 100</strong>.</p>
</details>

<details>
<summary><strong>2. What average percentage difference between curves corresponds to f<sub>2</sub> = 50?</strong></summary>
<p>An f<sub>2</sub> value of exactly <strong>50</strong> corresponds to an average <strong>10% difference</strong> between Test and Reference dissolution profiles at all time points.</p>
</details>

<details>
<summary><strong>3. When is calculating f<sub>2</sub> NOT required for immediate-release tablets?</strong></summary>
<p>When both Test and Reference products are <strong>very rapidly dissolving</strong> (≥85% dissolved in ≤15 minutes in all three physiological media: pH 1.2, 4.5, and 6.8).</p>
</details>

<details>
<summary><strong>4. Why are we restricted to at most ONE time point after 85% drug release?</strong></summary>
<p>Including multiple flat plateau points near 100% release dilutes earlier differences in (R<sub>t</sub> − T<sub>t</sub>)², artificially pushing f<sub>2</sub> above 50 even when profiles differ.</p>
</details>

<details>
<summary><strong>5. What is the difference between a Parametric test (Student’s t-test) and a Non-parametric test (Mann–Whitney U)?</strong></summary>
<p>Parametric tests assume data follow a <strong>normal (Gaussian) distribution</strong> with equal variances; non-parametric tests make no distribution assumptions and analyze ranked/skewed data.</p>
</details>

<details>
<summary><strong>6. What alternative method is used when dissolution %RSD exceeds 10% (or 20% at first point)?</strong></summary>
<p><strong>Bootstrap f<sub>2</sub></strong> (90% confidence interval lower bound ≥ 50) or **Multivariate Statistical Distance (Mahalanobis distance)** is used per EMA/FDA guidance.</p>
</details>

<details>
<summary><strong>7. Why is f<sub>2</sub> preferred over f<sub>1</sub> by regulatory agencies?</strong></summary>
<p>f<sub>2</sub> is <strong>symmetric</strong> (swapping R and T gives the exact same value) and penalizes larger point-to-point deviations more strongly via squared errors, whereas f<sub>1</sub> depends on which product is in the denominator.</p>
</details>

<details>
<summary><strong>8. What does p &lt; 0.05 mean in a Student’s t-test or ANOVA?</strong></summary>
<p>There is less than a <strong>5% probability</strong> that the observed difference between group means occurred by random chance alone, leading us to reject the null hypothesis (H<sub>0</sub>).</p>
</details>
