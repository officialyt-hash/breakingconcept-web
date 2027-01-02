---
title: "First-Pass Metabolism, Bioavailability & Phase I vs Phase II Reactions"
description: "Master pharmacokinetics for B.Pharm & GPAT: first-pass effect, absolute vs relative bioavailability (F), Phase I vs Phase II biotransformation, and 5 MCQs."
category: "Body & Reactions"
pubDate: 2027-01-02
---

> **Quick Exam Takeaway Box**
> - **First-Pass (Presystemic) Metabolism:** Oral drugs absorbed from the GI tract enter the **hepatic portal vein** and pass through the **gut wall (CYP3A4 / P-gp)** and **liver** *before* reaching systemic circulation—slashing oral bioavailability (**F**) of high-extraction drugs (**Nitroglycerin, Lidocaine, Propranolol, Morphine, Verapamil**).
> - **Bioavailability Equations (GPAT Math Core):**
>   - **Absolute Bioavailability:** F = (AUC_oral / AUC_IV) × (Dose_IV / Dose_oral) — IV route always has **F = 1.0 (100%)**.
>   - **Extraction Ratio Link:** F = F_a × F_g × (1 − E_H), where **E_H** is the hepatic extraction ratio.
> - **Phase I vs Phase II Rule:** **Phase I (Functionalization)** introduces/unmasks polar groups (**−OH, −NH₂, −SH, −COOH**) via oxidation, reduction, or hydrolysis (often CYP450). **Phase II (Conjugation)** attaches large endogenous polar molecules (**Glucuronic acid, Sulfate, Glutathione, Acetyl, Methyl, Glycine**) to make metabolites water-soluble for renal/biliary excretion.
> - **Only Microsomal Phase II Reaction:** **Glucuronidation (UGT)** is the *only* major Phase II enzyme located in the **microsomes (smooth ER)**—all other Phase II enzymes (sulfation, acetylation, methylation, GSH conjugation) are primarily **cytosolic/mitochondrial**.

## Core Principle: Presystemic Clearance, Bioavailability & Biotransformation

When a patient swallows a tablet, only a fraction of the administered dose survives disintegration, dissolution, gut-wall efflux, and hepatic portal transit to reach the systemic arterial blood intact. That surviving fraction is **oral bioavailability (F)**.

### 1. Three Sequential Barriers Behind First-Pass Effect
1. **Gut Lumen & Acid/Enzymatic Degradation:** Gastric HCl destroys **Penicillin G** and **Erythromycin base**; digestive proteases destroy peptide drugs like **Insulin** and **Oxytocin**.
2. **Intestinal Epithelium (Enterocyte CYP3A4 + P-Glycoprotein):** Enterocytes express abundant **CYP3A4** and the ATP-dependent efflux pump **P-glycoprotein (P-gp / ABCB1)**, which actively pumps absorbed drugs (Digoxin, Cyclosporine, Tacrolimus) back into the gut lumen.
3. **Hepatic Portal First-Pass Extraction (Liver):** Venous blood from the stomach, small intestine, and upper rectum drains via the **hepatic portal vein** straight into the liver. High-extraction drugs (**E_H > 0.7**, such as **Nitroglycerin, Lidocaine, Propranolol, Morphine, Sumatriptan**) lose 70–95% of an oral dose on their very first pass through hepatocytes.

### 2. Routes That Bypass First-Pass Metabolism
- **Intravenous (IV):** Enters systemic venous circulation directly (**F = 100%**).
- **Sublingual / Buccal:** Drains via **superior vena cava** directly into systemic circulation (e.g., **Sublingual Nitroglycerin** acts in 1–3 minutes!).
- **Transdermal / Inhalation / Intramuscular / Subcutaneous:** Bypass the portal vein entirely (e.g., Fentanyl patch, Salbutamol inhaler).
- **Rectal (Partial Bypass — ~50%):** The **lower and middle rectal veins** drain into the inferior vena cava (bypassing the liver), whereas the **superior rectal vein** drains into the portal vein (undergoing first-pass)—hence rectal bioavailability is roughly **50% bypassed**.

### 3. Phase I (Functionalization) vs Phase II (Conjugation) Biotransformation
- **Phase I Reactions:** Add or unmask a chemically reactive functional handle (`−OH`, `−NH₂`, `−COOH`, `−SH`) via **Oxidation** (CYP450, MAO, Alcohol/Aldehyde Dehydrogenase, Xanthine Oxidase), **Reduction** (Azo/Nitro reduction), or **Hydrolysis** (Esterases, Amidases). Products may be **inactive, still active (Diazepam → Oxazepam), or activated from prodrugs (Enalapril → Enalaprilat)**.
- **Phase II Reactions:** Covalently link a bulky, ionized endogenous group to the Phase I handle (or directly to the parent drug if it already has an `−OH`/`−NH₂` group, like **Morphine** or **Paracetamol**). Almost always **terminates pharmacological activity**—with one famous exception: **Morphine-6-glucuronide** is *more* potent than Morphine itself!

## Pharmacokinetics & Biotransformation Comparison Tables

### Table 1: High First-Pass Drugs & Clinical Route Workarounds (GPAT Exam Favorites)

| Drug | Hepatic Extraction (E_H) | Oral Bioavailability (F) | Why Oral Fails / Clinical Workaround |
|---|---|---|---|
| **Nitroglycerin** | > 0.90 (Very High) | < 10% | Give **Sublingual** or **Transdermal patch** to bypass liver |
| **Lidocaine** | ~0.70 – 0.80 | ~30% (toxic metabolites) | Give **IV** for arrhythmias or local infiltration (never oral) |
| **Propranolol** | ~0.70 – 0.75 | ~25% (saturable) | Oral dose (~40–80 mg) is **10× higher** than IV dose (~1–3 mg) |
| **Morphine** | ~0.70 | ~25 – 30% | Oral dose is **3× higher** than IV/IM dose for equal analgesia |
| **Verapamil** | ~0.80 | ~20% | Extensive stereoselective hepatic CYP3A4 first-pass |
| **Insulin** | Gut proteolysis | 0% | Destroyed by GI peptidases; give **SC / IV** |

### Table 2: Phase II Conjugation Reactions — Cofactors, Enzymes & Clinical Traps

| Phase II Reaction | Transferase Enzyme | Active Endogenous Cofactor | Classic Drug Substrates | High-Yield Clinical / GPAT Trap |
|---|---|---|---|---|
| **Glucuronidation** | **UGT** (Microsomal / ER) | **UDPGA** (UDP-glucuronic acid) | Morphine, Paracetamol, Chloramphenicol, Bilirubin | **Deficient in neonates → Gray Baby Syndrome** (Chloramphenicol) |
| **Sulfation** | **SULT** (Cytosolic) | **PAPS** (3'-Phosphoadenosine-5'-phosphosulfate) | Paracetamol, Salbutamol, Minoxidil, Methyldopa | Low capacity (saturates easily); **Minoxidil sulfate is ACTIVE** |
| **Acetylation** | **NAT2** (Cytosolic) | **Acetyl-CoA** | **SHIPP:** Sulfonamides, Hydralazine, Isoniazid, Procainamide, Phenelzine | **Slow acetylators** → Drug-induced Lupus (SLE) & INH neuropathy |
| **Glutathione (GSH)** | **GST** (Cytosolic) | **Glutathione** (Glu-Cys-Gly) | **NAPQI** (Paracetamol), Busulfan, Cisplatin | Detoxifies reactive electrophiles → excreted as **mercapturic acids** |
| **Methylation** | **COMT / TPMT** (Cytosolic) | **SAM** (*S*-Adenosylmethionine) | Catecholamines, **6-MP / Azathioprine (TPMT)** | **Does NOT increase water solubility!** TPMT deficiency → myelotoxicity |
| **Amino Acid** | Acyl-CoA synthetase (Mito.) | **Glycine** / Glutamine | Salicylic acid (→ Salicyluric acid), Benzoic acid | Salicylate conjugation saturates early → zero-order toxicity |

## Clinical & GPAT Traps

- **Phase II Can Happen BEFORE Phase I (Order Trap):** Textbooks call them "Phase I" and "Phase II," but drugs that already carry a free `−OH`, `−NH₂`, or `−COOH` group (**Paracetamol, Morphine, Isoniazid, Lorazepam**) undergo **Phase II conjugation directly** without needing Phase I! Furthermore, **Isoniazid** undergoes **Phase II acetylation FIRST**, followed by **Phase I hydrolysis** to toxic hydrazine.
- **Active Phase II Metabolites (Two Classic Exceptions):** While Phase II almost always *inactivates* drugs, remember the two GPAT favorites that stay/become **ACTIVE**: (1) **Morphine-6-glucuronide** (potent μ-opioid agonist that accumulates in renal failure!) and (2) **Minoxidil-N-O-sulfate** (the actual active K⁺-channel opener for hypertension & hair growth).
- **Acetylation & Methylation Solubility Trap:** Unlike glucuronidation and sulfation, **acetylation and methylation do NOT significantly increase water solubility**—in fact, acetylated **Sulfonamides** are *less* soluble in acidic urine, causing **crystalluria**!
- **Elderly & Liver Cirrhosis Rule:** In geriatric patients and hepatic cirrhosis, **Phase I oxidation (CYP450) declines markedly**, whereas **Phase II glucuronidation is relatively preserved**—hence the **LOT benzodiazepines** (**L**orazepam, **O**xazepam, **T**emazepam), which rely purely on glucuronidation, are the **safest benzodiazepines in elderly & liver-disease patients**.
- **Enterohepatic Recirculation Trap:** Drugs excreted into bile as **glucuronide conjugates** (e.g., **Oral Contraceptive ethinyl estradiol, Morphine, Warfarin, Digoxin**) are cleaved back into active free drug by gut bacterial **β-glucuronidase** and reabsorbed—prolonging half-life. Broad-spectrum antibiotics can wipe out gut flora and lower ethinyl estradiol levels!
- **Gray Baby Syndrome (Neonatal UGT Deficiency):** Neonates lack mature **UDP-glucuronosyltransferase (UGT)** for the first few weeks of life, causing **Chloramphenicol** accumulation → mitochondrial toxicity, ashen-gray cyanosis, hypotension, and cardiovascular collapse.

## Visual Concept Map

![First-Pass Metabolism, Bioavailability & Phase I vs Phase II Reactions](/uploads/first-pass-phase1-phase2-map.svg)

## 5 High-Yield GPAT Active-Recall MCQs

**1. A 100 mg oral dose of Drug X produces an AUC of 40 µg·h/mL, whereas a 25 mg IV bolus dose of Drug X produces an AUC of 20 µg·h/mL. What is the absolute oral bioavailability (F) of Drug X?**

- **A.** 25%
- **B.** 50%
- **C.** 75%
- **D.** 100%

**2. Which of the following Phase II conjugation enzymes is uniquely located in the hepatic smooth endoplasmic reticulum (microsomes) rather than the cytosol?**

- **A.** Sulfotransferase (SULT)
- **B.** N-Acetyltransferase-2 (NAT2)
- **C.** UDP-Glucuronosyltransferase (UGT)
- **D.** Catechol-O-Methyltransferase (COMT)

**3. Which group of benzodiazepines is SAFEST in patients with severe hepatic cirrhosis because they undergo pure Phase II glucuronidation without Phase I CYP450 oxidation?**

- **A.** Diazepam, Chlordiazepoxide, Flurazepam
- **B.** Lorazepam, Oxazepam, Temazepam
- **C.** Midazolam, Triazolam, Alprazolam
- **D.** Clonazepam, Nitrazepam, Clorazepate

**4. Which Phase II conjugation reaction actually generates a pharmacologically MORE potent active metabolite from Morphine that can accumulate and cause prolonged sedation in renal failure?**

- **A.** N-Acetylation
- **B.** O-Methylation
- **C.** 6-Glucuronidation (Morphine-6-glucuronide)
- **D.** Glycine conjugation

**5. Slow NAT2 acetylators taking Hydralazine, Procainamide, or Isoniazid are at elevated genetic risk of developing which characteristic adverse reaction?**

- **A.** Gray Baby Syndrome
- **B.** Drug-induced Systemic Lupus Erythematosus (SLE) and peripheral neuropathy
- **C.** Malignant hyperthermia
- **D.** Acute hemolytic anemia from G6PD deficiency

<details>
<summary><strong>Reveal Answer Key & 1-Line Explanations</strong></summary>

1. **B — 50%:** F = (AUC_oral / AUC_IV) × (Dose_IV / Dose_oral) = (40 / 20) × (25 / 100) = 2 × 0.25 = 0.50 (50%).
2. **C — UDP-Glucuronosyltransferase (UGT):** Glucuronidation is the sole major microsomal Phase II pathway; SULT, NAT2, COMT, and GST are primarily cytosolic.
3. **B — Lorazepam, Oxazepam, Temazepam (LOT):** Phase II glucuronidation is spared in cirrhosis and aging, whereas Phase I CYP oxidation of Diazepam/Midazolam is impaired.
4. **C — 6-Glucuronidation:** Morphine-6-glucuronide is a potent μ-opioid agonist cleared renally—accumulating to cause respiratory depression in CKD.
5. **B — Drug-induced SLE & neuropathy:** Slow NAT2 acetylation delays clearance of SHIPP drugs (Sulfonamides, Hydralazine, Isoniazid, Procainamide, Phenelzine).

</details>

*For B.Pharm & GPAT educational use only — not medical advice.*
