import type { NeetSubjectId } from "@/config/examProfile";

export interface SyllabusTopic {
  id: string;
  subjectId: NeetSubjectId;
  unitId: string;
  chapterId: string;
  title: string;
  subtopics: string[];
  ncertRef: string;
  highYieldTag?: boolean;
}

export interface SyllabusChapter {
  id: string;
  subjectId: NeetSubjectId;
  unitId: string;
  title: string;
  classLevel: "Class 11" | "Class 12";
  topics: SyllabusTopic[];
}

export interface SyllabusUnit {
  id: string;
  subjectId: NeetSubjectId;
  unitNumber: number;
  title: string;
  chapters: SyllabusChapter[];
}

export interface SyllabusDataset {
  version: string;
  lastUpdated: string;
  sourceNote: string;
  units: SyllabusUnit[];
}

/**
 * Latest officially published NMC NEET UG rationalized syllabus baseline
 * (excluding chapters removed by NMC; editable via Admin Syllabus Manager in Stage 9
 * when NTA publishes the official NEET UG 2027 Information Bulletin).
 */
export const NEET_2027_SYLLABUS_BASELINE: SyllabusDataset = {
  version: "NMC-Baseline-2026.1 (Pending NTA 2027 Official Bulletin)",
  lastUpdated: "2027-01-01",
  sourceNote:
    "Aligned with the latest NMC rationalized NCERT syllabus. Outdated deleted chapters are excluded.",
  units: [
    // ===================== PHYSICS =====================
    {
      id: "phy-u1",
      subjectId: "physics",
      unitNumber: 1,
      title: "Physics and Measurement & Kinematics",
      chapters: [
        {
          id: "phy-ch1",
          subjectId: "physics",
          unitId: "phy-u1",
          title: "Units, Dimensions and Measurements",
          classLevel: "Class 11",
          topics: [
            {
              id: "phy-t1",
              subjectId: "physics",
              unitId: "phy-u1",
              chapterId: "phy-ch1",
              title: "SI Units, Dimensional Analysis & Significant Figures",
              subtopics: ["Fundamental & derived units", "Dimensional homogeneity", "Least count & error propagation"],
              ncertRef: "NCERT Class 11 Physics — Ch. 1",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "phy-ch2",
          subjectId: "physics",
          unitId: "phy-u1",
          title: "Kinematics (1D & 2D Motion)",
          classLevel: "Class 11",
          topics: [
            {
              id: "phy-t2",
              subjectId: "physics",
              unitId: "phy-u1",
              chapterId: "phy-ch2",
              title: "Motion in a Straight Line & Graphs",
              subtopics: ["Position-time & velocity-time graphs", "Uniformly accelerated motion", "Relative velocity in 1D"],
              ncertRef: "NCERT Class 11 Physics — Ch. 2",
            },
            {
              id: "phy-t3",
              subjectId: "physics",
              unitId: "phy-u1",
              chapterId: "phy-ch2",
              title: "Motion in a Plane, Vectors & Projectile Motion",
              subtopics: ["Vector addition & resolution", "Projectile trajectory & range", "Uniform circular motion"],
              ncertRef: "NCERT Class 11 Physics — Ch. 3",
              highYieldTag: true,
            },
          ],
        },
      ],
    },
    {
      id: "phy-u2",
      subjectId: "physics",
      unitNumber: 2,
      title: "Laws of Motion, Work, Energy & Rotational Mechanics",
      chapters: [
        {
          id: "phy-ch3",
          subjectId: "physics",
          unitId: "phy-u2",
          title: "Laws of Motion",
          classLevel: "Class 11",
          topics: [
            {
              id: "phy-t4",
              subjectId: "physics",
              unitId: "phy-u2",
              chapterId: "phy-ch3",
              title: "Newton's Laws, Friction & Circular Dynamics",
              subtopics: ["Free-body diagrams & impulse", "Static & kinetic friction", "Banking of roads"],
              ncertRef: "NCERT Class 11 Physics — Ch. 4",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "phy-ch4",
          subjectId: "physics",
          unitId: "phy-u2",
          title: "Work, Energy and Power",
          classLevel: "Class 11",
          topics: [
            {
              id: "phy-t5",
              subjectId: "physics",
              unitId: "phy-u2",
              chapterId: "phy-ch4",
              title: "Work-Energy Theorem, Conservation & Collisions",
              subtopics: ["Conservative vs non-conservative forces", "Vertical circular motion", "Elastic & inelastic collisions"],
              ncertRef: "NCERT Class 11 Physics — Ch. 5",
            },
          ],
        },
        {
          id: "phy-ch5",
          subjectId: "physics",
          unitId: "phy-u2",
          title: "System of Particles & Rotational Motion",
          classLevel: "Class 11",
          topics: [
            {
              id: "phy-t6",
              subjectId: "physics",
              unitId: "phy-u2",
              chapterId: "phy-ch5",
              title: "Centre of Mass, Torque & Moment of Inertia",
              subtopics: ["Parallel & perpendicular axis theorems", "Angular momentum conservation", "Rolling motion"],
              ncertRef: "NCERT Class 11 Physics — Ch. 6",
              highYieldTag: true,
            },
          ],
        },
      ],
    },
    {
      id: "phy-u3",
      subjectId: "physics",
      unitNumber: 3,
      title: "Gravitation, Properties of Matter & Thermodynamics",
      chapters: [
        {
          id: "phy-ch6",
          subjectId: "physics",
          unitId: "phy-u3",
          title: "Gravitation",
          classLevel: "Class 11",
          topics: [
            {
              id: "phy-t7",
              subjectId: "physics",
              unitId: "phy-u3",
              chapterId: "phy-ch6",
              title: "Universal Gravitation, Satellites & Kepler's Laws",
              subtopics: ["Variation of g with altitude & depth", "Gravitational potential energy", "Escape & orbital velocity"],
              ncertRef: "NCERT Class 11 Physics — Ch. 7",
            },
          ],
        },
        {
          id: "phy-ch7",
          subjectId: "physics",
          unitId: "phy-u3",
          title: "Mechanical & Thermal Properties of Matter",
          classLevel: "Class 11",
          topics: [
            {
              id: "phy-t8",
              subjectId: "physics",
              unitId: "phy-u3",
              chapterId: "phy-ch7",
              title: "Elasticity, Fluids, Surface Tension & Heat Transfer",
              subtopics: ["Hooke's law & Young's modulus", "Bernoulli's principle & viscosity", "Thermal expansion & calorimetry"],
              ncertRef: "NCERT Class 11 Physics — Ch. 8–10",
            },
          ],
        },
        {
          id: "phy-ch8",
          subjectId: "physics",
          unitId: "phy-u3",
          title: "Thermodynamics & Kinetic Theory of Gases",
          classLevel: "Class 11",
          topics: [
            {
              id: "phy-t9",
              subjectId: "physics",
              unitId: "phy-u3",
              chapterId: "phy-ch8",
              title: "Laws of Thermodynamics & KTG",
              subtopics: ["Isothermal & adiabatic processes", "First & Second laws", "Degrees of freedom & RMS speed"],
              ncertRef: "NCERT Class 11 Physics — Ch. 11–12",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "phy-ch9",
          subjectId: "physics",
          unitId: "phy-u3",
          title: "Oscillations and Waves",
          classLevel: "Class 11",
          topics: [
            {
              id: "phy-t10",
              subjectId: "physics",
              unitId: "phy-u3",
              chapterId: "phy-ch9",
              title: "SHM, Standing Waves & Beats",
              subtopics: ["Spring-block & simple pendulum", "Energy in SHM", "Organ pipes & beats"],
              ncertRef: "NCERT Class 11 Physics — Ch. 13–14",
            },
          ],
        },
      ],
    },
    {
      id: "phy-u4",
      subjectId: "physics",
      unitNumber: 4,
      title: "Electromagnetism & Optics",
      chapters: [
        {
          id: "phy-ch10",
          subjectId: "physics",
          unitId: "phy-u4",
          title: "Electrostatics & Capacitance",
          classLevel: "Class 12",
          topics: [
            {
              id: "phy-t11",
              subjectId: "physics",
              unitId: "phy-u4",
              chapterId: "phy-ch10",
              title: "Electric Charges, Gauss's Law, Potential & Capacitors",
              subtopics: ["Coulomb's law & electric dipole", "Gauss's law applications", "Dielectrics & capacitor combinations"],
              ncertRef: "NCERT Class 12 Physics — Ch. 1–2",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "phy-ch11",
          subjectId: "physics",
          unitId: "phy-u4",
          title: "Current Electricity",
          classLevel: "Class 12",
          topics: [
            {
              id: "phy-t12",
              subjectId: "physics",
              unitId: "phy-u4",
              chapterId: "phy-ch11",
              title: "Ohm's Law, Kirchhoff's Rules & Wheatstone Bridge",
              subtopics: ["Drift velocity & resistivity", "Cells in series & parallel", "Meter bridge & electrical power"],
              ncertRef: "NCERT Class 12 Physics — Ch. 3",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "phy-ch12",
          subjectId: "physics",
          unitId: "phy-u4",
          title: "Magnetism, EMI & Alternating Current",
          classLevel: "Class 12",
          topics: [
            {
              id: "phy-t13",
              subjectId: "physics",
              unitId: "phy-u4",
              chapterId: "phy-ch12",
              title: "Moving Charges, Biot-Savart, Faraday's Law & LCR Circuits",
              subtopics: ["Ampere's circuital law & Lorentz force", "Lenz's law & self/mutual inductance", "AC resonance & transformers"],
              ncertRef: "NCERT Class 12 Physics — Ch. 4–7",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "phy-ch13",
          subjectId: "physics",
          unitId: "phy-u4",
          title: "EM Waves, Ray Optics & Wave Optics",
          classLevel: "Class 12",
          topics: [
            {
              id: "phy-t14",
              subjectId: "physics",
              unitId: "phy-u4",
              chapterId: "phy-ch13",
              title: "Mirrors, Lenses, YDSE, Diffraction & Polarisation",
              subtopics: ["Lens maker's formula & prism", "Optical instruments", "Young's double-slit interference & Brewster's law"],
              ncertRef: "NCERT Class 12 Physics — Ch. 8–10",
              highYieldTag: true,
            },
          ],
        },
      ],
    },
    {
      id: "phy-u5",
      subjectId: "physics",
      unitNumber: 5,
      title: "Modern Physics, Semiconductors & Experimental Skills",
      chapters: [
        {
          id: "phy-ch14",
          subjectId: "physics",
          unitId: "phy-u5",
          title: "Dual Nature, Atoms & Nuclei",
          classLevel: "Class 12",
          topics: [
            {
              id: "phy-t15",
              subjectId: "physics",
              unitId: "phy-u5",
              chapterId: "phy-ch14",
              title: "Photoelectric Effect, Bohr Model & Nuclear Binding Energy",
              subtopics: ["Einstein's photoelectric equation & de Broglie wavelength", "Hydrogen spectral series", "Mass defect, fission & fusion"],
              ncertRef: "NCERT Class 12 Physics — Ch. 11–13",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "phy-ch15",
          subjectId: "physics",
          unitId: "phy-u5",
          title: "Electronic Devices & Experimental Skills",
          classLevel: "Class 12",
          topics: [
            {
              id: "phy-t16",
              subjectId: "physics",
              unitId: "phy-u5",
              chapterId: "phy-ch15",
              title: "Semiconductor Diodes, Logic Gates & NMC Lab Instruments",
              subtopics: ["p-n junction & rectifiers", "AND, OR, NOT, NAND, NOR logic gates", "Vernier callipers, screw gauge & galvanometer conversion"],
              ncertRef: "NCERT Class 12 Physics — Ch. 14 + NMC Unit 20",
              highYieldTag: true,
            },
          ],
        },
      ],
    },

    // ===================== CHEMISTRY =====================
    {
      id: "chem-u1",
      subjectId: "chemistry",
      unitNumber: 1,
      title: "Physical Chemistry",
      chapters: [
        {
          id: "chem-ch1",
          subjectId: "chemistry",
          unitId: "chem-u1",
          title: "Some Basic Concepts & Atomic Structure",
          classLevel: "Class 11",
          topics: [
            {
              id: "chem-t1",
              subjectId: "chemistry",
              unitId: "chem-u1",
              chapterId: "chem-ch1",
              title: "Mole Concept, Stoichiometry & Quantum Mechanical Atom",
              subtopics: ["Limiting reagent & concentration terms", "Quantum numbers & orbital shapes", "Electronic configuration rules"],
              ncertRef: "NCERT Class 11 Chemistry — Ch. 1–2",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "chem-ch2",
          subjectId: "chemistry",
          unitId: "chem-u1",
          title: "Chemical Thermodynamics & Equilibrium",
          classLevel: "Class 11",
          topics: [
            {
              id: "chem-t2",
              subjectId: "chemistry",
              unitId: "chem-u1",
              chapterId: "chem-ch2",
              title: "Enthalpy, Gibbs Free Energy, Kp/Kc & Ionic Equilibrium",
              subtopics: ["Hess's law & spontaneity", "Le Chatelier's principle", "pH, buffers & solubility product (Ksp)"],
              ncertRef: "NCERT Class 11 Chemistry — Ch. 5–6",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "chem-ch3",
          subjectId: "chemistry",
          unitId: "chem-u1",
          title: "Solutions, Electrochemistry & Chemical Kinetics",
          classLevel: "Class 12",
          topics: [
            {
              id: "chem-t3",
              subjectId: "chemistry",
              unitId: "chem-u1",
              chapterId: "chem-ch3",
              title: "Colligative Properties, Nernst Equation & Rate Laws",
              subtopics: ["Raoult's law & van't Hoff factor", "Kohlrausch's law & Nernst equation", "Order of reaction & Arrhenius equation"],
              ncertRef: "NCERT Class 12 Chemistry — Ch. 1–3",
              highYieldTag: true,
            },
          ],
        },
      ],
    },
    {
      id: "chem-u2",
      subjectId: "chemistry",
      unitNumber: 2,
      title: "Inorganic Chemistry",
      chapters: [
        {
          id: "chem-ch4",
          subjectId: "chemistry",
          unitId: "chem-u2",
          title: "Classification of Elements & Chemical Bonding",
          classLevel: "Class 11",
          topics: [
            {
              id: "chem-t4",
              subjectId: "chemistry",
              unitId: "chem-u2",
              chapterId: "chem-ch4",
              title: "Periodic Trends, VSEPR, Hybridisation & MOT",
              subtopics: ["Ionisation enthalpy & electron gain enthalpy", "Molecular geometry & dipole moment", "Bond order via MOT"],
              ncertRef: "NCERT Class 11 Chemistry — Ch. 3–4",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "chem-ch5",
          subjectId: "chemistry",
          unitId: "chem-u2",
          title: "p-Block, d & f-Block Elements & Coordination Compounds",
          classLevel: "Class 12",
          topics: [
            {
              id: "chem-t5",
              subjectId: "chemistry",
              unitId: "chem-u2",
              chapterId: "chem-ch5",
              title: "Group 13–18 Trends, Transition Metals & Crystal Field Theory",
              subtopics: ["Lanthanoid contraction & KMnO4/K2Cr2O7", "IUPAC naming & isomerism of complexes", "VBT & CFT splitting"],
              ncertRef: "NCERT Class 12 Chemistry — Ch. 4–5 + NMC p-Block",
              highYieldTag: true,
            },
          ],
        },
      ],
    },
    {
      id: "chem-u3",
      subjectId: "chemistry",
      unitNumber: 3,
      title: "Organic Chemistry & Practical Principles",
      chapters: [
        {
          id: "chem-ch6",
          subjectId: "chemistry",
          unitId: "chem-u3",
          title: "GOC, Hydrocarbons & Haloalkanes",
          classLevel: "Class 11",
          topics: [
            {
              id: "chem-t6",
              subjectId: "chemistry",
              unitId: "chem-u3",
              chapterId: "chem-ch6",
              title: "Electronic Effects, Isomerism, Alkenes/Alkynes & SN1/SN2",
              subtopics: ["Inductive, resonance & hyperconjugation", "Markovnikov & ozonolysis", "SN1 vs SN2 & elimination"],
              ncertRef: "NCERT Class 11 Ch. 8–9 & Class 12 Ch. 6",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "chem-ch7",
          subjectId: "chemistry",
          unitId: "chem-u3",
          title: "Oxygen & Nitrogen Containing Organic Compounds",
          classLevel: "Class 12",
          topics: [
            {
              id: "chem-t7",
              subjectId: "chemistry",
              unitId: "chem-u3",
              chapterId: "chem-ch7",
              title: "Alcohols, Phenols, Aldehydes, Ketones, Acids & Amines",
              subtopics: ["Aldol, Cannizzaro & named reactions", "Acidity of phenols & carboxylic acids", "Diazonium salts & Hinsberg test"],
              ncertRef: "NCERT Class 12 Chemistry — Ch. 7–9",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "chem-ch8",
          subjectId: "chemistry",
          unitId: "chem-u3",
          title: "Biomolecules & Principles of Practical Chemistry",
          classLevel: "Class 12",
          topics: [
            {
              id: "chem-t8",
              subjectId: "chemistry",
              unitId: "chem-u3",
              chapterId: "chem-ch8",
              title: "Carbohydrates, Proteins, Nucleic Acids & Salt Analysis",
              subtopics: ["Glucose/fructose structures & peptide bonds", "Qualitative detection of N, S, halogens", "Cation/anion identification & titration"],
              ncertRef: "NCERT Class 12 Chemistry — Ch. 10 + NMC Unit 20",
            },
          ],
        },
      ],
    },

    // ===================== BOTANY =====================
    {
      id: "bot-u1",
      subjectId: "botany",
      unitNumber: 1,
      title: "Diversity in Living World & Plant Structural Organisation",
      chapters: [
        {
          id: "bot-ch1",
          subjectId: "botany",
          unitId: "bot-u1",
          title: "Living World, Biological Classification & Plant Kingdom",
          classLevel: "Class 11",
          topics: [
            {
              id: "bot-t1",
              subjectId: "botany",
              unitId: "bot-u1",
              chapterId: "bot-ch1",
              title: "Five-Kingdom Classification, Algae, Bryophytes, Pteridophytes & Gymnosperms",
              subtopics: ["Taxonomy & binomial nomenclature", "Monera, Protista, Fungi & Viruses", "Alternation of generations"],
              ncertRef: "NCERT Class 11 Biology — Ch. 1–3",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "bot-ch2",
          subjectId: "botany",
          unitId: "bot-u1",
          title: "Morphology & Anatomy of Flowering Plants",
          classLevel: "Class 11",
          topics: [
            {
              id: "bot-t2",
              subjectId: "botany",
              unitId: "bot-u1",
              chapterId: "bot-ch2",
              title: "Floral Families, Tissue Systems & Dicot/Monocot Anatomy",
              subtopics: ["Malvaceae, Cruciferae, Leguminosae, Compositae, Gramineae", "Vascular bundles", "Root, stem & leaf anatomy"],
              ncertRef: "NCERT Class 11 Biology — Ch. 5–6",
              highYieldTag: true,
            },
          ],
        },
      ],
    },
    {
      id: "bot-u2",
      subjectId: "botany",
      unitNumber: 2,
      title: "Cell Biology & Plant Physiology",
      chapters: [
        {
          id: "bot-ch3",
          subjectId: "botany",
          unitId: "bot-u2",
          title: "Cell: The Unit of Life & Cell Cycle / Division",
          classLevel: "Class 11",
          topics: [
            {
              id: "bot-t3",
              subjectId: "botany",
              unitId: "bot-u2",
              chapterId: "bot-ch3",
              title: "Organelles, Mitosis & Meiosis Stages",
              subtopics: ["Endomembrane system, mitochondria & plastids", "Prophase I sub-stages", "Significance of meiosis"],
              ncertRef: "NCERT Class 11 Biology — Ch. 8 & 10",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "bot-ch4",
          subjectId: "botany",
          unitId: "bot-u2",
          title: "Photosynthesis, Respiration & Plant Growth Regulators",
          classLevel: "Class 11",
          topics: [
            {
              id: "bot-t4",
              subjectId: "botany",
              unitId: "bot-u2",
              chapterId: "bot-ch4",
              title: "C3/C4 Pathways, Glycolysis/Krebs/ETS & PGRs",
              subtopics: ["Light reaction & Calvin cycle", "Oxidative phosphorylation & RQ", "Auxins, gibberellins, cytokinins, ethylene & ABA"],
              ncertRef: "NCERT Class 11 Biology — Ch. 11–13",
              highYieldTag: true,
            },
          ],
        },
      ],
    },
    {
      id: "bot-u3",
      subjectId: "botany",
      unitNumber: 3,
      title: "Plant Reproduction, Genetics, Microbes & Ecology",
      chapters: [
        {
          id: "bot-ch5",
          subjectId: "botany",
          unitId: "bot-u3",
          title: "Sexual Reproduction in Flowering Plants",
          classLevel: "Class 12",
          topics: [
            {
              id: "bot-t5",
              subjectId: "botany",
              unitId: "bot-u3",
              chapterId: "bot-ch5",
              title: "Microsporogenesis, Megasporogenesis & Double Fertilisation",
              subtopics: ["Pollen & embryo sac development", "Outbreeding devices", "Endosperm, embryo & apomixis"],
              ncertRef: "NCERT Class 12 Biology — Ch. 1",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "bot-ch6",
          subjectId: "botany",
          unitId: "bot-u3",
          title: "Principles of Inheritance & Molecular Basis of Inheritance",
          classLevel: "Class 12",
          topics: [
            {
              id: "bot-t6",
              subjectId: "botany",
              unitId: "bot-u3",
              chapterId: "bot-ch6",
              title: "Mendelian Genetics, Linkage, DNA Replication & Lac Operon",
              subtopics: ["Pedigree analysis & chromosomal disorders", "Transcription, genetic code & translation", "DNA fingerprinting"],
              ncertRef: "NCERT Class 12 Biology — Ch. 4–5",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "bot-ch7",
          subjectId: "botany",
          unitId: "bot-u3",
          title: "Microbes in Human Welfare & Ecology",
          classLevel: "Class 12",
          topics: [
            {
              id: "bot-t7",
              subjectId: "botany",
              unitId: "bot-u3",
              chapterId: "bot-ch7",
              title: "Biofertilisers, Population Interactions, Ecosystems & Biodiversity",
              subtopics: ["Sewage treatment & biogas", "Exponential vs logistic growth", "Ecological pyramids & in-situ/ex-situ conservation"],
              ncertRef: "NCERT Class 12 Biology — Ch. 8, 11–13",
            },
          ],
        },
      ],
    },

    // ===================== ZOOLOGY =====================
    {
      id: "zoo-u1",
      subjectId: "zoology",
      unitNumber: 1,
      title: "Animal Kingdom, Structural Organisation & Biomolecules",
      chapters: [
        {
          id: "zoo-ch1",
          subjectId: "zoology",
          unitId: "zoo-u1",
          title: "Animal Kingdom & Frog Anatomy",
          classLevel: "Class 11",
          topics: [
            {
              id: "zoo-t1",
              subjectId: "zoology",
              unitId: "zoo-u1",
              chapterId: "zoo-ch1",
              title: "Non-Chordates, Chordates & Morphology/Anatomy of Frog",
              subtopics: ["Symmetry, coelom & phylum characteristics", "Vertebrate classes", "Frog digestive, circulatory & nervous systems"],
              ncertRef: "NCERT Class 11 Biology — Ch. 4 & 7",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "zoo-ch2",
          subjectId: "zoology",
          unitId: "zoo-u1",
          title: "Biomolecules (Enzymes & Macromolecules)",
          classLevel: "Class 11",
          topics: [
            {
              id: "zoo-t2",
              subjectId: "zoology",
              unitId: "zoo-u1",
              chapterId: "zoo-ch2",
              title: "Proteins, Polysaccharides, Nucleic Acids & Enzyme Kinetics",
              subtopics: ["Primary to quaternary protein structure", "Enzyme classification & cofactors", "Competitive inhibition"],
              ncertRef: "NCERT Class 11 Biology — Ch. 9",
              highYieldTag: true,
            },
          ],
        },
      ],
    },
    {
      id: "zoo-u2",
      subjectId: "zoology",
      unitNumber: 2,
      title: "Human Physiology",
      chapters: [
        {
          id: "zoo-ch3",
          subjectId: "zoology",
          unitId: "zoo-u2",
          title: "Breathing, Body Fluids & Excretory System",
          classLevel: "Class 11",
          topics: [
            {
              id: "zoo-t3",
              subjectId: "zoology",
              unitId: "zoo-u2",
              chapterId: "zoo-ch3",
              title: "Respiratory Volumes, Cardiac Cycle & Counter-Current Mechanism",
              subtopics: ["Oxygen-haemoglobin dissociation curve", "ECG & double circulation", "Nephron function & RAAS regulation"],
              ncertRef: "NCERT Class 11 Biology — Ch. 14–16",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "zoo-ch4",
          subjectId: "zoology",
          unitId: "zoo-u2",
          title: "Locomotion, Neural Control & Chemical Coordination",
          classLevel: "Class 11",
          topics: [
            {
              id: "zoo-t4",
              subjectId: "zoology",
              unitId: "zoo-u2",
              chapterId: "zoo-ch4",
              title: "Sliding Filament Theory, Nerve Impulse & Endocrine Glands",
              subtopics: ["Sarcomere & joints", "Action potential & synapse", "Pituitary, thyroid, adrenal & pancreatic hormones"],
              ncertRef: "NCERT Class 11 Biology — Ch. 17–19",
              highYieldTag: true,
            },
          ],
        },
      ],
    },
    {
      id: "zoo-u3",
      subjectId: "zoology",
      unitNumber: 3,
      title: "Human Reproduction, Evolution, Health & Biotechnology",
      chapters: [
        {
          id: "zoo-ch5",
          subjectId: "zoology",
          unitId: "zoo-u3",
          title: "Human Reproduction & Reproductive Health",
          classLevel: "Class 12",
          topics: [
            {
              id: "zoo-t5",
              subjectId: "zoology",
              unitId: "zoo-u3",
              chapterId: "zoo-ch5",
              title: "Gametogenesis, Menstrual Cycle, Pregnancy & ART",
              subtopics: ["Spermatogenesis vs oogenesis", "Hormonal control of menstrual cycle", "Contraceptives, STIs & IVF/ZIFT/GIFT"],
              ncertRef: "NCERT Class 12 Biology — Ch. 2–3",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "zoo-ch6",
          subjectId: "zoology",
          unitId: "zoo-u3",
          title: "Evolution & Human Health and Disease",
          classLevel: "Class 12",
          topics: [
            {
              id: "zoo-t6",
              subjectId: "zoology",
              unitId: "zoo-u3",
              chapterId: "zoo-ch6",
              title: "Hardy-Weinberg Principle, Immunity, AIDS & Cancer",
              subtopics: ["Natural selection & human evolution", "Innate vs acquired immunity & antibodies", "Malaria life cycle & vaccines"],
              ncertRef: "NCERT Class 12 Biology — Ch. 6–7",
              highYieldTag: true,
            },
          ],
        },
        {
          id: "zoo-ch7",
          subjectId: "zoology",
          unitId: "zoo-u3",
          title: "Biotechnology: Principles & Applications",
          classLevel: "Class 12",
          topics: [
            {
              id: "zoo-t7",
              subjectId: "zoology",
              unitId: "zoo-u3",
              chapterId: "zoo-ch7",
              title: "Recombinant DNA, PCR, Vectors, Bt Crops & Gene Therapy",
              subtopics: ["Restriction enzymes & gel electrophoresis", "pBR322 & selectable markers", "Human insulin, RNAi & ADA deficiency"],
              ncertRef: "NCERT Class 12 Biology — Ch. 9–10",
              highYieldTag: true,
            },
          ],
        },
      ],
    },
  ],
};

export function getAllSyllabusTopics(dataset: SyllabusDataset = NEET_2027_SYLLABUS_BASELINE): SyllabusTopic[] {
  const result: SyllabusTopic[] = [];
  for (const unit of dataset.units) {
    for (const chapter of unit.chapters) {
      for (const topic of chapter.topics) {
        result.push(topic);
      }
    }
  }
  return result;
}

export function getTopicsBySubject(
  subjectId: NeetSubjectId,
  dataset: SyllabusDataset = NEET_2027_SYLLABUS_BASELINE
): SyllabusTopic[] {
  return getAllSyllabusTopics(dataset).filter((t) => t.subjectId === subjectId);
}
