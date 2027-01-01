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

export const R2_BASE = "https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev";

export const ANATOMY_MODELS: AnatomyModel[] = [
  {
    "id": "skeletal",
    "name": "Skeletal System",
    "category": "body",
    "system": "Skeletal & Bone Remodeling",
    "fileName": "skeletal-system.glb",
    "modelUrl": "https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/skeletal-system.glb",
    "summary": "Axial and appendicular skeleton (28 clickable bones) for studying bone mineral homeostasis, osteoclast/osteoblast drug targets, and joint pharmacology.",
    "drugTargets": [
      "Osteoclasts: Bisphosphonates (Alendronate, Zoledronate) inhibit farnesyl pyrophosphate synthase",
      "RANKL Pathway: Denosumab (monoclonal antibody) blocks osteoclast maturation",
      "Parathyroid & Vitamin D Axis: Teriparatide (PTH 1-34), Calcitriol, SERMs (Raloxifene)"
    ],
    "vivaPoints": [
      "Bisphosphonates must be taken on an empty stomach with plain water while staying upright for 30 minutes to prevent esophagitis.",
      "Intermittent low-dose PTH (Teriparatide) is anabolic, whereas continuous high PTH causes bone resorption.",
      "Tetracyclines and fluoroquinolones chelate Ca2+ and deposit in developing bones and teeth."
    ]
  },
  {
    "id": "muscular",
    "name": "Muscular System",
    "category": "body",
    "system": "Neuromuscular & Smooth Muscle",
    "fileName": "muscular-system.glb",
    "modelUrl": "https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/muscular-system.glb",
    "summary": "Skeletal muscle groups (41 clickable regions) for visualizing neuromuscular junction (NMJ) transmission, excitation-contraction coupling, and muscle relaxants.",
    "drugTargets": [
      "Nicotinic NM Receptors (NMJ): Depolarizing (Succinylcholine) vs Non-depolarizing (Vecuronium, Atracurium)",
      "Sarcoplasmic Reticulum RyR1: Dantrolene blocks Ca2+ release (drug of choice in malignant hyperthermia)",
      "Central GABA-B & Alpha-2: Baclofen and Tizanidine reduce spinal polysynaptic reflexes"
    ],
    "vivaPoints": [
      "Atracurium undergoes Hofmann elimination (spontaneous non-enzymatic breakdown), making it safe in renal/hepatic failure.",
      "Succinylcholine causes Phase I block (not reversed by Neostigmine) and can trigger hyperkalemia in burn/trauma patients.",
      "HMG-CoA reductase inhibitors (Statins) can cause myopathy and rhabdomyolysis, especially with fibrates."
    ]
  },
  {
    "id": "nervous",
    "name": "Nervous System",
    "category": "body",
    "system": "Central & Peripheral Nervous System",
    "fileName": "nervous-system.glb",
    "modelUrl": "https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/nervous-system.glb",
    "summary": "Brain, cerebellum, brainstem, pituitary, spinal cord, and cranial nerves for mapping autonomic (SNS/PNS) transmission, local anesthetics, and neuropharmacology.",
    "drugTargets": [
      "Voltage-Gated Na+ Channels: Local anesthetics (Lignocaine, Bupivacaine) & Antiepileptics (Phenytoin, Carbamazepine)",
      "Autonomic Ganglia & Effectors: Nicotinic (NN), Muscarinic (M1-M3), Alpha/Beta adrenergic receptors",
      "Spinal Dorsal Horn: Mu-opioid agonists (Morphine), Alpha-2 agonists, Gabapentinoids (alpha-2-delta Ca2+)"
    ],
    "vivaPoints": [
      "Local anesthetics block small unmyelinated pain fibers (C, A-delta) before large myelinated motor fibers (A-alpha).",
      "Preganglionic fibers of both sympathetic and parasympathetic systems release Acetylcholine (ACh).",
      "Adding adrenaline (1:200,000) to lignocaine prolongs block duration and reduces systemic toxicity via vasoconstriction."
    ]
  },
  {
    "id": "heart",
    "name": "Heart",
    "category": "organ",
    "system": "Cardiovascular System",
    "fileName": "heart.glb",
    "modelUrl": "https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/heart.glb",
    "summary": "Four-chambered muscular pump. Split chambers or apply MRI slice to inspect valves, septum, myocardium, and great vessels.",
    "drugTargets": [
      "SA/AV Node & Myocardium: Beta-1 adrenergic receptors (Metoprolol, Atenolol)",
      "Cardiac Myocytes: Na+/K+-ATPase pump (Digoxin positive inotropy)",
      "Ion Channels: Voltage-gated Na+, Ca2+ (L-type), and K+ channels (Antiarrhythmics)"
    ],
    "vivaPoints": [
      "Digoxin inhibits Na+/K+-ATPase, raising intracellular Ca2+ via NCX.",
      "Class I antiarrhythmics block fast Na+ channels (Phase 0 depolarization).",
      "Nitroglycerin primarily reduces preload via venodilation (NO -> cGMP)."
    ]
  },
  {
    "id": "brain",
    "name": "Brain",
    "category": "organ",
    "system": "Central Nervous System",
    "fileName": "brain.glb",
    "modelUrl": "https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/brain.glb",
    "summary": "Cerebral hemispheres, brainstem, and deep subcortical nuclei. Slice along sagittal or axial planes to inspect internal structures.",
    "drugTargets": [
      "GABA-A Receptor Cl- Channel: Benzodiazepines (frequency) vs Barbiturates (duration)",
      "Dopamine D2 Receptors: Nigrostriatal (Parkinsonism) & Mesolimbic (Antipsychotics)",
      "Serotonin (5-HT) & NE Transporters: SSRIs (Fluoxetine), SNRIs (Venlafaxine)"
    ],
    "vivaPoints": [
      "Carbidopa inhibits peripheral DDC so Levodopa crosses the BBB intact.",
      "D2 blockade in the tuberoinfundibular pathway causes hyperprolactinemia.",
      "Phenytoin follows zero-order (saturation) kinetics at therapeutic doses."
    ]
  },
  {
    "id": "kidney",
    "name": "Kidney",
    "category": "organ",
    "system": "Renal System",
    "fileName": "kidney.glb",
    "modelUrl": "https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/kidney.glb",
    "summary": "Cortex, renal pyramids, pelvis, and vasculature. Cutaway view highlights nephron site-specific diuretic targets.",
    "drugTargets": [
      "Thick Ascending Loop of Henle: Na+-K+-2Cl- cotransporter (Furosemide)",
      "Early Distal Convoluted Tubule: Na+-Cl- symporter (Hydrochlorothiazide)",
      "Collecting Duct: ENaC (Amiloride) & Aldosterone receptor (Spironolactone)"
    ],
    "vivaPoints": [
      "Loop diuretics are high-ceiling and cause hypokalemia, hypocalcemia, and ototoxicity.",
      "Thiazides decrease urinary Ca2+ excretion (useful in calcium kidney stones).",
      "ACE inhibitors dilate the efferent arteriole, lowering intraglomerular pressure."
    ]
  },
  {
    "id": "lungs",
    "name": "Lungs",
    "category": "organ",
    "system": "Respiratory System",
    "fileName": "lungs.glb",
    "modelUrl": "https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/lungs.glb",
    "summary": "Tracheobronchial tree and pulmonary lobes. Inspect airway branching where bronchodilators and inhaled steroids act.",
    "drugTargets": [
      "Bronchial Smooth Muscle: Beta-2 receptors (Salbutamol, Formoterol)",
      "Airway Parasympathetic Tone: M3 muscarinic receptors (Ipratropium, Tiotropium)",
      "Inflammatory Cascade: CysLT1 receptors (Montelukast) & Glucocorticoid receptors"
    ],
    "vivaPoints": [
      "Beta-2 agonists increase cAMP via Gs protein to relax bronchial smooth muscle.",
      "Rinse mouth after inhaled corticosteroids (Budesonide) to prevent oral candidiasis.",
      "Theophylline inhibits PDE and antagonizes adenosine receptors (narrow therapeutic index)."
    ]
  },
  {
    "id": "liver",
    "name": "Liver",
    "category": "organ",
    "system": "Hepatobiliary System",
    "fileName": "liver.glb",
    "modelUrl": "https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/liver.glb",
    "summary": "Primary site of Phase I/II biotransformation, bile synthesis, and lipid regulation.",
    "drugTargets": [
      "Hepatocyte Cholesterol Synthesis: HMG-CoA reductase (Atorvastatin, Rosuvastatin)",
      "CYP450 Superfamily: CYP3A4, CYP2D6, CYP2C9 (Inducers vs Inhibitors)",
      "Hepatic Gluconeogenesis: AMPK activation (Metformin)"
    ],
    "vivaPoints": [
      "Paracetamol overdose depletes glutathione, accumulating toxic NAPQI (antidote: NAC).",
      "Rifampicin, Phenytoin, and Carbamazepine are potent CYP450 enzyme inducers.",
      "Phase II glucuronidation is catalyzed by UGT enzymes in the smooth ER."
    ]
  },
  {
    "id": "stomach",
    "name": "Stomach",
    "category": "organ",
    "system": "Gastrointestinal System",
    "fileName": "stomach.glb",
    "modelUrl": "https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/stomach.glb",
    "summary": "Fundus, body, antrum, and pylorus. Key site of parietal cell acid secretion and gastric drug absorption.",
    "drugTargets": [
      "Parietal Cell Apical Membrane: H+/K+-ATPase proton pump (Omeprazole, Pantoprazole)",
      "Parietal Cell Basolateral Membrane: H2 receptors (Famotidine) & M3 receptors",
      "Mucosal Defense: Prostaglandin E1 analog (Misoprostol) & Sucralfate barrier"
    ],
    "vivaPoints": [
      "PPIs are prodrugs requiring acidic canaliculi activation; take 30-60 min before meals.",
      "Weak acids (Aspirin) remain unionized in acidic gastric pH, favoring absorption.",
      "Triple therapy for H. pylori combines a PPI with Clarithromycin and Amoxicillin."
    ]
  },
  {
    "id": "eye",
    "name": "Eye",
    "category": "organ",
    "system": "Ocular System",
    "fileName": "eye.glb",
    "modelUrl": "https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/eye.glb",
    "summary": "Cornea, iris, lens, ciliary body, and retina. Explore anterior chamber aqueous humor dynamics and glaucoma pharmacology.",
    "drugTargets": [
      "Uveoscleral Outflow: Prostaglandin F2-alpha receptors (Latanoprost)",
      "Aqueous Humor Secretion: Beta-2 (Timolol) & Carbonic Anhydrase (Dorzolamide)",
      "Pupillary Sphincter & Ciliary Muscle: M3 (Pilocarpine miosis; Atropine cycloplegia)"
    ],
    "vivaPoints": [
      "Latanoprost is first-line for open-angle glaucoma; side effect: iris hyperpigmentation.",
      "Pilocarpine contracts ciliary muscle, opening the trabecular meshwork.",
      "Atropine is contraindicated in narrow-angle (angle-closure) glaucoma."
    ]
  }
];
