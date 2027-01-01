import type { NeetSubjectId } from "@/config/examProfile";

export type QuestionDifficulty = "easy" | "moderate" | "tough";

export type QuestionSourceType =
  | "original_neetflare"
  | "ai_practice"
  | "pyq_topic_mapping"
  | "verified_official_pyq";

export type QuestionVerificationStatus = "verified" | "pending_review";

export interface NeetQuestion {
  id: string;
  subjectId: NeetSubjectId;
  chapterId: string;
  chapterTitle: string;
  topicId: string;
  topicTitle: string;
  difficulty: QuestionDifficulty;
  questionText: string;
  options: [string, string, string, string];
  correctOptionIndex: 0 | 1 | 2 | 3;
  detailedSolution: string;
  incorrectOptionExplanations: Partial<Record<0 | 1 | 2 | 3, string>>;
  sourceType: QuestionSourceType;
  verificationStatus: QuestionVerificationStatus;
}

export interface PyqTopicMappingEntry {
  id: string;
  subjectId: NeetSubjectId;
  chapterId: string;
  chapterTitle: string;
  topicId: string;
  topicTitle: string;
  conceptTested: string;
  questionType: "Conceptual" | "Numerical" | "Statement / Assertion-Reason" | "Match-the-Following";
  difficulty: QuestionDifficulty | "Varies";
  officialReferenceNote: string;
  verifiedTrendNote: string;
}

/**
 * Curated starter bank of Original NEETFLARE questions (100% original — never labelled as PYQs).
 * Admins can add and publish additional questions in Firestore `questionBank/{questionId}` (Stage 9).
 */
export const ORIGINAL_QUESTION_BANK: NeetQuestion[] = [
  // ===================== PHYSICS =====================
  {
    id: "nf-phy-001",
    subjectId: "physics",
    chapterId: "phy-ch1",
    chapterTitle: "Units, Dimensions and Measurements",
    topicId: "phy-t1",
    topicTitle: "SI Units, Dimensional Analysis & Significant Figures",
    difficulty: "easy",
    questionText:
      "If the percentage error in measuring the radius of a sphere is 2%, what is the maximum percentage error in calculating its volume?",
    options: ["2%", "4%", "6%", "8%"],
    correctOptionIndex: 2,
    detailedSolution:
      "The volume of a sphere is V = (4/3)πr³. Using error propagation for powers, (ΔV/V) × 100% = 3 × (Δr/r) × 100% = 3 × 2% = 6%.",
    incorrectOptionExplanations: {
      0: "2% ignores the cubic power of radius in the volume formula V ∝ r³.",
      1: "4% corresponds to surface area (A ∝ r², factor 2), not volume (V ∝ r³).",
      3: "8% incorrectly computes 2³ instead of multiplying the relative error by the exponent 3.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },
  {
    id: "nf-phy-002",
    subjectId: "physics",
    chapterId: "phy-ch3",
    chapterTitle: "Laws of Motion",
    topicId: "phy-t4",
    topicTitle: "Newton's Laws, Friction & Circular Dynamics",
    difficulty: "moderate",
    questionText:
      "A block of mass 4 kg rests on a rough horizontal surface with coefficient of static friction μs = 0.4. A horizontal force of 12 N is applied to the block (g = 10 m/s²). What is the frictional force acting on the block?",
    options: ["16 N", "12 N", "4 N", "0 N"],
    correctOptionIndex: 1,
    detailedSolution:
      "Maximum static friction f_max = μs·N = 0.4 × (4 × 10) = 16 N. Because the applied force (12 N) is less than f_max (16 N), the block remains at rest and static friction adjusts itself to exactly balance the applied force: f = 12 N.",
    incorrectOptionExplanations: {
      0: "16 N is the limiting (maximum) static friction, not the actual static friction when the applied force is only 12 N.",
      2: "4 N is the difference (16 N − 12 N), which has no physical meaning as the frictional force.",
      3: "0 N would occur only if no horizontal force were applied to the resting block.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },
  {
    id: "nf-phy-003",
    subjectId: "physics",
    chapterId: "phy-ch11",
    chapterTitle: "Current Electricity",
    topicId: "phy-t12",
    topicTitle: "Ohm's Law, Kirchhoff's Rules & Wheatstone Bridge",
    difficulty: "moderate",
    questionText:
      "A uniform copper wire of resistance 16 Ω is stretched uniformly so that its length becomes double its original length while its volume remains constant. What is its new resistance?",
    options: ["32 Ω", "64 Ω", "8 Ω", "16 Ω"],
    correctOptionIndex: 1,
    detailedSolution:
      "When a wire is stretched at constant volume (V = A·L), doubling L halves the cross-sectional area A. Since R = ρL/A, R_new = ρ(2L)/(A/2) = 4R = 4 × 16 Ω = 64 Ω.",
    incorrectOptionExplanations: {
      0: "32 Ω accounts only for doubling the length and forgets that cross-sectional area halves to conserve volume.",
      2: "8 Ω assumes resistance halves when length doubles, which is the opposite of R ∝ L² at constant volume.",
      3: "16 Ω assumes resistance is unchanged despite geometric stretching.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },
  {
    id: "nf-phy-004",
    subjectId: "physics",
    chapterId: "phy-ch14",
    chapterTitle: "Dual Nature, Atoms & Nuclei",
    topicId: "phy-t15",
    topicTitle: "Photoelectric Effect, Bohr Model & Nuclear Binding Energy",
    difficulty: "tough",
    questionText:
      "Monochromatic light of photon energy 4.5 eV strikes a metal surface whose work function is 2.1 eV. What is the stopping potential required to halt the most energetic photoelectrons?",
    options: ["6.6 V", "2.4 V", "2.1 V", "4.5 V"],
    correctOptionIndex: 1,
    detailedSolution:
      "By Einstein's photoelectric equation, K_max = hν − φ₀ = 4.5 eV − 2.1 eV = 2.4 eV. Since K_max = e·V₀, the stopping potential V₀ = 2.4 V.",
    incorrectOptionExplanations: {
      0: "6.6 V mistakenly adds the photon energy and work function instead of subtracting φ₀ from hν.",
      2: "2.1 V equals the work function in volts, not the maximum kinetic energy of emitted electrons.",
      3: "4.5 V ignores the energy needed to overcome the metal's work function.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },

  // ===================== CHEMISTRY =====================
  {
    id: "nf-chem-001",
    subjectId: "chemistry",
    chapterId: "chem-ch2",
    chapterTitle: "Chemical Thermodynamics & Equilibrium",
    topicId: "chem-t2",
    topicTitle: "Enthalpy, Gibbs Free Energy, Kp/Kc & Ionic Equilibrium",
    difficulty: "easy",
    questionText:
      "For a chemical reaction at constant temperature and pressure, which condition guarantees spontaneity at all temperatures?",
    options: [
      "ΔH > 0 and ΔS < 0",
      "ΔH < 0 and ΔS > 0",
      "ΔH < 0 and ΔS < 0",
      "ΔH > 0 and ΔS > 0",
    ],
    correctOptionIndex: 1,
    detailedSolution:
      "Using ΔG = ΔH − TΔS, a reaction is spontaneous when ΔG < 0. If ΔH < 0 (exothermic) and ΔS > 0 (entropy increases), then −TΔS is also negative, making ΔG < 0 at every temperature T > 0.",
    incorrectOptionExplanations: {
      0: "ΔH > 0 and ΔS < 0 makes ΔG > 0 at all temperatures, so the reaction is always non-spontaneous.",
      2: "ΔH < 0 and ΔS < 0 is spontaneous only at low temperatures where |ΔH| > |TΔS|.",
      3: "ΔH > 0 and ΔS > 0 is spontaneous only at high temperatures where TΔS > ΔH.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },
  {
    id: "nf-chem-002",
    subjectId: "chemistry",
    chapterId: "chem-ch4",
    chapterTitle: "Classification of Elements & Chemical Bonding",
    topicId: "chem-t4",
    topicTitle: "Periodic Trends, VSEPR, Hybridisation & MOT",
    difficulty: "moderate",
    questionText:
      "According to VSEPR theory, what is the molecular geometry of XeF₄?",
    options: ["Tetrahedral", "Square planar", "See-saw", "Trigonal bipyramidal"],
    correctOptionIndex: 1,
    detailedSolution:
      "Xenon has 8 valence electrons. Four form single bonds with F atoms, leaving 2 lone pairs (steric number = 6, octahedral electron geometry). The two lone pairs occupy opposite axial positions to minimize repulsion, giving a square planar molecular shape.",
    incorrectOptionExplanations: {
      0: "Tetrahedral corresponds to 4 bond pairs and 0 lone pairs (e.g., CH₄), ignoring Xe's 2 lone pairs.",
      2: "See-saw occurs for 4 bond pairs and 1 lone pair (e.g., SF₄), not 2 lone pairs.",
      3: "Trigonal bipyramidal corresponds to steric number 5 with 0 lone pairs (e.g., PCl₅).",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },
  {
    id: "nf-chem-003",
    subjectId: "chemistry",
    chapterId: "chem-ch3",
    chapterTitle: "Solutions, Electrochemistry & Chemical Kinetics",
    topicId: "chem-t3",
    topicTitle: "Colligative Properties, Nernst Equation & Rate Laws",
    difficulty: "moderate",
    questionText:
      "For a first-order reaction, if the half-life is 20 minutes, how long does it take for 75% of the initial reactant to be consumed?",
    options: ["30 minutes", "40 minutes", "60 minutes", "80 minutes"],
    correctOptionIndex: 1,
    detailedSolution:
      "For a first-order reaction, t₁/₂ is independent of initial concentration. After 1 half-life (20 min), 50% remains. After 2 half-lives (40 min), 25% remains—meaning 75% has reacted.",
    incorrectOptionExplanations: {
      0: "30 minutes wrongly assumes a linear (zero-order) rate of decay where 75% takes 1.5 × t₁/₂.",
      2: "60 minutes equals 3 half-lives, which leaves 12.5% (87.5% consumed).",
      3: "80 minutes equals 4 half-lives, leaving 6.25% (93.75% consumed).",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },
  {
    id: "nf-chem-004",
    subjectId: "chemistry",
    chapterId: "chem-ch7",
    chapterTitle: "Oxygen & Nitrogen Containing Organic Compounds",
    topicId: "chem-t7",
    topicTitle: "Alcohols, Phenols, Aldehydes, Ketones, Acids & Amines",
    difficulty: "tough",
    questionText:
      "Which of the following aldehydes undergoes the Cannizzaro reaction when heated with concentrated NaOH?",
    options: ["Ethanal (CH₃CHO)", "Propanal (CH₃CH₂CHO)", "Benzaldehyde (C₆H₅CHO)", "Butanal"],
    correctOptionIndex: 2,
    detailedSolution:
      "The Cannizzaro reaction occurs in aldehydes that lack an α-hydrogen atom. Benzaldehyde (C₆H₅CHO) has no α-hydrogen on the carbonyl-attached aromatic carbon, so it disproportionates into benzoate salt and benzyl alcohol in concentrated alkali.",
    incorrectOptionExplanations: {
      0: "Ethanal has 3 α-hydrogens and therefore undergoes aldol condensation rather than Cannizzaro reaction.",
      1: "Propanal contains 2 α-hydrogens, favouring aldol condensation in base.",
      3: "Butanal contains 2 α-hydrogens and undergoes aldol condensation.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },

  // ===================== BOTANY =====================
  {
    id: "nf-bot-001",
    subjectId: "botany",
    chapterId: "bot-ch3",
    chapterTitle: "Cell: The Unit of Life & Cell Cycle / Division",
    topicId: "bot-t3",
    topicTitle: "Organelles, Mitosis & Meiosis Stages",
    difficulty: "easy",
    questionText:
      "During which sub-stage of Prophase I of meiosis does crossing over between non-sister chromatids of homologous chromosomes occur?",
    options: ["Leptotene", "Zygotene", "Pachytene", "Diakinesis"],
    correctOptionIndex: 2,
    detailedSolution:
      "Crossing over (recombination) occurs during Pachytene of Prophase I, mediated by the enzyme recombinase at recombination nodules between non-sister chromatids of homologous chromosomes.",
    incorrectOptionExplanations: {
      0: "Leptotene is characterized by chromosome compaction, before synapsis or crossing over.",
      1: "Zygotene is the stage of synapsis (pairing of homologous chromosomes via the synaptonemal complex).",
      3: "Diakinesis represents terminalisation of chiasmata and breakdown of the nuclear envelope.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },
  {
    id: "nf-bot-002",
    subjectId: "botany",
    chapterId: "bot-ch4",
    chapterTitle: "Photosynthesis, Respiration & Plant Growth Regulators",
    topicId: "bot-t4",
    topicTitle: "C3/C4 Pathways, Glycolysis/Krebs/ETS & PGRs",
    difficulty: "moderate",
    questionText:
      "In C₄ plants such as maize and sugarcane, which enzyme catalyses the primary fixation of atmospheric CO₂ in mesophyll cells?",
    options: ["RuBisCO", "PEP carboxylase (PEPcase)", "Pyruvate kinase", "ATP synthase"],
    correctOptionIndex: 1,
    detailedSolution:
      "In C₄ plants, mesophyll cells lack RuBisCO and instead use PEP carboxylase (PEPcase) to fix CO₂ onto phosphoenolpyruvate (PEP), forming a 4-carbon oxaloacetic acid (OAA).",
    incorrectOptionExplanations: {
      0: "RuBisCO is located in the bundle sheath cells of C₄ plants, not mesophyll cells, to minimise photorespiration.",
      2: "Pyruvate kinase is a glycolytic enzyme that converts PEP to pyruvate, not a CO₂-fixing enzyme.",
      3: "ATP synthase generates ATP using a proton gradient and does not fix CO₂.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },
  {
    id: "nf-bot-003",
    subjectId: "botany",
    chapterId: "bot-ch5",
    chapterTitle: "Sexual Reproduction in Flowering Plants",
    topicId: "bot-t5",
    topicTitle: "Microsporogenesis, Megasporogenesis & Double Fertilisation",
    difficulty: "moderate",
    questionText:
      "In a typical angiosperm embryo sac, what is the ploidy of the Primary Endosperm Nucleus (PEN) formed after triple fusion?",
    options: ["Haploid (n)", "Diploid (2n)", "Triploid (3n)", "Tetraploid (4n)"],
    correctOptionIndex: 2,
    detailedSolution:
      "During triple fusion, one haploid male gamete (n) fuses with two haploid polar nuclei (n + n) inside the central cell, producing a triploid (3n) Primary Endosperm Nucleus (PEN).",
    incorrectOptionExplanations: {
      0: "Haploid (n) is the ploidy of gametes, synergids, and antipodals, not PEN.",
      1: "Diploid (2n) is the ploidy of the zygote formed by syngamy.",
      3: "Tetraploid (4n) does not result from standard angiosperm triple fusion.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },
  {
    id: "nf-bot-004",
    subjectId: "botany",
    chapterId: "bot-ch6",
    chapterTitle: "Principles of Inheritance & Molecular Basis of Inheritance",
    topicId: "bot-t6",
    topicTitle: "Mendelian Genetics, Linkage, DNA Replication & Lac Operon",
    difficulty: "tough",
    questionText:
      "In the E. coli lac operon, what happens when lactose is present in the medium?",
    options: [
      "Lactose binds to the operator and blocks RNA polymerase.",
      "Lactose acts as an inducer, binds to the repressor protein, and inactivates it.",
      "The i gene stops transcribing repressor mRNA.",
      "Only the lacA gene is transcribed while lacZ remains silent.",
    ],
    correctOptionIndex: 1,
    detailedSolution:
      "Lactose (specifically allolactose) functions as an inducer. It binds to the repressor protein encoded by the i gene, causing a conformational change that prevents the repressor from binding the operator, allowing RNA polymerase to transcribe lacZ, lacY, and lacA.",
    incorrectOptionExplanations: {
      0: "Lactose binds the repressor protein, not the operator DNA sequence.",
      2: "The i gene is constitutively expressed regardless of lactose presence.",
      3: "All three structural genes (lacZ, lacY, lacA) are transcribed together as a polycistronic mRNA.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },

  // ===================== ZOOLOGY =====================
  {
    id: "nf-zoo-001",
    subjectId: "zoology",
    chapterId: "zoo-ch3",
    chapterTitle: "Breathing, Body Fluids & Excretory System",
    topicId: "zoo-t3",
    topicTitle: "Respiratory Volumes, Cardiac Cycle & Counter-Current Mechanism",
    difficulty: "easy",
    questionText:
      "In a standard human electrocardiogram (ECG), what electrical event does the QRS complex represent?",
    options: [
      "Atrial depolarisation",
      "Ventricular depolarisation",
      "Ventricular repolarisation",
      "Atrial repolarisation",
    ],
    correctOptionIndex: 1,
    detailedSolution:
      "In a standard ECG, the P-wave represents atrial depolarisation, the QRS complex represents ventricular depolarisation (which initiates ventricular contraction), and the T-wave represents ventricular repolarisation.",
    incorrectOptionExplanations: {
      0: "Atrial depolarisation is represented by the P-wave.",
      2: "Ventricular repolarisation is represented by the T-wave.",
      3: "Atrial repolarisation is masked by the larger QRS complex and is not shown as a separate wave.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },
  {
    id: "nf-zoo-002",
    subjectId: "zoology",
    chapterId: "zoo-ch4",
    chapterTitle: "Locomotion, Neural Control & Chemical Coordination",
    topicId: "zoo-t4",
    topicTitle: "Sliding Filament Theory, Nerve Impulse & Endocrine Glands",
    difficulty: "moderate",
    questionText:
      "During skeletal muscle contraction according to the sliding filament theory, which band retains its original length?",
    options: ["I-band", "H-zone", "A-band", "Sarcomere"],
    correctOptionIndex: 2,
    detailedSolution:
      "As thin actin filaments slide inward over thick myosin filaments, the I-band and H-zone shorten and the sarcomere length decreases, while the A-band (which corresponds to the length of thick myosin filaments) remains constant.",
    incorrectOptionExplanations: {
      0: "The I-band shortens as actin filaments are pulled toward the centre of the sarcomere.",
      1: "The H-zone narrows and may disappear during maximal contraction.",
      3: "The sarcomere (distance between two Z-lines) shortens during contraction.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },
  {
    id: "nf-zoo-003",
    subjectId: "zoology",
    chapterId: "zoo-ch5",
    chapterTitle: "Human Reproduction & Reproductive Health",
    topicId: "zoo-t5",
    topicTitle: "Gametogenesis, Menstrual Cycle, Pregnancy & ART",
    difficulty: "moderate",
    questionText:
      "A sharp mid-cycle surge of which hormone directly triggers rupture of the Graafian follicle and ovulation?",
    options: ["Progesterone", "Luteinising Hormone (LH)", "Oxytocin", "Prolactin"],
    correctOptionIndex: 1,
    detailedSolution:
      "Rapid secretion of LH leading to its maximum level around the 14th day of a 28-day menstrual cycle (the LH surge) induces rupture of the mature Graafian follicle and release of the secondary oocyte (ovulation).",
    incorrectOptionExplanations: {
      0: "Progesterone rises mainly during the luteal phase after ovulation to maintain the endometrium.",
      2: "Oxytocin stimulates uterine contractions during parturition and milk ejection, not ovulation.",
      3: "Prolactin promotes milk synthesis in mammary glands after childbirth.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },
  {
    id: "nf-zoo-004",
    subjectId: "zoology",
    chapterId: "zoo-ch7",
    chapterTitle: "Biotechnology: Principles & Applications",
    topicId: "zoo-t7",
    topicTitle: "Recombinant DNA, PCR, Vectors, Bt Crops & Gene Therapy",
    difficulty: "tough",
    questionText:
      "In the cloning vector pBR322, insertion of foreign DNA at the BamHI restriction site results in insertional inactivation of which gene?",
    options: [
      "Ampicillin resistance gene (ampR)",
      "Tetracycline resistance gene (tetR)",
      "Origin of replication (ori)",
      "rop gene",
    ],
    correctOptionIndex: 1,
    detailedSolution:
      "In pBR322, the BamHI and SalI restriction sites lie within the tetracycline resistance gene (tetR). Inserting foreign DNA at BamHI inactivates tetR while leaving ampR intact, allowing selection of recombinants.",
    incorrectOptionExplanations: {
      0: "PstI and PvuI sites lie inside ampR; BamHI does not disrupt ampicillin resistance.",
      2: "Disrupting ori would prevent plasmid replication altogether rather than serving as a selectable marker.",
      3: "The rop gene contains the PvuII site and encodes proteins involved in plasmid replication control.",
    },
    sourceType: "original_neetflare",
    verificationStatus: "verified",
  },
];

/**
 * Verified PYQ Topic Mapping (concept-level mapping only — zero fabricated historical questions
 * and zero invented exam years; references official NTA NEET UG archives).
 */
export const VERIFIED_PYQ_TOPIC_MAPPINGS: PyqTopicMappingEntry[] = [
  {
    id: "pyq-map-phy-1",
    subjectId: "physics",
    chapterId: "phy-ch1",
    chapterTitle: "Units, Dimensions and Measurements",
    topicId: "phy-t1",
    topicTitle: "SI Units, Dimensional Analysis & Significant Figures",
    conceptTested: "Dimensional formulas of derived quantities & percentage error propagation",
    questionType: "Numerical",
    difficulty: "easy",
    officialReferenceNote: "Refer to official NTA NEET UG Question Paper Archive (neet.nta.nic.in)",
    verifiedTrendNote: "Recurring foundational topic in official NTA NEET UG Physics papers.",
  },
  {
    id: "pyq-map-phy-2",
    subjectId: "physics",
    chapterId: "phy-ch11",
    chapterTitle: "Current Electricity",
    topicId: "phy-t12",
    topicTitle: "Ohm's Law, Kirchhoff's Rules & Wheatstone Bridge",
    conceptTested: "Equivalent resistance, Wheatstone bridge balance & power dissipation",
    questionType: "Numerical",
    difficulty: "moderate",
    officialReferenceNote: "Refer to official NTA NEET UG Question Paper Archive (neet.nta.nic.in)",
    verifiedTrendNote: "Consistently high-weightage Class 12 Physics chapter.",
  },
  {
    id: "pyq-map-chem-1",
    subjectId: "chemistry",
    chapterId: "chem-ch4",
    chapterTitle: "Classification of Elements & Chemical Bonding",
    topicId: "chem-t4",
    topicTitle: "Periodic Trends, VSEPR, Hybridisation & MOT",
    conceptTested: "Hybridisation, lone-pair geometry (VSEPR) & bond order via MOT",
    questionType: "Match-the-Following",
    difficulty: "moderate",
    officialReferenceNote: "Refer to official NTA NEET UG Question Paper Archive (neet.nta.nic.in)",
    verifiedTrendNote: "Frequently tested via Match-the-Following and Statement I/II formats.",
  },
  {
    id: "pyq-map-chem-2",
    subjectId: "chemistry",
    chapterId: "chem-ch7",
    chapterTitle: "Oxygen & Nitrogen Containing Organic Compounds",
    topicId: "chem-t7",
    topicTitle: "Alcohols, Phenols, Aldehydes, Ketones, Acids & Amines",
    conceptTested: "NCERT named reactions (Aldol, Cannizzaro, Gabriel phthalimide, Hinsberg test)",
    questionType: "Conceptual",
    difficulty: "moderate",
    officialReferenceNote: "Refer to official NTA NEET UG Question Paper Archive (neet.nta.nic.in)",
    verifiedTrendNote: "Core Class 12 Organic Chemistry testing area directly anchored in NCERT.",
  },
  {
    id: "pyq-map-bot-1",
    subjectId: "botany",
    chapterId: "bot-ch6",
    chapterTitle: "Principles of Inheritance & Molecular Basis of Inheritance",
    topicId: "bot-t6",
    topicTitle: "Mendelian Genetics, Linkage, DNA Replication & Lac Operon",
    conceptTested: "Lac operon regulation, genetic code properties & pedigree/disorder mapping",
    questionType: "Statement / Assertion-Reason",
    difficulty: "moderate",
    officialReferenceNote: "Refer to official NTA NEET UG Question Paper Archive (neet.nta.nic.in)",
    verifiedTrendNote: "One of the highest-yield Botany units in official NEET UG papers.",
  },
  {
    id: "pyq-map-zoo-1",
    subjectId: "zoology",
    chapterId: "zoo-ch7",
    chapterTitle: "Biotechnology: Principles & Applications",
    topicId: "zoo-t7",
    topicTitle: "Recombinant DNA, PCR, Vectors, Bt Crops & Gene Therapy",
    conceptTested: "pBR322 selectable markers, restriction enzymes, PCR steps & RNAi/Bt toxin",
    questionType: "Statement / Assertion-Reason",
    difficulty: "moderate",
    officialReferenceNote: "Refer to official NTA NEET UG Question Paper Archive (neet.nta.nic.in)",
    verifiedTrendNote: "High-frequency NCERT line-by-line testing area in Zoology.",
  },
];
