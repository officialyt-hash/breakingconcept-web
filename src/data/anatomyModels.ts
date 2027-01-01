export interface AnatomyModel {
  id: string;
  name: string;
  category: "body" | "organ";
  system: string;
  fileName: string;
  modelUrl: string;
  summary: string;
  drugTargets: string[];
  vivaPoints: string[];
}

export const R2_BASE_URL = "https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev";

export const ANATOMY_MODELS: AnatomyModel[] = [
  {
    id: "male-body",
    name: "Full Male Body",
    category: "body",
    system: "Whole-Body Multi-System Atlas",
    fileName: "male-body.glb",
    modelUrl: R2_BASE_URL + "/male-body.glb",
    summary: "Complete male anatomical assembly. Use Split/Explode, Peel, and X-Ray to inspect deep organs, vasculature, and skeletal landmarks.",
    drugTargets: [
      "Autonomic Nervous System: Alpha-1/2, Beta-1/2, Muscarinic (M1-M3)",
      "Cardiovascular & Renal Axis: RAAS (ACE, AT1), Na+/K+-ATPase",
      "Endocrine Axis: HPG axis, Insulin receptors, Thyroid hormone receptors"
    ],
    vivaPoints: [
      "Volume of distribution (Vd) is higher for lipophilic drugs in adipose-rich compartments.",
      "First-pass hepatic metabolism occurs via the portal vein before systemic circulation.",
      "Blood-brain barrier tight junctions restrict polar and ionized molecules."
    ]
  },
  {
    id: "female-body",
    name: "Full Female Body",
    category: "body",
    system: "Whole-Body Multi-System Atlas",
    fileName: "female-body.glb",
    modelUrl: R2_BASE_URL + "/female-body.glb",
    summary: "Complete female anatomical assembly for exploring multi-system organ topography, pelvic anatomy, and pharmacokinetic compartments.",
    drugTargets: [
      "Endocrine & Reproductive: Estrogen (ER-alpha/beta), Progesterone, GnRH",
      "Bone Remodeling: RANKL, Osteoclasts (Bisphosphonates, SERMs)",
      "Uterine Smooth Muscle: Oxytocin receptors, Beta-2 tocolytics, Prostaglandins"
    ],
    vivaPoints: [
      "Pregnancy alters GFR (increases up to 50%), plasma volume, and CYP enzyme activity.",
      "SERMs (Tamoxifen, Raloxifene) show tissue-selective agonist/antagonist activity.",
      "Teratogenicity risk is highest during organogenesis (weeks 3 to 8 of gestation)."
    ]
  },
  {
    id: "heart",
    name: "Heart",
    category: "organ",
    system: "Cardiovascular System",
    fileName: "heart.glb",
    modelUrl: R2_BASE_URL + "/heart.glb",
    summary: "Four-chambered muscular pump. Split chambers or apply MRI slice to inspect valves, septum, myocardium, and great vessels.",
    drugTargets: [
      "SA/AV Node & Myocardium: Beta-1 adrenergic receptors (Metoprolol, Atenolol)",
      "Cardiac Myocytes: Na+/K+-ATPase pump (Digoxin positive inotropy)",
      "Ion Channels: Voltage-gated Na+, Ca2+ (L-type), and K+ channels (Antiarrhythmics)"
    ],
    vivaPoints: [
      "Digoxin inhibits Na+/K+-ATPase, raising intracellular Ca2+ via NCX.",
      "Class I antiarrhythmics block fast Na+ channels (Phase 0 depolarization).",
      "Nitroglycerin primarily reduces preload via venodilation (NO -> cGMP)."
    ]
  },
  {
    id: "brain",
    name: "Brain",
    category: "organ",
    system: "Central Nervous System",
    fileName: "brain.glb",
    modelUrl: R2_BASE_URL + "/brain.glb",
    summary: "Cerebral hemispheres, brainstem, and deep subcortical nuclei. Slice along sagittal or axial planes to inspect internal structures.",
    drugTargets: [
      "GABA-A Receptor Cl- Channel: Benzodiazepines (frequency) vs Barbiturates (duration)",
      "Dopamine D2 Receptors: Nigrostriatal (Parkinsonism) & Mesolimbic (Antipsychotics)",
      "Serotonin (5-HT) & NE Transporters: SSRIs (Fluoxetine), SNRIs (Venlafaxine)"
    ],
    vivaPoints: [
      "Carbidopa inhibits peripheral DDC so Levodopa crosses the BBB intact.",
      "D2 blockade in the tuberoinfundibular pathway causes hyperprolactinemia.",
      "Phenytoin follows zero-order (saturation) kinetics at therapeutic doses."
    ]
  },
  {
    id: "kidney",
    name: "Kidney",
    category: "organ",
    system: "Renal System",
    fileName: "kidney.glb",
    modelUrl: R2_BASE_URL + "/kidney.glb",
    summary: "Cortex, renal pyramids, pelvis, and vasculature. Cutaway view highlights nephron site-specific diuretic targets.",
    drugTargets: [
      "Thick Ascending Loop of Henle: Na+-K+-2Cl- cotransporter (Furosemide)",
      "Early Distal Convoluted Tubule: Na+-Cl- symporter (Hydrochlorothiazide)",
      "Collecting Duct: ENaC (Amiloride) & Aldosterone receptor (Spironolactone)"
    ],
    vivaPoints: [
      "Loop diuretics are high-ceiling and cause hypokalemia, hypocalcemia, and ototoxicity.",
      "Thiazides decrease urinary Ca2+ excretion (useful in calcium kidney stones).",
      "ACE inhibitors dilate the efferent arteriole, lowering intraglomerular pressure."
    ]
  },
  {
    id: "lungs",
    name: "Lungs",
    category: "organ",
    system: "Respiratory System",
    fileName: "lungs.glb",
    modelUrl: R2_BASE_URL + "/lungs.glb",
    summary: "Tracheobronchial tree and pulmonary lobes. Inspect airway branching where bronchodilators and inhaled steroids act.",
    drugTargets: [
      "Bronchial Smooth Muscle: Beta-2 receptors (Salbutamol, Formoterol)",
      "Airway Parasympathetic Tone: M3 muscarinic receptors (Ipratropium, Tiotropium)",
      "Inflammatory Cascade: CysLT1 receptors (Montelukast) & Glucocorticoid receptors"
    ],
    vivaPoints: [
      "Beta-2 agonists increase cAMP via Gs protein to relax bronchial smooth muscle.",
      "Rinse mouth after inhaled corticosteroids (Budesonide) to prevent oral candidiasis.",
      "Theophylline inhibits PDE and antagonizes adenosine receptors (narrow therapeutic index)."
    ]
  },
  {
    id: "liver",
    name: "Liver",
    category: "organ",
    system: "Hepatobiliary System",
    fileName: "liver.glb",
    modelUrl: R2_BASE_URL + "/liver.glb",
    summary: "Primary site of Phase I/II biotransformation, bile synthesis, and lipid regulation.",
    drugTargets: [
      "Hepatocyte Cholesterol Synthesis: HMG-CoA reductase (Atorvastatin, Rosuvastatin)",
      "CYP450 Superfamily: CYP3A4, CYP2D6, CYP2C9 (Inducers vs Inhibitors)",
      "Hepatic Gluconeogenesis: AMPK activation (Metformin)"
    ],
    vivaPoints: [
      "Paracetamol overdose depletes glutathione, accumulating toxic NAPQI (antidote: NAC).",
      "Rifampicin, Phenytoin, and Carbamazepine are potent CYP450 enzyme inducers.",
      "Phase II glucuronidation is catalyzed by UGT enzymes in the smooth ER."
    ]
  },
  {
    id: "stomach",
    name: "Stomach",
    category: "organ",
    system: "Gastrointestinal System",
    fileName: "stomach.glb",
    modelUrl: R2_BASE_URL + "/stomach.glb",
    summary: "Fundus, body, antrum, and pylorus. Key site of parietal cell acid secretion and gastric drug absorption.",
    drugTargets: [
      "Parietal Cell Apical Membrane: H+/K+-ATPase proton pump (Omeprazole, Pantoprazole)",
      "Parietal Cell Basolateral Membrane: H2 receptors (Famotidine) & M3 receptors",
      "Mucosal Defense: Prostaglandin E1 analog (Misoprostol) & Sucralfate barrier"
    ],
    vivaPoints: [
      "PPIs are prodrugs requiring acidic canaliculi activation; take 30-60 min before meals.",
      "Weak acids (Aspirin) remain unionized in acidic gastric pH, favoring absorption.",
      "Triple therapy for H. pylori combines a PPI with Clarithromycin and Amoxicillin."
    ]
  },
  {
    id: "eye",
    name: "Eye",
    category: "organ",
    system: "Ocular System",
    fileName: "eye.glb",
    modelUrl: R2_BASE_URL + "/eye.glb",
    summary: "Cornea, iris, lens, ciliary body, and retina. Explore anterior chamber aqueous humor dynamics and glaucoma pharmacology.",
    drugTargets: [
      "Uveoscleral Outflow: Prostaglandin F2-alpha receptors (Latanoprost)",
      "Aqueous Humor Secretion: Beta-2 (Timolol) & Carbonic Anhydrase (Dorzolamide)",
      "Pupillary Sphincter & Ciliary Muscle: M3 (Pilocarpine miosis; Atropine cycloplegia)"
    ],
    vivaPoints: [
      "Latanoprost is first-line for open-angle glaucoma; side effect: iris hyperpigmentation.",
      "Pilocarpine contracts ciliary muscle, opening the trabecular meshwork.",
      "Atropine is contraindicated in narrow-angle (angle-closure) glaucoma."
    ]
  }
];
