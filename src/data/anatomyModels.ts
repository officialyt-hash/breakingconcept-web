export interface AnatomyModel {
  id: string;
  name: string;
  system: string;
  course: string;
  modelUrl: string;
  summary: string;
  drugTargets: string[];
  vivaPoints: string[];
}

export const anatomyModels: AnatomyModel[] = [
  {
    id: 'heart',
    name: 'Human Heart',
    system: 'Cardiovascular',
    course: 'HAP-I (BP101T)',
    modelUrl: 'https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/heart.glb',
    summary: 'Four-chambered muscular pump driving pulmonary and systemic circulation via the SA-AV conduction system.',
    drugTargets: ['Beta-1 Adrenoceptors', 'L-Type Ca2+ Channels', 'Na+/K+ ATPase (Digoxin)', 'If Funny Channels'],
    vivaPoints: [
      'SA node (right atrium) is the natural pacemaker firing at 70-80 bpm.',
      'Left ventricular wall is ~3x thicker than right ventricle to overcome systemic resistance.',
      'First heart sound (S1 Lub) = AV valve closure; S2 (Dub) = semilunar valve closure.'
    ]
  },
  {
    id: 'brain',
    name: 'Human Brain',
    system: 'Nervous System',
    course: 'HAP-II (BP201T)',
    modelUrl: 'https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/brain.glb',
    summary: 'Central command center protected by the Blood-Brain Barrier (BBB), meninges, and cerebrospinal fluid.',
    drugTargets: ['GABA-A Receptors', 'D2 Dopamine Receptors', '5-HT / SERT', 'Mu Opioid Receptors'],
    vivaPoints: [
      'Tight junctions of cerebral capillaries form the BBB; only lipophilic/carrier-mediated drugs cross easily.',
      'Substantia nigra dopamine loss causes Parkinsonism (treated with Levodopa + Carbidopa).',
      'CTZ (area postrema) lies outside the BBB and triggers vomiting via 5-HT3 and D2 receptors.'
    ]
  },
  {
    id: 'kidney',
    name: 'Kidney & Nephron',
    system: 'Renal System',
    course: 'HAP-II (BP201T)',
    modelUrl: 'https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/kidney.glb',
    summary: 'Primary organ of blood filtration (~125 mL/min GFR), electrolyte balance, RAAS activation, and drug excretion.',
    drugTargets: ['NKCC2 (Loop Diuretics)', 'NCC (Thiazides)', 'SGLT2 (Gliflozins)', 'Aldosterone / ENaC'],
    vivaPoints: [
      'Each kidney contains ~1 million nephrons; ~65% of Na+ and water is reabsorbed in the PCT.',
      'JG apparatus secretes Renin in response to low BP, low NaCl at macula densa, or Beta-1 stimulation.',
      'Alkalinizing urine (NaHCO3) speeds excretion of weak acids like aspirin and phenobarbital.'
    ]
  },
  {
    id: 'lungs',
    name: 'Lungs & Airways',
    system: 'Respiratory',
    course: 'HAP-II (BP201T)',
    modelUrl: 'https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/lungs.glb',
    summary: 'Gas-exchange alveoli (~300 million) and smooth-muscle bronchioles regulated by sympathetic and parasympathetic tone.',
    drugTargets: ['Beta-2 Receptors (Salbutamol)', 'M3 Muscarinic (Ipratropium)', 'CysLT1 (Montelukast)', 'H1 Histamine'],
    vivaPoints: [
      'Type II pneumocytes secrete pulmonary surfactant (DPPC) to reduce alveolar surface tension.',
      'Right lung has 3 lobes; left lung has 2 lobes and the cardiac notch.',
      'Normal adult tidal volume is ~500 mL; vital capacity is ~4600 mL.'
    ]
  },
  {
    id: 'liver',
    name: 'Human Liver',
    system: 'Metabolic & GI',
    course: 'HAP-II (BP201T)',
    modelUrl: 'https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/liver.glb',
    summary: 'Largest internal organ and main site of Phase I (CYP450) and Phase II (conjugation) first-pass drug metabolism.',
    drugTargets: ['CYP3A4 / CYP2D6', 'HMG-CoA Reductase (Statins)', 'VKORC1 (Warfarin)', 'AMPK (Metformin)'],
    vivaPoints: [
      'Hepatic portal vein delivers absorbed oral drugs directly to hepatocytes (First-Pass Effect).',
      'CYP3A4 metabolizes nearly 50% of all clinically used drugs.',
      'Glucuronidation (UGT) is the most common Phase II conjugation reaction.'
    ]
  },
  {
    id: 'stomach',
    name: 'Stomach & GI',
    system: 'Digestive',
    course: 'HAP-II (BP201T)',
    modelUrl: 'https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/stomach.glb',
    summary: 'Acid-secreting gastric mucosa and high-surface-area intestinal villi governing oral drug dissolution and absorption.',
    drugTargets: ['H+/K+ ATPase (PPIs)', 'H2 Receptors (Famotidine)', 'M1 Muscarinic', '5-HT3 / D2'],
    vivaPoints: [
      'Parietal cells secrete HCl and Intrinsic Factor (essential for Vitamin B12 absorption).',
      'Chief cells secrete pepsinogen; mucus neck cells protect epithelium via PGE2.',
      'Small intestine absorbs most oral drugs (weak acids and weak bases) due to massive villi surface area.'
    ]
  },
  {
    id: 'eye',
    name: 'Human Eye',
    system: 'Special Senses',
    course: 'HAP-I (BP101T)',
    modelUrl: 'https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/eye.glb',
    summary: 'Optical sensory organ with aqueous humor dynamics regulated by ciliary body secretion and trabecular outflow.',
    drugTargets: ['PGF2-alpha (Latanoprost)', 'Beta-Blockers (Timolol)', 'M3 Agonists (Pilocarpine)', 'Carbonic Anhydrase'],
    vivaPoints: [
      'Normal intraocular pressure (IOP) is 10-21 mmHg; elevation damages the optic nerve (Glaucoma).',
      'M3 activation contracts sphincter pupillae (miosis); Alpha-1 contracts radial muscle (mydriasis).',
      'Fovea centralis contains only cones and provides sharpest visual acuity.'
    ]
  },
  {
    id: 'body',
    name: 'Full Human Body',
    system: 'Systemic Overview',
    course: 'HAP-I & II',
    modelUrl: 'https://pub-9ac4fb331658461db50b2a03e10689c0.r2.dev/human-body.glb',
    summary: 'Complete anatomical reference showing spatial relationships across skeletal, muscular, and visceral organ systems.',
    drugTargets: ['Volume of Distribution (Vd)', 'Plasma Protein Binding', 'Tissue Perfusion', 'ADME Pathways'],
    vivaPoints: [
      'Total body water is ~60% of adult body weight (~42 L in a 70 kg adult).',
      'Anatomical position: standing erect, facing forward, palms facing anteriorly.',
      'Homeostasis relies mainly on negative feedback loops (e.g. baroreceptor reflex, insulin-glucose).'
    ]
  }
];
