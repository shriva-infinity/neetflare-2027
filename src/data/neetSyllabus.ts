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
 * Complete 82-chapter, 246-topic NMC rationalized NEET UG syllabus baseline
 * covering Physics (29), Chemistry (21), Botany (17), and Zoology (15).
 */
export const NEET_2027_SYLLABUS_BASELINE: SyllabusDataset = {
  "version": "NMC-Master-Rationalized-2026/27 (50 NMC Units · 82 Chapters)",
  "lastUpdated": "2027-01-02",
  "sourceNote": "Complete NMC rationalized NEET UG syllabus (Physics 29 ch incl. Experimental Skills, Chemistry 21 ch incl. Practical Chemistry, Botany 17 ch, Zoology 15 ch). NMC-deleted chapters and topics are excluded.",
  "units": [
    {
      "id": "phy-u1",
      "subjectId": "physics",
      "unitNumber": 1,
      "title": "Unit 1–2: Physics & Measurement, Kinematics",
      "chapters": [
        {
          "id": "phy-ch1",
          "subjectId": "physics",
          "unitId": "phy-u1",
          "title": "Units and Measurements",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch1-t1",
              "subjectId": "physics",
              "unitId": "phy-u1",
              "chapterId": "phy-ch1",
              "title": "SI Units & Measurement Systems",
              "subtopics": [
                "Fundamental and derived SI units",
                "System of units & dimensional symbols",
                "Order of magnitude estimates"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 1",
              "highYieldTag": true
            },
            {
              "id": "phy-ch1-t2",
              "subjectId": "physics",
              "unitId": "phy-u1",
              "chapterId": "phy-ch1",
              "title": "Significant Figures & Error Analysis",
              "subtopics": [
                "Rules for significant figures & rounding",
                "Absolute, relative & percentage errors",
                "Error propagation in sum, product & powers",
                "Least count of measuring instruments"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 1",
              "highYieldTag": true
            },
            {
              "id": "phy-ch1-t3",
              "subjectId": "physics",
              "unitId": "phy-u1",
              "chapterId": "phy-ch1",
              "title": "Dimensional Analysis & Applications",
              "subtopics": [
                "Dimensional formulae of physical quantities",
                "Principle of dimensional homogeneity",
                "Checking equation correctness & unit conversion",
                "Limitations of dimensional analysis"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 1",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch2",
          "subjectId": "physics",
          "unitId": "phy-u1",
          "title": "Motion in a Straight Line",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch2-t1",
              "subjectId": "physics",
              "unitId": "phy-u1",
              "chapterId": "phy-ch2",
              "title": "Frame of Reference, Distance & Displacement",
              "subtopics": [
                "Path length vs displacement",
                "Average speed vs average velocity",
                "Instantaneous velocity & acceleration"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 2",
              "highYieldTag": true
            },
            {
              "id": "phy-ch2-t2",
              "subjectId": "physics",
              "unitId": "phy-u1",
              "chapterId": "phy-ch2",
              "title": "Kinematic Graphs & Uniform Acceleration",
              "subtopics": [
                "Position-time (x-t) & velocity-time (v-t) graphs",
                "Area under v-t and a-t curves",
                "Equations of uniformly accelerated motion",
                "Motion under gravity & free fall"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 2",
              "highYieldTag": true
            },
            {
              "id": "phy-ch2-t3",
              "subjectId": "physics",
              "unitId": "phy-u1",
              "chapterId": "phy-ch2",
              "title": "Relative Velocity in One Dimension",
              "subtopics": [
                "Relative velocity of two moving bodies",
                "Overtaking & meeting-point problems",
                "Stopping distance & reaction time"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 2",
              "highYieldTag": false
            }
          ]
        },
        {
          "id": "phy-ch3",
          "subjectId": "physics",
          "unitId": "phy-u1",
          "title": "Motion in a Plane",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch3-t1",
              "subjectId": "physics",
              "unitId": "phy-u1",
              "chapterId": "phy-ch3",
              "title": "Scalars & Vectors in 2D/3D",
              "subtopics": [
                "Vector addition (triangle & parallelogram law)",
                "Resolution of vectors into rectangular components",
                "Scalar (dot) and vector (cross) products",
                "Relative velocity in 2D (rain-man & river-boat)"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 3",
              "highYieldTag": true
            },
            {
              "id": "phy-ch3-t2",
              "subjectId": "physics",
              "unitId": "phy-u1",
              "chapterId": "phy-ch3",
              "title": "Projectile Motion",
              "subtopics": [
                "Horizontal & oblique projectile equations",
                "Time of flight, maximum height & horizontal range",
                "Equation of parabolic trajectory",
                "Complementary angles of projection"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 3",
              "highYieldTag": true
            },
            {
              "id": "phy-ch3-t3",
              "subjectId": "physics",
              "unitId": "phy-u1",
              "chapterId": "phy-ch3",
              "title": "Uniform Circular Motion",
              "subtopics": [
                "Angular displacement, velocity & acceleration",
                "Relation v = rω and centripetal acceleration",
                "Tangential vs radial acceleration"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 3",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "phy-u2",
      "subjectId": "physics",
      "unitNumber": 2,
      "title": "Unit 3–4: Laws of Motion, Work, Energy & Power",
      "chapters": [
        {
          "id": "phy-ch4",
          "subjectId": "physics",
          "unitId": "phy-u2",
          "title": "Laws of Motion",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch4-t1",
              "subjectId": "physics",
              "unitId": "phy-u2",
              "chapterId": "phy-ch4",
              "title": "Newton's Laws, Inertia & Momentum",
              "subtopics": [
                "First law & inertia frames",
                "Second law F = dp/dt & impulse-momentum theorem",
                "Third law & conservation of linear momentum",
                "Connected blocks, pulleys & apparent weight in lifts"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 4",
              "highYieldTag": true
            },
            {
              "id": "phy-ch4-t2",
              "subjectId": "physics",
              "unitId": "phy-u2",
              "chapterId": "phy-ch4",
              "title": "Friction & Equilibrium of Concurrent Forces",
              "subtopics": [
                "Static, limiting & kinetic friction laws",
                "Angle of friction & angle of repose",
                "Motion on rough inclined planes",
                "Lami's theorem & equilibrium of forces"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 4",
              "highYieldTag": true
            },
            {
              "id": "phy-ch4-t3",
              "subjectId": "physics",
              "unitId": "phy-u2",
              "chapterId": "phy-ch4",
              "title": "Dynamics of Uniform Circular Motion",
              "subtopics": [
                "Centripetal force on horizontal circular track",
                "Banking of roads (smooth & rough)",
                "Conical pendulum & vertical circular motion basics"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 4",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch5",
          "subjectId": "physics",
          "unitId": "phy-u2",
          "title": "Work, Energy and Power",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch5-t1",
              "subjectId": "physics",
              "unitId": "phy-u2",
              "chapterId": "phy-ch5",
              "title": "Work Done & Work-Energy Theorem",
              "subtopics": [
                "Work by constant force W = F·s",
                "Work by variable force (area under F-x graph)",
                "Work-energy theorem for variable forces"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 5",
              "highYieldTag": true
            },
            {
              "id": "phy-ch5-t2",
              "subjectId": "physics",
              "unitId": "phy-u2",
              "chapterId": "phy-ch5",
              "title": "Potential Energy, Springs & Conservation of Energy",
              "subtopics": [
                "Conservative vs non-conservative forces",
                "Gravitational & spring elastic potential energy",
                "Conservation of mechanical energy",
                "Vertical circular motion critical speeds"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 5",
              "highYieldTag": true
            },
            {
              "id": "phy-ch5-t3",
              "subjectId": "physics",
              "unitId": "phy-u2",
              "chapterId": "phy-ch5",
              "title": "Power & Collisions",
              "subtopics": [
                "Average & instantaneous power P = F·v",
                "Elastic & inelastic collisions in 1D and 2D",
                "Coefficient of restitution & energy loss"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 5",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "phy-u3",
      "subjectId": "physics",
      "unitNumber": 3,
      "title": "Unit 5–6: Rotational Motion & Gravitation",
      "chapters": [
        {
          "id": "phy-ch6",
          "subjectId": "physics",
          "unitId": "phy-u3",
          "title": "System of Particles and Rotational Motion",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch6-t1",
              "subjectId": "physics",
              "unitId": "phy-u3",
              "chapterId": "phy-ch6",
              "title": "Centre of Mass & Linear Momentum",
              "subtopics": [
                "Centre of mass of two-particle & continuous bodies",
                "Motion of centre of mass & explosion problems",
                "Rigid body rotational kinematics"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 6",
              "highYieldTag": true
            },
            {
              "id": "phy-ch6-t2",
              "subjectId": "physics",
              "unitId": "phy-u3",
              "chapterId": "phy-ch6",
              "title": "Torque, Angular Momentum & Equilibrium",
              "subtopics": [
                "Torque τ = r × F and angular momentum L = r × p",
                "Conservation of angular momentum & applications",
                "Equilibrium of rigid bodies & couple"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 6",
              "highYieldTag": true
            },
            {
              "id": "phy-ch6-t3",
              "subjectId": "physics",
              "unitId": "phy-u3",
              "chapterId": "phy-ch6",
              "title": "Moment of Inertia & Axes Theorems",
              "subtopics": [
                "Radius of gyration & MI of standard bodies (rod, ring, disc, sphere, cylinder)",
                "Parallel axis theorem I = I_cm + Md²",
                "Perpendicular axis theorem Iz = Ix + Iy",
                "Rotational kinetic energy & work-energy in rotation"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 6",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch7",
          "subjectId": "physics",
          "unitId": "phy-u3",
          "title": "Gravitation",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch7-t1",
              "subjectId": "physics",
              "unitId": "phy-u3",
              "chapterId": "phy-ch7",
              "title": "Universal Law of Gravitation & Variation of g",
              "subtopics": [
                "Newton's law of gravitation & superposition",
                "Variation of g with altitude and depth",
                "Kepler's three laws of planetary motion"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 7",
              "highYieldTag": true
            },
            {
              "id": "phy-ch7-t2",
              "subjectId": "physics",
              "unitId": "phy-u3",
              "chapterId": "phy-ch7",
              "title": "Gravitational Potential & Potential Energy",
              "subtopics": [
                "Gravitational field intensity & potential",
                "Gravitational potential energy of system of masses",
                "Escape velocity from planets"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 7",
              "highYieldTag": true
            },
            {
              "id": "phy-ch7-t3",
              "subjectId": "physics",
              "unitId": "phy-u3",
              "chapterId": "phy-ch7",
              "title": "Motion of Satellites",
              "subtopics": [
                "Orbital velocity & time period of satellites",
                "Geostationary & polar satellites",
                "Kinetic, potential & total binding energy of satellites"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 7",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "phy-u4",
      "subjectId": "physics",
      "unitNumber": 4,
      "title": "Unit 7: Properties of Solids, Liquids & Thermal Matter",
      "chapters": [
        {
          "id": "phy-ch8",
          "subjectId": "physics",
          "unitId": "phy-u4",
          "title": "Mechanical Properties of Solids",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch8-t1",
              "subjectId": "physics",
              "unitId": "phy-u4",
              "chapterId": "phy-ch8",
              "title": "Elastic Behaviour & Stress-Strain Curve",
              "subtopics": [
                "Longitudinal, shearing & hydraulic stress/strain",
                "Hooke's law & proportional/elastic limits",
                "Ductile vs brittle materials & yield point"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 8",
              "highYieldTag": false
            },
            {
              "id": "phy-ch8-t2",
              "subjectId": "physics",
              "unitId": "phy-u4",
              "chapterId": "phy-ch8",
              "title": "Elastic Moduli",
              "subtopics": [
                "Young's modulus Y & wire elongation",
                "Bulk modulus B & compressibility",
                "Shear modulus (modulus of rigidity) G"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 8",
              "highYieldTag": true
            },
            {
              "id": "phy-ch8-t3",
              "subjectId": "physics",
              "unitId": "phy-u4",
              "chapterId": "phy-ch8",
              "title": "Elastic Potential Energy",
              "subtopics": [
                "Elastic energy stored per unit volume ½ × stress × strain",
                "Thermal stress in clamped rods",
                "Applications of elastic behaviour of beams"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 8",
              "highYieldTag": false
            }
          ]
        },
        {
          "id": "phy-ch9",
          "subjectId": "physics",
          "unitId": "phy-u4",
          "title": "Mechanical Properties of Fluids",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch9-t1",
              "subjectId": "physics",
              "unitId": "phy-u4",
              "chapterId": "phy-ch9",
              "title": "Fluid Statics & Pascal's Law",
              "subtopics": [
                "Pressure due to a fluid column P = hρg",
                "Pascal's law & hydraulic lift",
                "Gauge pressure, barometer & manometer"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 9",
              "highYieldTag": true
            },
            {
              "id": "phy-ch9-t2",
              "subjectId": "physics",
              "unitId": "phy-u4",
              "chapterId": "phy-ch9",
              "title": "Viscosity & Fluid Dynamics",
              "subtopics": [
                "Streamline vs turbulent flow & equation of continuity",
                "Bernoulli's principle & Torricelli's efflux speed",
                "Stokes' law & terminal velocity of spheres"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 9",
              "highYieldTag": true
            },
            {
              "id": "phy-ch9-t3",
              "subjectId": "physics",
              "unitId": "phy-u4",
              "chapterId": "phy-ch9",
              "title": "Surface Tension & Capillarity",
              "subtopics": [
                "Surface energy & surface tension relation",
                "Angle of contact & excess pressure in drops/bubbles",
                "Capillary rise formula h = 2T cosθ / (rρg)"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 9",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch10",
          "subjectId": "physics",
          "unitId": "phy-u4",
          "title": "Thermal Properties of Matter",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch10-t1",
              "subjectId": "physics",
              "unitId": "phy-u4",
              "chapterId": "phy-ch10",
              "title": "Temperature & Thermal Expansion",
              "subtopics": [
                "Celsius, Fahrenheit & Kelvin scale conversions",
                "Linear, area & volume thermal expansion (α, β, γ)",
                "Anomalous expansion of water"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 10",
              "highYieldTag": false
            },
            {
              "id": "phy-ch10-t2",
              "subjectId": "physics",
              "unitId": "phy-u4",
              "chapterId": "phy-ch10",
              "title": "Calorimetry & Change of State",
              "subtopics": [
                "Specific heat capacity & molar specific heat",
                "Latent heat of fusion & vaporisation",
                "Principle of calorimetry & phase diagrams"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 10",
              "highYieldTag": true
            },
            {
              "id": "phy-ch10-t3",
              "subjectId": "physics",
              "unitId": "phy-u4",
              "chapterId": "phy-ch10",
              "title": "Heat Transfer: Conduction, Convection & Radiation",
              "subtopics": [
                "Thermal conductivity, series & parallel rods",
                "Blackbody radiation, Stefan-Boltzmann & Wien's displacement law",
                "Newton's law of cooling (qualitative)"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 10",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "phy-u5",
      "subjectId": "physics",
      "unitNumber": 5,
      "title": "Unit 8–9: Thermodynamics & Kinetic Theory of Gases",
      "chapters": [
        {
          "id": "phy-ch11",
          "subjectId": "physics",
          "unitId": "phy-u5",
          "title": "Thermodynamics",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch11-t1",
              "subjectId": "physics",
              "unitId": "phy-u5",
              "chapterId": "phy-ch11",
              "title": "Thermal Equilibrium & First Law",
              "subtopics": [
                "Zeroth law & concept of temperature",
                "Internal energy U, heat Q & work W",
                "First law of thermodynamics ΔQ = ΔU + ΔW",
                "Mayer's relation Cp − Cv = R"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 11",
              "highYieldTag": true
            },
            {
              "id": "phy-ch11-t2",
              "subjectId": "physics",
              "unitId": "phy-u5",
              "chapterId": "phy-ch11",
              "title": "Thermodynamic Processes & Indicator Diagrams",
              "subtopics": [
                "Isobaric, isochoric, isothermal & adiabatic processes",
                "Work done from P-V indicator diagrams",
                "Polytropic & cyclic process efficiency"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 11",
              "highYieldTag": true
            },
            {
              "id": "phy-ch11-t3",
              "subjectId": "physics",
              "unitId": "phy-u5",
              "chapterId": "phy-ch11",
              "title": "Second Law of Thermodynamics",
              "subtopics": [
                "Reversible vs irreversible processes",
                "Kelvin-Planck & Clausius statements",
                "Direction of spontaneous heat flow"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 11",
              "highYieldTag": false
            }
          ]
        },
        {
          "id": "phy-ch12",
          "subjectId": "physics",
          "unitId": "phy-u5",
          "title": "Kinetic Theory of Gases",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch12-t1",
              "subjectId": "physics",
              "unitId": "phy-u5",
              "chapterId": "phy-ch12",
              "title": "Ideal Gas Equation & Kinetic Pressure",
              "subtopics": [
                "Equation of state of a perfect gas",
                "Assumptions of kinetic theory & pressure P = (1/3)ρv_rms²",
                "Kinetic interpretation of temperature"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 12",
              "highYieldTag": true
            },
            {
              "id": "phy-ch12-t2",
              "subjectId": "physics",
              "unitId": "phy-u5",
              "chapterId": "phy-ch12",
              "title": "Molecular Speeds & Equipartition of Energy",
              "subtopics": [
                "RMS, average & most probable speeds",
                "Law of equipartition of energy & degrees of freedom",
                "Specific heat capacities (Cv, Cp, γ) of monoatomic, diatomic & polyatomic gases"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 12",
              "highYieldTag": true
            },
            {
              "id": "phy-ch12-t3",
              "subjectId": "physics",
              "unitId": "phy-u5",
              "chapterId": "phy-ch12",
              "title": "Mean Free Path & Avogadro's Number",
              "subtopics": [
                "Concept & formula of mean free path λ",
                "Dependence of mean free path on pressure & temperature",
                "Gas mixtures equivalent γ"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 12",
              "highYieldTag": false
            }
          ]
        }
      ]
    },
    {
      "id": "phy-u6",
      "subjectId": "physics",
      "unitNumber": 6,
      "title": "Unit 10: Oscillations and Waves",
      "chapters": [
        {
          "id": "phy-ch13",
          "subjectId": "physics",
          "unitId": "phy-u6",
          "title": "Oscillations",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch13-t1",
              "subjectId": "physics",
              "unitId": "phy-u6",
              "chapterId": "phy-ch13",
              "title": "Periodic Motion & SHM Kinematics",
              "subtopics": [
                "Period, frequency & displacement as function of time",
                "SHM equation x = A sin(ωt + φ)",
                "Velocity, acceleration & phase relationships in SHM"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 13",
              "highYieldTag": true
            },
            {
              "id": "phy-ch13-t2",
              "subjectId": "physics",
              "unitId": "phy-u6",
              "chapterId": "phy-ch13",
              "title": "Force Law & Energy in SHM",
              "subtopics": [
                "Restoring force F = −kx & force constant",
                "Kinetic, potential & total energy vs displacement/time",
                "Frequency of energy oscillation (2f)"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 13",
              "highYieldTag": true
            },
            {
              "id": "phy-ch13-t3",
              "subjectId": "physics",
              "unitId": "phy-u6",
              "chapterId": "phy-ch13",
              "title": "Spring Systems & Simple Pendulum",
              "subtopics": [
                "Series and parallel spring combinations",
                "Simple pendulum time period T = 2π√(L/g)",
                "Effective gravity in accelerating frames"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 13",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch14",
          "subjectId": "physics",
          "unitId": "phy-u6",
          "title": "Waves",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "phy-ch14-t1",
              "subjectId": "physics",
              "unitId": "phy-u6",
              "chapterId": "phy-ch14",
              "title": "Progressive Wave Motion",
              "subtopics": [
                "Longitudinal vs transverse waves",
                "Displacement relation y(x,t) = A sin(kx − ωt + φ)",
                "Speed of transverse wave on string & sound in gas (Laplace correction)"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 14",
              "highYieldTag": true
            },
            {
              "id": "phy-ch14-t2",
              "subjectId": "physics",
              "unitId": "phy-u6",
              "chapterId": "phy-ch14",
              "title": "Superposition, Reflection & Standing Waves",
              "subtopics": [
                "Principle of superposition & phase difference",
                "Standing waves in stretched strings (harmonics)",
                "Open & closed organ pipes & end correction"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 14",
              "highYieldTag": true
            },
            {
              "id": "phy-ch14-t3",
              "subjectId": "physics",
              "unitId": "phy-u6",
              "chapterId": "phy-ch14",
              "title": "Beats",
              "subtopics": [
                "Beat frequency |f₁ − f₂|",
                "Waxing & waning of sound intensity",
                "Loading/filing tuning fork problems"
              ],
              "ncertRef": "NCERT Class 11 Physics — Ch. 14",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "phy-u7",
      "subjectId": "physics",
      "unitNumber": 7,
      "title": "Unit 11–12: Electrostatics & Current Electricity",
      "chapters": [
        {
          "id": "phy-ch15",
          "subjectId": "physics",
          "unitId": "phy-u7",
          "title": "Electric Charges and Fields",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch15-t1",
              "subjectId": "physics",
              "unitId": "phy-u7",
              "chapterId": "phy-ch15",
              "title": "Coulomb's Law & Electric Field",
              "subtopics": [
                "Quantisation & conservation of charge",
                "Coulomb's law in vacuum & dielectric medium",
                "Superposition principle & continuous charge distributions"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 1",
              "highYieldTag": true
            },
            {
              "id": "phy-ch15-t2",
              "subjectId": "physics",
              "unitId": "phy-u7",
              "chapterId": "phy-ch15",
              "title": "Electric Dipole & Field Lines",
              "subtopics": [
                "Properties of electric field lines",
                "Axial & equatorial field of an electric dipole",
                "Torque τ = p × E on a dipole in uniform electric field"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 1",
              "highYieldTag": true
            },
            {
              "id": "phy-ch15-t3",
              "subjectId": "physics",
              "unitId": "phy-u7",
              "chapterId": "phy-ch15",
              "title": "Electric Flux & Gauss's Law",
              "subtopics": [
                "Electric flux Φ = ∮E·dA",
                "Gauss's law & applications: infinite wire, plane sheet & spherical shell",
                "Symmetry-based flux problems (cubes, hemispheres)"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 1",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch16",
          "subjectId": "physics",
          "unitId": "phy-u7",
          "title": "Electrostatic Potential and Capacitance",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch16-t1",
              "subjectId": "physics",
              "unitId": "phy-u7",
              "chapterId": "phy-ch16",
              "title": "Electric Potential & Equipotential Surfaces",
              "subtopics": [
                "Potential due to point charge, dipole & charge system",
                "Relation E = −dV/dr & equipotential surface properties",
                "Electrostatic potential energy of point charges & dipole"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 2",
              "highYieldTag": true
            },
            {
              "id": "phy-ch16-t2",
              "subjectId": "physics",
              "unitId": "phy-u7",
              "chapterId": "phy-ch16",
              "title": "Conductors, Dielectrics & Parallel-Plate Capacitor",
              "subtopics": [
                "Electrostatic shielding & conductors in field",
                "Dielectric polarisation & capacitance with dielectric slabs",
                "Effect of battery connected vs disconnected"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 2",
              "highYieldTag": true
            },
            {
              "id": "phy-ch16-t3",
              "subjectId": "physics",
              "unitId": "phy-u7",
              "chapterId": "phy-ch16",
              "title": "Capacitor Networks & Energy Stored",
              "subtopics": [
                "Series & parallel combinations of capacitors",
                "Energy stored U = ½CV² & energy density ½ε₀E²",
                "Redistribution of charge & common potential"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 2",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch17",
          "subjectId": "physics",
          "unitId": "phy-u7",
          "title": "Current Electricity",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch17-t1",
              "subjectId": "physics",
              "unitId": "phy-u7",
              "chapterId": "phy-ch17",
              "title": "Drift Velocity, Ohm's Law & Resistivity",
              "subtopics": [
                "Electric current, drift velocity & mobility",
                "Ohmic vs non-ohmic conductors & V-I characteristics",
                "Temperature dependence of resistance & resistivity",
                "Electrical energy & power dissipation"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 3",
              "highYieldTag": true
            },
            {
              "id": "phy-ch17-t2",
              "subjectId": "physics",
              "unitId": "phy-u7",
              "chapterId": "phy-ch17",
              "title": "Resistor & Cell Combinations",
              "subtopics": [
                "Series & parallel resistor networks & symmetry",
                "EMF, terminal potential difference & internal resistance",
                "Cells in series and parallel"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 3",
              "highYieldTag": true
            },
            {
              "id": "phy-ch17-t3",
              "subjectId": "physics",
              "unitId": "phy-u7",
              "chapterId": "phy-ch17",
              "title": "Kirchhoff's Laws & Measuring Bridges",
              "subtopics": [
                "Kirchhoff's junction (KCL) & loop (KVL) rules",
                "Balanced Wheatstone bridge condition",
                "Meter bridge principle & calculations"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 3",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "phy-u8",
      "subjectId": "physics",
      "unitNumber": 8,
      "title": "Unit 13–15: Magnetism, EMI, AC & EM Waves",
      "chapters": [
        {
          "id": "phy-ch18",
          "subjectId": "physics",
          "unitId": "phy-u8",
          "title": "Moving Charges and Magnetism",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch18-t1",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch18",
              "title": "Biot-Savart Law & Ampere's Circuital Law",
              "subtopics": [
                "Magnetic field of straight wire & circular loop",
                "Ampere's circuital law & long straight solenoid",
                "Magnetic field on the axis of a current loop"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 4",
              "highYieldTag": true
            },
            {
              "id": "phy-ch18-t2",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch18",
              "title": "Lorentz Force & Motion of Charged Particles",
              "subtopics": [
                "Force on moving charge F = q(v × B) & helical/circular paths",
                "Force on current-carrying conductor in B-field",
                "Force per unit length between parallel currents & definition of ampere"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 4",
              "highYieldTag": true
            },
            {
              "id": "phy-ch18-t3",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch18",
              "title": "Torque on Loop & Moving Coil Galvanometer",
              "subtopics": [
                "Torque on current loop τ = M × B",
                "Moving coil galvanometer current & voltage sensitivity",
                "Conversion of galvanometer to ammeter & voltmeter"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 4",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch19",
          "subjectId": "physics",
          "unitId": "phy-u8",
          "title": "Magnetism and Matter",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch19-t1",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch19",
              "title": "Bar Magnet as Equivalent Solenoid",
              "subtopics": [
                "Magnetic dipole moment & axial/equatorial fields",
                "Magnetic field lines & Gauss's law for magnetism",
                "Torque & potential energy of bar magnet in uniform field"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 5",
              "highYieldTag": false
            },
            {
              "id": "phy-ch19-t2",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch19",
              "title": "Magnetisation & Magnetic Materials",
              "subtopics": [
                "Intensity of magnetisation, susceptibility χ & permeability μ",
                "Diamagnetic, paramagnetic & ferromagnetic properties",
                "Effect of temperature (Curie's law & Curie temperature)"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 5",
              "highYieldTag": true
            },
            {
              "id": "phy-ch19-t3",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch19",
              "title": "Magnetic Properties Comparison",
              "subtopics": [
                "Behaviour of materials in non-uniform magnetic fields",
                "Relative permeability μ_r = 1 + χ",
                "Soft vs hard ferromagnetic applications"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 5",
              "highYieldTag": false
            }
          ]
        },
        {
          "id": "phy-ch20",
          "subjectId": "physics",
          "unitId": "phy-u8",
          "title": "Electromagnetic Induction",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch20-t1",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch20",
              "title": "Faraday's Laws & Lenz's Law",
              "subtopics": [
                "Magnetic flux Φ = B·A cosθ",
                "Faraday's laws of electromagnetic induction",
                "Lenz's law & conservation of energy",
                "Eddy currents qualitatively"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 6",
              "highYieldTag": true
            },
            {
              "id": "phy-ch20-t2",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch20",
              "title": "Motional & Rotational EMF",
              "subtopics": [
                "Motional EMF ε = Bvl in moving rod",
                "Rotating rod/disc EMF ε = ½BωL²",
                "Induced charge q = ΔΦ/R independent of time"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 6",
              "highYieldTag": true
            },
            {
              "id": "phy-ch20-t3",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch20",
              "title": "Self & Mutual Inductance",
              "subtopics": [
                "Self-inductance of a long solenoid",
                "Mutual inductance of two coaxial solenoids",
                "Magnetic energy stored U = ½LI²"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 6",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch21",
          "subjectId": "physics",
          "unitId": "phy-u8",
          "title": "Alternating Current",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch21-t1",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch21",
              "title": "AC Fundamentals, RMS & Pure Elements",
              "subtopics": [
                "Peak, mean & RMS values of AC voltage/current",
                "Phasor diagrams for pure R, L and C circuits",
                "Inductive reactance XL and capacitive reactance XC"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 7",
              "highYieldTag": true
            },
            {
              "id": "phy-ch21-t2",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch21",
              "title": "LCR Series Circuit & Resonance",
              "subtopics": [
                "Impedance Z, phase angle φ & voltage phasors",
                "Resonance frequency f₀ = 1/(2π√LC) & sharpness",
                "Average power, power factor cos φ & wattless current"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 7",
              "highYieldTag": true
            },
            {
              "id": "phy-ch21-t3",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch21",
              "title": "AC Generator & Transformers",
              "subtopics": [
                "Working principle of AC generator",
                "Step-up & step-down transformer turn ratio",
                "Energy losses in practical transformers"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 7",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch22",
          "subjectId": "physics",
          "unitId": "phy-u8",
          "title": "Electromagnetic Waves",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch22-t1",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch22",
              "title": "Displacement Current & Maxwell's Equations",
              "subtopics": [
                "Need for displacement current I_d = ε₀ dΦ_E/dt",
                "Ampere-Maxwell law & symmetry of E and B"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 8",
              "highYieldTag": false
            },
            {
              "id": "phy-ch22-t2",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch22",
              "title": "Properties of Electromagnetic Waves",
              "subtopics": [
                "Transverse nature & mutually perpendicular E, B, propagation",
                "Speed c = 1/√(μ₀ε₀) and relation E₀/B₀ = c",
                "Energy density, intensity & radiation pressure"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 8",
              "highYieldTag": true
            },
            {
              "id": "phy-ch22-t3",
              "subjectId": "physics",
              "unitId": "phy-u8",
              "chapterId": "phy-ch22",
              "title": "Electromagnetic Spectrum & Applications",
              "subtopics": [
                "Order of frequency & wavelength: Radio to Gamma rays",
                "Production & detection methods",
                "Medical, communication & industrial uses"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 8",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "phy-u9",
      "subjectId": "physics",
      "unitNumber": 9,
      "title": "Unit 16: Ray Optics & Wave Optics",
      "chapters": [
        {
          "id": "phy-ch23",
          "subjectId": "physics",
          "unitId": "phy-u9",
          "title": "Ray Optics and Optical Instruments",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch23-t1",
              "subjectId": "physics",
              "unitId": "phy-u9",
              "chapterId": "phy-ch23",
              "title": "Reflection & Refraction at Plane/Spherical Surfaces",
              "subtopics": [
                "Spherical mirror formula & linear magnification",
                "Snell's law, apparent depth & lateral shift",
                "Total internal reflection (TIR), critical angle & optical fibres"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 9",
              "highYieldTag": true
            },
            {
              "id": "phy-ch23-t2",
              "subjectId": "physics",
              "unitId": "phy-u9",
              "chapterId": "phy-ch23",
              "title": "Thin Lenses & Prisms",
              "subtopics": [
                "Refraction at spherical surface & Lens Maker's formula",
                "Thin lens formula, power & combination of thin lenses",
                "Refraction through prism & minimum deviation formula"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 9",
              "highYieldTag": true
            },
            {
              "id": "phy-ch23-t3",
              "subjectId": "physics",
              "unitId": "phy-u9",
              "chapterId": "phy-ch23",
              "title": "Optical Instruments",
              "subtopics": [
                "Simple & compound microscope magnifying power",
                "Astronomical telescope (refracting & reflecting)",
                "Tube length for normal adjustment vs near point"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 9",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch24",
          "subjectId": "physics",
          "unitId": "phy-u9",
          "title": "Wave Optics",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch24-t1",
              "subjectId": "physics",
              "unitId": "phy-u9",
              "chapterId": "phy-ch24",
              "title": "Huygens' Principle & Interference (YDSE)",
              "subtopics": [
                "Wavefront & laws of reflection/refraction via Huygens",
                "Coherent sources & constructive/destructive interference",
                "Young's double-slit fringe width β = λD/d & intensity distribution"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 10",
              "highYieldTag": true
            },
            {
              "id": "phy-ch24-t2",
              "subjectId": "physics",
              "unitId": "phy-u9",
              "chapterId": "phy-ch24",
              "title": "Single-Slit Diffraction",
              "subtopics": [
                "Condition for minima a sinθ = nλ",
                "Angular & linear width of central maximum",
                "Comparison of interference vs diffraction patterns"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 10",
              "highYieldTag": true
            },
            {
              "id": "phy-ch24-t3",
              "subjectId": "physics",
              "unitId": "phy-u9",
              "chapterId": "phy-ch24",
              "title": "Polarisation of Light",
              "subtopics": [
                "Plane-polarised light & polaroids",
                "Brewster's law tan i_p = μ",
                "Malus's law I = I₀ cos²θ"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 10",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "phy-u10",
      "subjectId": "physics",
      "unitNumber": 10,
      "title": "Unit 17–20: Modern Physics, Electronics & Experimental Skills",
      "chapters": [
        {
          "id": "phy-ch25",
          "subjectId": "physics",
          "unitId": "phy-u10",
          "title": "Dual Nature of Radiation and Matter",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch25-t1",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch25",
              "title": "Photoelectric Effect & Einstein's Equation",
              "subtopics": [
                "Work function, threshold frequency & stopping potential",
                "Einstein's photoelectric equation K_max = hν − φ₀",
                "Effect of intensity & frequency on photocurrent & K_max"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 11",
              "highYieldTag": true
            },
            {
              "id": "phy-ch25-t2",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch25",
              "title": "Photon Picture of Light",
              "subtopics": [
                "Photon energy E = hc/λ & momentum p = h/λ",
                "Photon flux & radiation force"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 11",
              "highYieldTag": false
            },
            {
              "id": "phy-ch25-t3",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch25",
              "title": "Matter Waves & de Broglie Wavelength",
              "subtopics": [
                "de Broglie relation λ = h/p = h/√(2mK)",
                "de Broglie wavelength of electrons accelerated by V",
                "Comparison of λ for electron, proton & α-particle"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 11",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch26",
          "subjectId": "physics",
          "unitId": "phy-u10",
          "title": "Atoms",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch26-t1",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch26",
              "title": "Rutherford Scattering & Bohr's Postulates",
              "subtopics": [
                "Distance of closest approach & impact parameter",
                "Bohr's angular momentum quantisation L = nh/(2π)",
                "Limitations of Bohr model"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 12",
              "highYieldTag": true
            },
            {
              "id": "phy-ch26-t2",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch26",
              "title": "Bohr Radius, Velocity & Energy Levels",
              "subtopics": [
                "r_n ∝ n²/Z, v_n ∝ Z/n, E_n = −13.6 Z²/n² eV",
                "Kinetic, potential & total energy ratios in Bohr orbits",
                "Excitation & ionisation potentials"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 12",
              "highYieldTag": true
            },
            {
              "id": "phy-ch26-t3",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch26",
              "title": "Hydrogen Emission Spectrum",
              "subtopics": [
                "Rydberg formula for spectral wavelengths",
                "Lyman (UV), Balmer (Visible), Paschen/Brackett/Pfund (IR)",
                "Maximum number of emission lines n(n−1)/2"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 12",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch27",
          "subjectId": "physics",
          "unitId": "phy-u10",
          "title": "Nuclei",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch27-t1",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch27",
              "title": "Nuclear Composition, Size & Density",
              "subtopics": [
                "Isotopes, isobars & isotones",
                "Nuclear radius R = R₀ A^(1/3)",
                "Nuclear density independence of mass number A"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 13",
              "highYieldTag": true
            },
            {
              "id": "phy-ch27-t2",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch27",
              "title": "Mass-Energy Equivalence & Binding Energy",
              "subtopics": [
                "Mass defect Δm & 1 u ≈ 931.5 MeV",
                "Binding energy per nucleon curve & stability",
                "Properties of strong nuclear force"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 13",
              "highYieldTag": true
            },
            {
              "id": "phy-ch27-t3",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch27",
              "title": "Nuclear Fission & Fusion",
              "subtopics": [
                "Q-value of nuclear reactions",
                "Nuclear fission chain reaction & reactor basics",
                "Nuclear fusion in stars & high-temperature requirement"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 13",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch28",
          "subjectId": "physics",
          "unitId": "phy-u10",
          "title": "Semiconductor Electronics",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch28-t1",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch28",
              "title": "Energy Bands & Intrinsic/Extrinsic Semiconductors",
              "subtopics": [
                "Conductors, insulators & semiconductors band gap",
                "Intrinsic vs n-type & p-type doping (n_e·n_h = n_i²)",
                "Drift & diffusion currents in semiconductors"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 14",
              "highYieldTag": true
            },
            {
              "id": "phy-ch28-t2",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch28",
              "title": "p-n Junction Diode & Special Diodes",
              "subtopics": [
                "Depletion layer, barrier potential & forward/reverse bias I-V curve",
                "Half-wave & full-wave rectifiers",
                "LED, photodiode, solar cell & Zener diode voltage regulator"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 14",
              "highYieldTag": true
            },
            {
              "id": "phy-ch28-t3",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch28",
              "title": "Digital Electronics & Logic Gates",
              "subtopics": [
                "Truth tables & symbols for NOT, OR, AND, NAND, NOR",
                "Universal gates (NAND & NOR combinations)",
                "Boolean waveform output problems"
              ],
              "ncertRef": "NCERT Class 12 Physics — Ch. 14",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "phy-ch29",
          "subjectId": "physics",
          "unitId": "phy-u10",
          "title": "Experimental Skills (NMC Unit 20)",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "phy-ch29-t1",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch29",
              "title": "Precision Measuring Instruments",
              "subtopics": [
                "Vernier calipers: least count, zero error & diameter measurement",
                "Screw gauge (micrometer): pitch, least count & thickness",
                "Simple pendulum L-T² graph & metre scale mass by moments"
              ],
              "ncertRef": "NMC NEET UG Physics Unit 20",
              "highYieldTag": true
            },
            {
              "id": "phy-ch29-t2",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch29",
              "title": "Mechanics, Thermal & Optics Experiments",
              "subtopics": [
                "Young's modulus (Searle's apparatus), capillary rise & terminal velocity",
                "Speed of sound using resonance tube & specific heat by mixtures",
                "Focal length of concave mirror/convex lens (u-v/parallax) & prism deviation"
              ],
              "ncertRef": "NMC NEET UG Physics Unit 20",
              "highYieldTag": true
            },
            {
              "id": "phy-ch29-t3",
              "subjectId": "physics",
              "unitId": "phy-u10",
              "chapterId": "phy-ch29",
              "title": "Electrical & Electronics Lab Experiments",
              "subtopics": [
                "Resistivity by meter bridge & resistance by Ohm's law",
                "Galvanometer resistance by half-deflection & figure of merit",
                "Characteristic curves of p-n & Zener diode; identifying resistor/diode/LED/capacitor"
              ],
              "ncertRef": "NMC NEET UG Physics Unit 20",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "chem-u1",
      "subjectId": "chemistry",
      "unitNumber": 1,
      "title": "Physical Chemistry — Class 11 (Units 1, 2, 4, 6, 7)",
      "chapters": [
        {
          "id": "chem-ch1",
          "subjectId": "chemistry",
          "unitId": "chem-u1",
          "title": "Some Basic Concepts of Chemistry",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "chem-ch1-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch1",
              "title": "Laws of Chemical Combination & Mole Concept",
              "subtopics": [
                "Dalton's atomic theory & laws of combination",
                "Atomic, molecular & molar mass; Avogadro's number",
                "Percentage composition, empirical & molecular formulae"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 1",
              "highYieldTag": true
            },
            {
              "id": "chem-ch1-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch1",
              "title": "Stoichiometry & Limiting Reagent",
              "subtopics": [
                "Balancing equations & mole-mole/mass-mass calculations",
                "Identifying limiting & excess reagents",
                "Percentage purity & percentage yield"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 1",
              "highYieldTag": true
            },
            {
              "id": "chem-ch1-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch1",
              "title": "Concentration Terms",
              "subtopics": [
                "Molarity (M), molality (m) & mole fraction (χ)",
                "Mass % and ppm calculations",
                "Dilution (M₁V₁ = M₂V₂) & mixing of solutions"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 1",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch2",
          "subjectId": "chemistry",
          "unitId": "chem-u1",
          "title": "Structure of Atom",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "chem-ch2-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch2",
              "title": "Electromagnetic Radiation, Photoelectric & Bohr Model",
              "subtopics": [
                "Planck's quantum theory & photoelectric threshold",
                "Bohr's radius, velocity & energy for H-like species",
                "Hydrogen spectrum & Rydberg calculations"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 2",
              "highYieldTag": true
            },
            {
              "id": "chem-ch2-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch2",
              "title": "Wave Mechanics, Quantum Numbers & Orbitals",
              "subtopics": [
                "de Broglie wavelength & Heisenberg uncertainty principle",
                "Quantum numbers (n, l, m, s) & orbital shapes (s, p, d)",
                "Radial nodes (n−l−1), angular nodes (l) & total nodes (n−1)"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 2",
              "highYieldTag": true
            },
            {
              "id": "chem-ch2-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch2",
              "title": "Electronic Configuration Rules",
              "subtopics": [
                "Aufbau principle & (n + l) rule",
                "Pauli exclusion principle & Hund's rule of maximum multiplicity",
                "Extra stability of half-filled & full-filled subshells (Cr, Cu)"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 2",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch5",
          "subjectId": "chemistry",
          "unitId": "chem-u1",
          "title": "Chemical Thermodynamics",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "chem-ch5-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch5",
              "title": "First Law, Work & Internal Energy",
              "subtopics": [
                "System, surroundings, extensive vs intensive properties",
                "Reversible isothermal & adiabatic work",
                "ΔH = ΔU + Δn_g RT & heat capacity (Cp − Cv = R)"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 5",
              "highYieldTag": true
            },
            {
              "id": "chem-ch5-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch5",
              "title": "Thermochemistry & Hess's Law",
              "subtopics": [
                "Enthalpy of formation, combustion, atomisation & neutralisation",
                "Hess's law of constant heat summation",
                "Bond dissociation enthalpy calculations"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 5",
              "highYieldTag": true
            },
            {
              "id": "chem-ch5-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch5",
              "title": "Entropy & Gibbs Free Energy",
              "subtopics": [
                "Second law & entropy change ΔS in phase transitions",
                "Gibbs energy ΔG = ΔH − TΔS & spontaneity criteria",
                "Relation ΔG° = −RT ln K"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 5",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch6",
          "subjectId": "chemistry",
          "unitId": "chem-u1",
          "title": "Equilibrium",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "chem-ch6-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch6",
              "title": "Chemical Equilibrium & Le Chatelier's Principle",
              "subtopics": [
                "Law of mass action, Kc, Kp & Kp = Kc(RT)^Δn",
                "Reaction quotient Q vs K",
                "Effect of concentration, pressure, temperature & catalyst"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 6",
              "highYieldTag": true
            },
            {
              "id": "chem-ch6-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch6",
              "title": "Acids, Bases, pH & Buffer Solutions",
              "subtopics": [
                "Arrhenius, Brønsted-Lowry & Lewis concepts",
                "Ostwald dilution law & pH of weak/strong acids & bases",
                "Henderson-Hasselbalch equation for acidic & basic buffers"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 6",
              "highYieldTag": true
            },
            {
              "id": "chem-ch6-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch6",
              "title": "Salt Hydrolysis & Solubility Product (Ksp)",
              "subtopics": [
                "Hydrolysis of salts & pH formulas",
                "Ksp vs molar solubility (AB, AB₂, A₂B₃)",
                "Common-ion effect & selective precipitation"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 6",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch7",
          "subjectId": "chemistry",
          "unitId": "chem-u1",
          "title": "Redox Reactions",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "chem-ch7-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch7",
              "title": "Oxidation Number & Types of Redox Reactions",
              "subtopics": [
                "Rules for oxidation states & special structures (CrO₅, H₂SO₅, S₄O₆²⁻)",
                "Combination, decomposition & displacement reactions",
                "Disproportionation & comproportionation"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 7",
              "highYieldTag": true
            },
            {
              "id": "chem-ch7-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch7",
              "title": "Balancing Redox Equations",
              "subtopics": [
                "Oxidation number method",
                "Ion-electron (half-reaction) method in acidic & basic media"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 7",
              "highYieldTag": false
            },
            {
              "id": "chem-ch7-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u1",
              "chapterId": "chem-ch7",
              "title": "Redox Titrations & Equivalent Weight",
              "subtopics": [
                "n-factor of KMnO₄ & K₂Cr₂O₇ in acidic/neutral/basic media",
                "Normality equation N₁V₁ = N₂V₂ in redox titrations"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 7",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "chem-u2",
      "subjectId": "chemistry",
      "unitNumber": 2,
      "title": "Physical Chemistry — Class 12 (Units 5, 7, 8)",
      "chapters": [
        {
          "id": "chem-ch10",
          "subjectId": "chemistry",
          "unitId": "chem-u2",
          "title": "Solutions",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "chem-ch10-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u2",
              "chapterId": "chem-ch10",
              "title": "Solubility, Henry's Law & Raoult's Law",
              "subtopics": [
                "Henry's law & gas solubility applications",
                "Raoult's law for volatile & non-volatile solutes",
                "Ideal vs non-ideal solutions (+/− deviations) & azeotropes"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 1",
              "highYieldTag": true
            },
            {
              "id": "chem-ch10-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u2",
              "chapterId": "chem-ch10",
              "title": "Colligative Properties",
              "subtopics": [
                "Relative lowering of vapour pressure",
                "Elevation of boiling point ΔTb & depression of freezing point ΔTf",
                "Osmotic pressure π = CRT & isotonic/hypertonic solutions"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 1",
              "highYieldTag": true
            },
            {
              "id": "chem-ch10-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u2",
              "chapterId": "chem-ch10",
              "title": "Abnormal Molar Mass & van't Hoff Factor",
              "subtopics": [
                "van't Hoff factor i for dissociation & association",
                "Degree of dissociation α = (i−1)/(n−1)",
                "Degree of association & modified colligative formulas"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 1",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch11",
          "subjectId": "chemistry",
          "unitId": "chem-u2",
          "title": "Electrochemistry",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "chem-ch11-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u2",
              "chapterId": "chem-ch11",
              "title": "Galvanic Cells, Nernst Equation & ΔG°",
              "subtopics": [
                "Standard electrode potential E° & electrochemical series",
                "Nernst equation E = E° − (0.059/n) log Q",
                "Relation between E°cell, ΔG° = −nFE° & Kc"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 2",
              "highYieldTag": true
            },
            {
              "id": "chem-ch11-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u2",
              "chapterId": "chem-ch11",
              "title": "Conductance & Kohlrausch's Law",
              "subtopics": [
                "Conductivity κ & molar conductivity Λm",
                "Variation of Λm with dilution (strong vs weak electrolytes)",
                "Kohlrausch's law of independent migration of ions"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 2",
              "highYieldTag": true
            },
            {
              "id": "chem-ch11-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u2",
              "chapterId": "chem-ch11",
              "title": "Electrolysis, Faraday's Laws & Batteries",
              "subtopics": [
                "Faraday's first & second laws of electrolysis",
                "Products of electrolysis of aqueous/molten salts",
                "Lead storage battery, dry cell, fuel cell & corrosion"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 2",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch12",
          "subjectId": "chemistry",
          "unitId": "chem-u2",
          "title": "Chemical Kinetics",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "chem-ch12-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u2",
              "chapterId": "chem-ch12",
              "title": "Rate of Reaction, Rate Law & Order",
              "subtopics": [
                "Average vs instantaneous rate & stoichiometric rate relations",
                "Order vs molecularity of elementary/complex reactions",
                "Units of rate constant k for nth order"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 3",
              "highYieldTag": true
            },
            {
              "id": "chem-ch12-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u2",
              "chapterId": "chem-ch12",
              "title": "Integrated Rate Equations & Half-Life",
              "subtopics": [
                "Zero-order kinetics & t₁/₂ = [R]₀/(2k)",
                "First-order kinetics, t₁/₂ = 0.693/k & pseudo-first-order reactions",
                "Graphical plots for zero & first order"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 3",
              "highYieldTag": true
            },
            {
              "id": "chem-ch12-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u2",
              "chapterId": "chem-ch12",
              "title": "Temperature Dependence & Collision Theory",
              "subtopics": [
                "Arrhenius equation k = A e^(−Ea/RT)",
                "Effect of catalyst on activation energy Ea",
                "Collision frequency & steric orientation factor"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 3",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "chem-u3",
      "subjectId": "chemistry",
      "unitNumber": 3,
      "title": "Inorganic Chemistry — Complete Rationalized (Units 3, 9–12)",
      "chapters": [
        {
          "id": "chem-ch3",
          "subjectId": "chemistry",
          "unitId": "chem-u3",
          "title": "Classification of Elements and Periodicity",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "chem-ch3-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch3",
              "title": "Modern Periodic Table & IUPAC Naming",
              "subtopics": [
                "s, p, d, f block classification & electronic configs",
                "IUPAC nomenclature for Z > 100 elements"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 3",
              "highYieldTag": false
            },
            {
              "id": "chem-ch3-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch3",
              "title": "Periodic Trends in Atomic Properties",
              "subtopics": [
                "Atomic, covalent, van der Waals & isoelectronic ionic radii",
                "Ionisation enthalpy trends & exceptions (Be/B, N/O)",
                "Electron gain enthalpy exceptions (Cl > F, S > O) & electronegativity"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 3",
              "highYieldTag": true
            },
            {
              "id": "chem-ch3-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch3",
              "title": "Valency, Diagonal Relationship & Oxides",
              "subtopics": [
                "Anomalous properties of second-period elements",
                "Acidic, basic, neutral & amphoteric oxides"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 3",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch4",
          "subjectId": "chemistry",
          "unitId": "chem-u3",
          "title": "Chemical Bonding and Molecular Structure",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "chem-ch4-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch4",
              "title": "Ionic Bonding, Lattice Energy & Fajan's Rules",
              "subtopics": [
                "Kossel-Lewis octet rule & formal charge",
                "Lattice enthalpy & Born-Haber cycle basics",
                "Fajan's rules for covalent character in ionic bonds"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 4",
              "highYieldTag": true
            },
            {
              "id": "chem-ch4-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch4",
              "title": "VSEPR Theory, Hybridisation & Dipole Moment",
              "subtopics": [
                "Shapes & bond angles with lone pairs (sp to sp³d³)",
                "Valence Bond Theory (σ & π bonds) & resonance",
                "Dipole moment & molecular polarity"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 4",
              "highYieldTag": true
            },
            {
              "id": "chem-ch4-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch4",
              "title": "Molecular Orbital Theory (MOT) & H-Bonding",
              "subtopics": [
                "MOT energy diagrams for homonuclear diatomics (B₂ to Ne₂)",
                "Bond order, bond length, stability & paramagnetism (O₂, B₂)",
                "Intermolecular vs intramolecular hydrogen bonding"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 4",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch13",
          "subjectId": "chemistry",
          "unitId": "chem-u3",
          "title": "The p-Block Elements (Groups 13–18)",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "chem-ch13-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch13",
              "title": "Groups 13 & 14 General Trends",
              "subtopics": [
                "Inert pair effect (Tl⁺, Pb²⁺ stability)",
                "Anomalous behaviour of Boron & Carbon",
                "Allotropes of carbon & boron/silicon halides"
              ],
              "ncertRef": "NMC Rationalized p-Block Unit 10",
              "highYieldTag": true
            },
            {
              "id": "chem-ch13-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch13",
              "title": "Groups 15 & 16 General Trends",
              "subtopics": [
                "Hydrides stability, basicity & boiling point trends",
                "Oxides & oxoacids of Nitrogen, Phosphorus & Sulphur",
                "Anomalous properties of N and O"
              ],
              "ncertRef": "NMC Rationalized p-Block Unit 10",
              "highYieldTag": true
            },
            {
              "id": "chem-ch13-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch13",
              "title": "Groups 17 & 18 General Trends",
              "subtopics": [
                "Halogen oxidising power, bond dissociation enthalpy & oxoacids",
                "Interhalogen compounds (XX', XX'₃, XX'₅, XX'₇)",
                "Xenon fluorides & oxyfluorides (XeF₂, XeF₄, XeF₆, XeO₃) shapes"
              ],
              "ncertRef": "NMC Rationalized p-Block Unit 10",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch14",
          "subjectId": "chemistry",
          "unitId": "chem-u3",
          "title": "The d- and f-Block Elements",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "chem-ch14-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch14",
              "title": "Transition Metal General Properties",
              "subtopics": [
                "Electronic configurations (Cr, Cu exceptions) & variable oxidation states",
                "Magnetic moment μ = √(n(n+2)) BM & coloured ions",
                "Catalytic activity, interstitial compounds & alloys"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 4",
              "highYieldTag": true
            },
            {
              "id": "chem-ch14-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch14",
              "title": "Important Compounds: K₂Cr₂O₇ & KMnO₄",
              "subtopics": [
                "Preparation & dichromate-chromate pH equilibrium",
                "Oxidising reactions of KMnO₄ in acidic, neutral & alkaline media",
                "Structures of CrO₄²⁻, Cr₂O₇²⁻ and MnO₄⁻"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 4",
              "highYieldTag": true
            },
            {
              "id": "chem-ch14-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch14",
              "title": "Lanthanoids & Actinoids (f-Block)",
              "subtopics": [
                "Lanthanoid contraction: causes & consequences",
                "Common oxidation states (+3, Ce⁴⁺, Eu²⁺)",
                "Comparison of lanthanoids vs actinoids"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 4",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch15",
          "subjectId": "chemistry",
          "unitId": "chem-u3",
          "title": "Coordination Compounds",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "chem-ch15-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch15",
              "title": "Werner's Theory, Ligands & IUPAC Nomenclature",
              "subtopics": [
                "Primary vs secondary valency & chelate effect",
                "Ambidentate & polydentate ligands (en, EDTA⁴⁻)",
                "IUPAC naming & formula writing of complexes"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 5",
              "highYieldTag": true
            },
            {
              "id": "chem-ch15-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch15",
              "title": "Isomerism in Coordination Compounds",
              "subtopics": [
                "Ionisation, linkage, hydrate & coordination isomerism",
                "Geometrical (cis/trans, fac/mer) & optical isomerism"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 5",
              "highYieldTag": true
            },
            {
              "id": "chem-ch15-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u3",
              "chapterId": "chem-ch15",
              "title": "VBT, Crystal Field Theory & Metal Carbonyls",
              "subtopics": [
                "Inner vs outer orbital complexes & magnetic moments",
                "Spectrochemical series, CFSE (Δ₀ vs Δₜ) & colour",
                "Synergic bonding in metal carbonyls"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 5",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "chem-u4",
      "subjectId": "chemistry",
      "unitNumber": 4,
      "title": "Organic Chemistry & Practical Chemistry (Units 13–20)",
      "chapters": [
        {
          "id": "chem-ch8",
          "subjectId": "chemistry",
          "unitId": "chem-u4",
          "title": "Organic Chemistry: Basic Principles & Purification",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "chem-ch8-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch8",
              "title": "IUPAC Nomenclature & Isomerism",
              "subtopics": [
                "IUPAC rules for polyfunctional organic compounds",
                "Structural isomerism & stereoisomerism basics",
                "Homolytic vs heterolytic cleavage"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 8",
              "highYieldTag": true
            },
            {
              "id": "chem-ch8-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch8",
              "title": "Electronic Effects & Reaction Intermediates",
              "subtopics": [
                "Inductive (−I/+I), resonance (−M/+M), electromeric & hyperconjugation",
                "Stability order of carbocations, carbanions & free radicals",
                "Electrophiles vs nucleophiles & reaction types"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 8",
              "highYieldTag": true
            },
            {
              "id": "chem-ch8-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch8",
              "title": "Purification & Qualitative/Quantitative Analysis",
              "subtopics": [
                "Crystallisation, sublimation, distillation & chromatography",
                "Lassaigne's extract test for N, S, halogens & P",
                "Dumas, Kjeldahl & Carius quantitative estimation"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 8",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch9",
          "subjectId": "chemistry",
          "unitId": "chem-u4",
          "title": "Hydrocarbons",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "chem-ch9-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch9",
              "title": "Alkanes & Conformations",
              "subtopics": [
                "Wurtz reaction, decarboxylation & Kolbe electrolysis",
                "Sawhorse & Newman projections of ethane (eclipsed vs staggered)",
                "Free-radical halogenation selectivity"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 9",
              "highYieldTag": true
            },
            {
              "id": "chem-ch9-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch9",
              "title": "Alkenes & Alkynes",
              "subtopics": [
                "Geometrical (cis-trans) isomerism & Zaitsev elimination",
                "Markovnikov, peroxide anti-Markovnikov, hydroboration & ozonolysis",
                "Acidic nature of terminal alkynes & Lindlar/Birch reduction"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 9",
              "highYieldTag": true
            },
            {
              "id": "chem-ch9-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch9",
              "title": "Aromatic Hydrocarbons (Benzene)",
              "subtopics": [
                "Hückel's (4n+2)π rule of aromaticity",
                "Electrophilic substitution: nitration, halogenation, sulphonation, Friedel-Crafts",
                "Ortho/para vs meta directing & activating/deactivating groups"
              ],
              "ncertRef": "NCERT Class 11 Chemistry — Ch. 9",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch16",
          "subjectId": "chemistry",
          "unitId": "chem-u4",
          "title": "Haloalkanes and Haloarenes",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "chem-ch16-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch16",
              "title": "Preparation & Physical Properties",
              "subtopics": [
                "From alcohols (SOCl₂, PCl₅, HX) & Finkelstein/Swarts reactions",
                "Sandmeyer reaction for aryl halides",
                "Boiling point & density trends"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 6",
              "highYieldTag": true
            },
            {
              "id": "chem-ch16-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch16",
              "title": "SN1, SN2 & Elimination Reactions",
              "subtopics": [
                "SN1 (carbocation, racemisation) vs SN2 (inversion, 1° > 2° > 3°)",
                "Ambident nucleophiles (KCN vs AgCN, KNO₂ vs AgNO₂)",
                "Dehydrohalogenation (E2) & Grignard reagent (RMgX)"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 6",
              "highYieldTag": true
            },
            {
              "id": "chem-ch16-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch16",
              "title": "Haloarenes & Polyhalogen Compounds",
              "subtopics": [
                "Resonance & low reactivity of aryl halides toward SN",
                "Electrophilic substitution & Wurtz-Fittig/Fittig reactions",
                "Uses & environmental effects of CHCl₃, CHI₃, DDT & Freons"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 6",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch17",
          "subjectId": "chemistry",
          "unitId": "chem-u4",
          "title": "Alcohols, Phenols and Ethers",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "chem-ch17-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch17",
              "title": "Alcohols: Preparation & Reactions",
              "subtopics": [
                "Acid-catalysed hydration, hydroboration-oxidation & Grignard additions",
                "Lucas test (1°/2°/3°), esterification & dehydration",
                "Oxidation with PCC vs KMnO₄/CrO₃"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 7",
              "highYieldTag": true
            },
            {
              "id": "chem-ch17-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch17",
              "title": "Phenols: Acidity & Named Reactions",
              "subtopics": [
                "Effect of electron-withdrawing/donating groups on phenol acidity",
                "Kolbe's reaction & Reimer-Tiemann reaction",
                "Bromination (Br₂/H₂O vs Br₂/CS₂) & nitration"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 7",
              "highYieldTag": true
            },
            {
              "id": "chem-ch17-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch17",
              "title": "Ethers: Williamson Synthesis & Cleavage",
              "subtopics": [
                "Williamson synthesis (1° alkyl halide requirement)",
                "Cleavage of unsymmetrical ethers with HI (SN1 vs SN2)",
                "Electrophilic substitution in anisole"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 7",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch18",
          "subjectId": "chemistry",
          "unitId": "chem-u4",
          "title": "Aldehydes, Ketones and Carboxylic Acids",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "chem-ch18-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch18",
              "title": "Preparation & Nucleophilic Addition",
              "subtopics": [
                "Rosenmund, Stephen, Etard & Gattermann-Koch syntheses",
                "Relative reactivity of aldehydes vs ketones",
                "Addition of HCN, NaHSO₃, alcohols & NH₃ derivatives"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 8",
              "highYieldTag": true
            },
            {
              "id": "chem-ch18-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch18",
              "title": "Distinguishing Tests & Named Condensations",
              "subtopics": [
                "Tollens', Fehling's & Iodoform (haloform) tests",
                "Aldol & cross-aldol condensation",
                "Cannizzaro, Clemmensen & Wolff-Kishner reductions"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 8",
              "highYieldTag": true
            },
            {
              "id": "chem-ch18-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch18",
              "title": "Carboxylic Acids",
              "subtopics": [
                "Acidity comparison (effect of −I/+I substituents & ortho effect)",
                "HVZ (Hell-Volhard-Zelinsky) reaction",
                "Decarboxylation & conversion to acid derivatives"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 8",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch19",
          "subjectId": "chemistry",
          "unitId": "chem-u4",
          "title": "Amines",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "chem-ch19-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch19",
              "title": "Preparation & Basicity Trends",
              "subtopics": [
                "Gabriel phthalimide & Hoffmann bromamide degradation",
                "Gas-phase vs aqueous basicity of methyl/ethyl amines",
                "Basicity of substituted anilines"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 9",
              "highYieldTag": true
            },
            {
              "id": "chem-ch19-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch19",
              "title": "Reactions & Distinguishing Tests",
              "subtopics": [
                "Carbylamine test (1° amines only)",
                "Hinsberg's reagent test (1°, 2°, 3° distinction)",
                "Acetylation, bromination & nitration of aniline"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 9",
              "highYieldTag": true
            },
            {
              "id": "chem-ch19-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch19",
              "title": "Diazonium Salts",
              "subtopics": [
                "Diazotisation of aniline at 0–5°C",
                "Sandmeyer, Gattermann & Balz-Schiemann reactions",
                "Azo coupling reactions (orange & yellow dyes)"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 9",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch20",
          "subjectId": "chemistry",
          "unitId": "chem-u4",
          "title": "Biomolecules (Chemistry)",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "chem-ch20-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch20",
              "title": "Carbohydrates",
              "subtopics": [
                "Monosaccharides: glucose open-chain/cyclic Haworth & anomers",
                "Reducing vs non-reducing sugars (sucrose, maltose, lactose)",
                "Starch (amylose/amylopectin), cellulose & glycogen"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 10",
              "highYieldTag": true
            },
            {
              "id": "chem-ch20-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch20",
              "title": "Amino Acids, Proteins & Enzymes",
              "subtopics": [
                "Essential vs non-essential amino acids & zwitterion",
                "Peptide bond & primary/secondary/tertiary/quaternary structure",
                "Denaturation of proteins & enzyme specificity"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 10",
              "highYieldTag": true
            },
            {
              "id": "chem-ch20-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch20",
              "title": "Vitamins, Nucleic Acids & Hormones",
              "subtopics": [
                "Fat-soluble (A, D, E, K) vs water-soluble (B, C) vitamins & deficiencies",
                "DNA vs RNA bases, nucleosides, nucleotides & double helix",
                "General classes of hormones"
              ],
              "ncertRef": "NCERT Class 12 Chemistry — Ch. 10",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "chem-ch21",
          "subjectId": "chemistry",
          "unitId": "chem-u4",
          "title": "Principles Related to Practical Chemistry (NMC Unit 20)",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "chem-ch21-t1",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch21",
              "title": "Qualitative Inorganic Salt Analysis",
              "subtopics": [
                "Anion confirmatory tests: CO₃²⁻, S²⁻, SO₃²⁻, NO₂⁻, NO₃⁻ (brown ring), Cl⁻, Br⁻, I⁻",
                "Cation group separation: Pb²⁺, Cu²⁺, Al³⁺, Fe³⁺, Zn²⁺, Ni²⁺, Ca²⁺, Ba²⁺, Mg²⁺, NH₄⁺",
                "Flame tests & Nessler's reagent"
              ],
              "ncertRef": "NMC NEET UG Chemistry Unit 20",
              "highYieldTag": true
            },
            {
              "id": "chem-ch21-t2",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch21",
              "title": "Titrimetric Analysis & Preparations",
              "subtopics": [
                "Acid-base indicators (phenolphthalein, methyl orange)",
                "Redox titrations: KMnO₄ vs oxalic acid & Mohr's salt",
                "Preparation of Mohr's salt, potash alum & iodoform/acetanilide"
              ],
              "ncertRef": "NMC NEET UG Chemistry Unit 20",
              "highYieldTag": true
            },
            {
              "id": "chem-ch21-t3",
              "subjectId": "chemistry",
              "unitId": "chem-u4",
              "chapterId": "chem-ch21",
              "title": "Functional Group & Kinetic Lab Tests",
              "subtopics": [
                "Detection of −OH, phenolic −OH, −CHO, >C=O, −COOH & −NH₂",
                "Enthalpy of solution/neutralisation & lyophilic/lyophobic sols",
                "Effect of concentration & temperature on I⁻ + H₂O₂ / Na₂S₂O₃ + HCl"
              ],
              "ncertRef": "NMC NEET UG Chemistry Unit 20",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "bot-u1",
      "subjectId": "botany",
      "unitNumber": 1,
      "title": "Diversity & Structural Organisation in Plants",
      "chapters": [
        {
          "id": "bot-ch1",
          "subjectId": "botany",
          "unitId": "bot-u1",
          "title": "The Living World",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "bot-ch1-t1",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch1",
              "title": "Biodiversity & Need for Classification",
              "subtopics": [
                "Scope of biodiversity (~1.7–1.8 million species)",
                "Identification, nomenclature & classification",
                "Systematics & Systema Naturae"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 1",
              "highYieldTag": false
            },
            {
              "id": "bot-ch1-t2",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch1",
              "title": "Binomial Nomenclature Rules",
              "subtopics": [
                "Universal ICBN/ICZN naming conventions",
                "Genus + specific epithet formatting & author citation"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 1",
              "highYieldTag": true
            },
            {
              "id": "bot-ch1-t3",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch1",
              "title": "Taxonomic Hierarchy",
              "subtopics": [
                "Species, Genus, Family, Order, Class, Division/Phylum, Kingdom",
                "NCERT reference table (Man, Housefly, Mango, Wheat)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 1",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "bot-ch2",
          "subjectId": "botany",
          "unitId": "bot-u1",
          "title": "Biological Classification",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "bot-ch2-t1",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch2",
              "title": "Five-Kingdom System & Kingdom Monera",
              "subtopics": [
                "Whittaker's 5 criteria of classification",
                "Archaebacteria (halophiles, thermoacidophiles, methanogens)",
                "Eubacteria, cyanobacteria (heterocysts) & Mycoplasma"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 2",
              "highYieldTag": true
            },
            {
              "id": "bot-ch2-t2",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch2",
              "title": "Kingdom Protista & Kingdom Fungi",
              "subtopics": [
                "Chrysophytes (diatoms), Dinoflagellates, Euglenoids, Slime moulds, Protozoans",
                "Fungal reproduction (plasmogamy, karyogamy, dikaryophase)",
                "Phycomycetes, Ascomycetes, Basidiomycetes & Deuteromycetes"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 2",
              "highYieldTag": true
            },
            {
              "id": "bot-ch2-t3",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch2",
              "title": "Viruses, Viroids, Prions & Lichens",
              "subtopics": [
                "TMV & bacteriophage structure",
                "Viroids (free RNA, Diener) & Prions (BSE/CJD)",
                "Lichens as SO₂ pollution indicators (phycobiont + mycobiont)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 2",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "bot-ch3",
          "subjectId": "botany",
          "unitId": "bot-u1",
          "title": "Plant Kingdom",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "bot-ch3-t1",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch3",
              "title": "Algae",
              "subtopics": [
                "Artificial, natural & phylogenetic classification systems",
                "Chlorophyceae, Phaeophyceae & Rhodophyceae pigments & food reserves",
                "Economic uses (agar, algin, carrageen, Chlorella)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 3",
              "highYieldTag": true
            },
            {
              "id": "bot-ch3-t2",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch3",
              "title": "Bryophytes & Pteridophytes",
              "subtopics": [
                "Amphibians of plant kingdom: Liverworts (Marchantia) & Mosses (Funaria, Sphagnum)",
                "Pteridophyte sporophyte dominance & prothallus",
                "Heterospory in Selaginella & Salvinia (precursor to seed habit)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 3",
              "highYieldTag": true
            },
            {
              "id": "bot-ch3-t3",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch3",
              "title": "Gymnosperms",
              "subtopics": [
                "Naked ovules, mycorrhiza (Pinus) & coralloid roots (Cycas)",
                "Microsporophylls, megasporophylls & haploid endosperm",
                "Economic & ecological importance of conifers"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 3",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "bot-ch4",
          "subjectId": "botany",
          "unitId": "bot-u1",
          "title": "Morphology of Flowering Plants",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "bot-ch4-t1",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch4",
              "title": "Root, Stem & Leaf Morphology",
              "subtopics": [
                "Tap, fibrous & adventitious roots; regions of root",
                "Phyllotaxy (alternate, opposite, whorled) & venation",
                "Simple vs compound leaves & racemose/cymose inflorescence"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 5",
              "highYieldTag": true
            },
            {
              "id": "bot-ch4-t2",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch4",
              "title": "Flower, Fruit & Seed",
              "subtopics": [
                "Symmetry, hypogynous/perigynous/epigynous ovaries",
                "Aestivation (valvate, twisted, imbricate, vexillary) & placentation",
                "Drupe fruits & dicot vs monocot (maize) seed structure"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 5",
              "highYieldTag": true
            },
            {
              "id": "bot-ch4-t3",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch4",
              "title": "Important Angiosperm Families (NMC Expanded)",
              "subtopics": [
                "Solanaceae & Fabaceae floral formula & examples",
                "Malvaceae, Cruciferae (Brassicaceae), Compositae (Asteraceae) & Gramineae (Poaceae)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 5",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "bot-ch5",
          "subjectId": "botany",
          "unitId": "bot-u1",
          "title": "Anatomy of Flowering Plants",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "bot-ch5-t1",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch5",
              "title": "Tissue Systems",
              "subtopics": [
                "Epidermal tissue system: stomata, subsidiary cells, trichomes & root hairs",
                "Ground tissue system (cortex, pericycle, pith, mesophyll)",
                "Vascular bundles: radial, conjoint, open vs closed"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 6",
              "highYieldTag": true
            },
            {
              "id": "bot-ch5-t2",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch5",
              "title": "Anatomy of Dicot & Monocot Root and Stem",
              "subtopics": [
                "Dicot root (2–4 xylem, Casparian strips) vs Monocot root (polyarch, large pith)",
                "Dicot stem (ring vascular bundles, starch sheath) vs Monocot stem (scattered, closed)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 6",
              "highYieldTag": true
            },
            {
              "id": "bot-ch5-t3",
              "subjectId": "botany",
              "unitId": "bot-u1",
              "chapterId": "bot-ch5",
              "title": "Anatomy of Dicot & Monocot Leaf",
              "subtopics": [
                "Dorsiventral (dicot) leaf: palisade & spongy mesophyll",
                "Isobilateral (monocot) leaf: bulliform cells & parallel venation"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 6",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "bot-u2",
      "subjectId": "botany",
      "unitNumber": 2,
      "title": "Cell Biology & Plant Physiology",
      "chapters": [
        {
          "id": "bot-ch6",
          "subjectId": "botany",
          "unitId": "bot-u2",
          "title": "Cell: The Unit of Life",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "bot-ch6-t1",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch6",
              "title": "Cell Theory & Prokaryotic Cell",
              "subtopics": [
                "Schleiden, Schwann & Virchow (Omnis cellula-e cellula)",
                "Glycocalyx, cell wall, mesosomes, plasmids & 70S ribosomes",
                "Pili, fimbriae & bacterial flagella"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 8",
              "highYieldTag": true
            },
            {
              "id": "bot-ch6-t2",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch6",
              "title": "Plasma Membrane & Endomembrane System",
              "subtopics": [
                "Singer-Nicolson fluid mosaic model & active/passive transport",
                "RER, SER, Golgi apparatus (cis/trans), lysosomes & vacuoles"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 8",
              "highYieldTag": true
            },
            {
              "id": "bot-ch6-t3",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch6",
              "title": "Mitochondria, Plastids, Cytoskeleton & Nucleus",
              "subtopics": [
                "Semi-autonomous organelles (70S ribosomes, circular DNA)",
                "Chloroplast, chromoplast, leucoplast; 9+2 cilia/flagella & 9+0 centriole",
                "Nucleolus, chromatin & chromosome types (metacentric to telocentric)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 8",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "bot-ch7",
          "subjectId": "botany",
          "unitId": "bot-u2",
          "title": "Cell Cycle and Cell Division",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "bot-ch7-t1",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch7",
              "title": "Interphase & G0 Quiescent Stage",
              "subtopics": [
                "G1, S (DNA 2C→4C, chromosome 2n unchanged), G2 phases",
                "Centriole duplication in S phase & G0 resting cells"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 10",
              "highYieldTag": true
            },
            {
              "id": "bot-ch7-t2",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch7",
              "title": "Mitosis (Equational Division)",
              "subtopics": [
                "Prophase, Metaphase (best for chromosome morphology), Anaphase, Telophase",
                "Cytokinesis: cell furrow (animals) vs cell plate (plants)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 10",
              "highYieldTag": true
            },
            {
              "id": "bot-ch7-t3",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch7",
              "title": "Meiosis (Reductional Division)",
              "subtopics": [
                "Prophase I: Leptotene, Zygotene (synapsis), Pachytene (crossing over), Diplotene (chiasmata), Diakinesis",
                "Metaphase I/Anaphase I homologous separation vs Meiosis II chromatid split"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 10",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "bot-ch8",
          "subjectId": "botany",
          "unitId": "bot-u2",
          "title": "Photosynthesis in Higher Plants",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "bot-ch8-t1",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch8",
              "title": "Pigments & Light Reactions (Z-Scheme)",
              "subtopics": [
                "Chlorophyll a, b, xanthophylls & carotenoids absorption/action spectra",
                "PS II (P680), PS I (P700), photolysis of water & non-cyclic vs cyclic photophosphorylation",
                "Chemiosmotic hypothesis & proton gradient in thylakoid lumen"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 11",
              "highYieldTag": true
            },
            {
              "id": "bot-ch8-t2",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch8",
              "title": "Calvin Cycle (C3) & C4 Hatch-Slack Pathway",
              "subtopics": [
                "Carboxylation (RuBisCO), reduction & regeneration (18 ATP + 12 NADPH/glucose)",
                "Kranz anatomy, PEPcase in mesophyll & RuBisCO in bundle sheath cells"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 11",
              "highYieldTag": true
            },
            {
              "id": "bot-ch8-t3",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch8",
              "title": "Photorespiration & Limiting Factors",
              "subtopics": [
                "C2 pathway in C3 plants (chloroplast, peroxisome, mitochondrion)",
                "Blackman's law of limiting factors: light, CO₂, temperature & water"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 11",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "bot-ch9",
          "subjectId": "botany",
          "unitId": "bot-u2",
          "title": "Respiration in Plants",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "bot-ch9-t1",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch9",
              "title": "Glycolysis & Fermentation",
              "subtopics": [
                "10-step EMP pathway in cytoplasm (net 2 ATP + 2 NADH)",
                "Alcoholic & lactic acid fermentation (<7% energy released)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 12",
              "highYieldTag": true
            },
            {
              "id": "bot-ch9-t2",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch9",
              "title": "Link Reaction, Krebs Cycle & ETS",
              "subtopics": [
                "Pyruvate dehydrogenase link reaction in mitochondrial matrix",
                "TCA cycle steps (3 NADH, 1 FADH₂, 1 GTP per turn)",
                "Complexes I–V, oxidative phosphorylation & net ~38 ATP balance sheet"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 12",
              "highYieldTag": true
            },
            {
              "id": "bot-ch9-t3",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch9",
              "title": "Amphibolic Pathway & Respiratory Quotient",
              "subtopics": [
                "Catabolic + anabolic role of respiration",
                "RQ values: carbohydrates (1.0), fats (0.7), proteins (0.9), organic acids (>1)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 12",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "bot-ch10",
          "subjectId": "botany",
          "unitId": "bot-u2",
          "title": "Plant Growth and Development",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "bot-ch10-t1",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch10",
              "title": "Growth Phases, Rates & Plasticity",
              "subtopics": [
                "Meristematic, elongation & maturation phases",
                "Arithmetic vs geometric (sigmoid) growth & AGR/RGR",
                "Differentiation, dedifferentiation, redifferentiation & heterophylly"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 13",
              "highYieldTag": false
            },
            {
              "id": "bot-ch10-t2",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch10",
              "title": "Growth Promoters: Auxins, Gibberellins & Cytokinins",
              "subtopics": [
                "Apical dominance, parthenocarpy & 2,4-D herbicide (Auxins)",
                "Bolting, malting & sugarcane yield (Gibberellins)",
                "Delay of senescence (Richmond-Lang) & lateral shoot growth (Cytokinins)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 13",
              "highYieldTag": true
            },
            {
              "id": "bot-ch10-t3",
              "subjectId": "botany",
              "unitId": "bot-u2",
              "chapterId": "bot-ch10",
              "title": "Ethylene & Abscisic Acid",
              "subtopics": [
                "Fruit ripening, triple response, ethephon & femaleness in cucumber (Ethylene)",
                "Stress hormone, stomatal closure & seed dormancy (ABA)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 13",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "bot-u3",
      "subjectId": "botany",
      "unitNumber": 3,
      "title": "Plant Reproduction, Genetics & Microbes",
      "chapters": [
        {
          "id": "bot-ch11",
          "subjectId": "botany",
          "unitId": "bot-u3",
          "title": "Sexual Reproduction in Flowering Plants",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "bot-ch11-t1",
              "subjectId": "botany",
              "unitId": "bot-u3",
              "chapterId": "bot-ch11",
              "title": "Pre-Fertilisation: Stamen & Pistil",
              "subtopics": [
                "Microsporangium layers (tapetum), microsporogenesis & pollen structure (sporopollenin)",
                "Megasporangium (anatropous ovule) & 7-celled 8-nucleate embryo sac"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 1",
              "highYieldTag": true
            },
            {
              "id": "bot-ch11-t2",
              "subjectId": "botany",
              "unitId": "bot-u3",
              "chapterId": "bot-ch11",
              "title": "Pollination & Outbreeding Devices",
              "subtopics": [
                "Autogamy, geitonogamy & xenogamy",
                "Wind, water (Vallisneria, Zostera) & insect (Yucca-moth) pollination",
                "Pollen-pistil interaction & artificial hybridisation (emasculation/bagging)"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 1",
              "highYieldTag": true
            },
            {
              "id": "bot-ch11-t3",
              "subjectId": "botany",
              "unitId": "bot-u3",
              "chapterId": "bot-ch11",
              "title": "Double Fertilisation, Seed & Apomixis",
              "subtopics": [
                "Syngamy (2n zygote) + triple fusion (3n PEN)",
                "Albuminous vs non-albuminous seeds, perisperm & false fruits",
                "Apomixis & polyembryony (Citrus, Mango)"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 1",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "bot-ch12",
          "subjectId": "botany",
          "unitId": "bot-u3",
          "title": "Principles of Inheritance and Variation",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "bot-ch12-t1",
              "subjectId": "botany",
              "unitId": "bot-u3",
              "chapterId": "bot-ch12",
              "title": "Mendelian Laws & Deviations",
              "subtopics": [
                "Monohybrid, dihybrid & test cross ratios",
                "Incomplete dominance, codominance (ABO), multiple alleles, pleiotropy & polygenic traits"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 4",
              "highYieldTag": true
            },
            {
              "id": "bot-ch12-t2",
              "subjectId": "botany",
              "unitId": "bot-u3",
              "chapterId": "bot-ch12",
              "title": "Chromosomal Theory, Linkage & Sex Determination",
              "subtopics": [
                "Sutton-Boveri theory & Morgan's Drosophila linkage/recombination",
                "XX-XY, XX-XO, ZZ-ZW & haplodiploidy (honeybee)"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 4",
              "highYieldTag": true
            },
            {
              "id": "bot-ch12-t3",
              "subjectId": "botany",
              "unitId": "bot-u3",
              "chapterId": "bot-ch12",
              "title": "Genetic Disorders & Pedigree Analysis",
              "subtopics": [
                "Pedigree symbols & autosomal vs X-linked recessive/dominant tracing",
                "Mendelian disorders (sickle-cell, thalassemia, haemophilia, PKU)",
                "Chromosomal disorders (Down's, Klinefelter's, Turner's)"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 4",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "bot-ch13",
          "subjectId": "botany",
          "unitId": "bot-u3",
          "title": "Molecular Basis of Inheritance",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "bot-ch13-t1",
              "subjectId": "botany",
              "unitId": "bot-u3",
              "chapterId": "bot-ch13",
              "title": "DNA Structure, Packaging & Proof of Genetic Material",
              "subtopics": [
                "Watson-Crick double helix, Chargaff's rule & nucleosome packaging",
                "Griffith, Avery-MacLeod-McCarty & Hershey-Chase experiments",
                "Meselson-Stahl semi-conservative replication & replication fork"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 5",
              "highYieldTag": true
            },
            {
              "id": "bot-ch13-t2",
              "subjectId": "botany",
              "unitId": "bot-u3",
              "chapterId": "bot-ch13",
              "title": "Transcription, Genetic Code & Translation",
              "subtopics": [
                "Transcription unit, RNA polymerases I/II/III, capping, tailing & splicing",
                "Salient features of genetic code (degenerate, unambiguous, AUG start, UAA/UAG/UGA stop)",
                "tRNA charging & ribosome translation steps"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 5",
              "highYieldTag": true
            },
            {
              "id": "bot-ch13-t3",
              "subjectId": "botany",
              "unitId": "bot-u3",
              "chapterId": "bot-ch13",
              "title": "Gene Regulation, HGP & DNA Fingerprinting",
              "subtopics": [
                "Jacob-Monod lac operon (negative regulation by lactose inducer)",
                "Human Genome Project salient findings (3164.7 million bp, dystrophin)",
                "VNTR satellite DNA & Alec Jeffreys' DNA fingerprinting"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 5",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "bot-ch14",
          "subjectId": "botany",
          "unitId": "bot-u3",
          "title": "Microbes in Human Welfare",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "bot-ch14-t1",
              "subjectId": "botany",
              "unitId": "bot-u3",
              "chapterId": "bot-ch14",
              "title": "Household & Industrial Microbes",
              "subtopics": [
                "LAB in curd, Saccharomyces in bread/ethanol, Swiss & Roquefort cheese",
                "Organic acids (Aspergillus, Acetobacter, Clostridium, Lactobacillus)",
                "Bioactive molecules: Cyclosporin A, Statins & Streptokinase"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 8",
              "highYieldTag": true
            },
            {
              "id": "bot-ch14-t2",
              "subjectId": "botany",
              "unitId": "bot-u3",
              "chapterId": "bot-ch14",
              "title": "Sewage Treatment & Biogas",
              "subtopics": [
                "Primary physical vs secondary biological (flocs, BOD reduction, activated sludge)",
                "Anaerobic sludge digesters & Methanobacterium biogas production"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 8",
              "highYieldTag": true
            },
            {
              "id": "bot-ch14-t3",
              "subjectId": "botany",
              "unitId": "bot-u3",
              "chapterId": "bot-ch14",
              "title": "Biocontrol Agents & Biofertilisers",
              "subtopics": [
                "Ladybird, dragonfly, Bacillus thuringiensis, Trichoderma & Baculoviruses (NPV)",
                "Rhizobium, Azospirillum, Azotobacter, Glomus (Mycorrhiza) & Cyanobacteria"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 8",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "bot-u4",
      "subjectId": "botany",
      "unitNumber": 4,
      "title": "Ecology and Environment",
      "chapters": [
        {
          "id": "bot-ch15",
          "subjectId": "botany",
          "unitId": "bot-u4",
          "title": "Organisms and Populations",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "bot-ch15-t1",
              "subjectId": "botany",
              "unitId": "bot-u4",
              "chapterId": "bot-ch15",
              "title": "Population Attributes & Density",
              "subtopics": [
                "Birth rate, death rate, sex ratio & age pyramids (expanding, stable, declining)",
                "Natality, mortality, immigration & emigration equation"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 11",
              "highYieldTag": true
            },
            {
              "id": "bot-ch15-t2",
              "subjectId": "botany",
              "unitId": "bot-u4",
              "chapterId": "bot-ch15",
              "title": "Population Growth Models",
              "subtopics": [
                "Exponential (J-shaped) growth dN/dt = rN",
                "Verhulst-Pearl logistic (S-shaped) growth dN/dt = rN((K−N)/K)",
                "Life history variation (Pacific salmon vs birds/mammals)"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 11",
              "highYieldTag": true
            },
            {
              "id": "bot-ch15-t3",
              "subjectId": "botany",
              "unitId": "bot-u4",
              "chapterId": "bot-ch15",
              "title": "Population Interactions",
              "subtopics": [
                "Predation (Prickly pear-moth, Pisaster), Competition (Gause, MacArthur warblers)",
                "Parasitism (brood parasitism in cuckoo), Commensalism (orchid-mango, barnacle-whale)",
                "Mutualism (fig-wasp, Ophrys sexual deceit) & Amensalism"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 11",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "bot-ch16",
          "subjectId": "botany",
          "unitId": "bot-u4",
          "title": "Ecosystem",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "bot-ch16-t1",
              "subjectId": "botany",
              "unitId": "bot-u4",
              "chapterId": "bot-ch16",
              "title": "Structure, Productivity & Decomposition",
              "subtopics": [
                "Stratification & ecosystem components",
                "GPP, NPP = GPP − R & secondary productivity",
                "Fragmentation, leaching, catabolism, humification & mineralisation"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 12",
              "highYieldTag": true
            },
            {
              "id": "bot-ch16-t2",
              "subjectId": "botany",
              "unitId": "bot-u4",
              "chapterId": "bot-ch16",
              "title": "Energy Flow & Food Chains",
              "subtopics": [
                "PAR (<50% of solar radiation; plants capture 2–10% of PAR)",
                "Grazing (GFC) vs Detritus (DFC) food chains & Lindeman's 10% law"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 12",
              "highYieldTag": true
            },
            {
              "id": "bot-ch16-t3",
              "subjectId": "botany",
              "unitId": "bot-u4",
              "chapterId": "bot-ch16",
              "title": "Ecological Pyramids",
              "subtopics": [
                "Pyramids of number, biomass & energy",
                "Always upright energy pyramid & inverted sea biomass pyramid",
                "Limitations of ecological pyramids (saprophytes excluded)"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 12",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "bot-ch17",
          "subjectId": "botany",
          "unitId": "bot-u4",
          "title": "Biodiversity and Conservation",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "bot-ch17-t1",
              "subjectId": "botany",
              "unitId": "bot-u4",
              "chapterId": "bot-ch17",
              "title": "Levels & Patterns of Biodiversity",
              "subtopics": [
                "Genetic, species & ecological diversity; Robert May's 7 million estimate",
                "Latitudinal gradient & Alexander von Humboldt species-area curve (log S = log C + Z log A)",
                "David Tilman's plot & Paul Ehrlich's Rivet Popper hypothesis"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 13",
              "highYieldTag": true
            },
            {
              "id": "bot-ch17-t2",
              "subjectId": "botany",
              "unitId": "bot-u4",
              "chapterId": "bot-ch17",
              "title": "Loss of Biodiversity (The Evil Quartet)",
              "subtopics": [
                "Habitat loss & fragmentation (Amazon lungs of planet)",
                "Over-exploitation (Steller's sea cow, passenger pigeon)",
                "Alien species invasions (Nile perch, Parthenium, Clarias) & co-extinctions"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 13",
              "highYieldTag": true
            },
            {
              "id": "bot-ch17-t3",
              "subjectId": "botany",
              "unitId": "bot-u4",
              "chapterId": "bot-ch17",
              "title": "Conservation Strategies",
              "subtopics": [
                "Narrowly/broadly utilitarian & ethical reasons",
                "In-situ: 34 global hotspots (Western Ghats, Himalaya, Indo-Burma), biosphere reserves, sacred groves",
                "Ex-situ: zoological parks, botanical gardens, cryopreservation & Earth Summit/WSSD"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 13",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "zoo-u1",
      "subjectId": "zoology",
      "unitNumber": 1,
      "title": "Animal Diversity, Tissues & Biomolecules",
      "chapters": [
        {
          "id": "zoo-ch1",
          "subjectId": "zoology",
          "unitId": "zoo-u1",
          "title": "Animal Kingdom",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "zoo-ch1-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u1",
              "chapterId": "zoo-ch1",
              "title": "Basis of Classification",
              "subtopics": [
                "Levels of organisation, symmetry & diploblastic/triploblastic germ layers",
                "Acoelomate, pseudocoelomate & coelomate plans",
                "Metameric segmentation & notochord"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 4",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch1-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u1",
              "chapterId": "zoo-ch1",
              "title": "Non-Chordates (Porifera to Hemichordata)",
              "subtopics": [
                "Porifera (water canal), Cnidaria (cnidoblasts, metagenesis), Ctenophora (comb plates)",
                "Platyhelminthes (flame cells), Aschelminthes, Annelida, Arthropoda (largest)",
                "Mollusca (radula), Echinodermata (water vascular system) & Hemichordata"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 4",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch1-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u1",
              "chapterId": "zoo-ch1",
              "title": "Chordates & Vertebrate Classes",
              "subtopics": [
                "Urochordata, Cephalochordata & Vertebrata",
                "Cyclostomata, Chondrichthyes vs Osteichthyes & Amphibia",
                "Reptilia, Aves (pneumatic bones) & Mammalia diagnostic traits"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 4",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "zoo-ch2",
          "subjectId": "zoology",
          "unitId": "zoo-u1",
          "title": "Structural Organisation in Animals",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "zoo-ch2-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u1",
              "chapterId": "zoo-ch2",
              "title": "Animal Tissues & Cell Junctions",
              "subtopics": [
                "Simple & compound epithelium; tight, adhering & gap junctions",
                "Loose, dense & specialised connective tissues (cartilage, bone, blood)",
                "Skeletal, smooth & cardiac muscles; neurons & neuroglia"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 7",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch2-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u1",
              "chapterId": "zoo-ch2",
              "title": "Morphology & Digestive/Respiratory Systems of Frog",
              "subtopics": [
                "Rana tigrina skin, camouflage, aestivation & hibernation",
                "Alimentary canal & cutaneous/buccal/pulmonary respiration"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 7",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch2-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u1",
              "chapterId": "zoo-ch2",
              "title": "Vascular, Excretory, Neural & Reproductive Systems of Frog",
              "subtopics": [
                "3-chambered heart, hepatic & renal portal systems, nucleated RBCs",
                "Ureotelic mesonephric kidneys, 10 pairs cranial nerves & Bidder's canal"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 7",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "zoo-ch3",
          "subjectId": "zoology",
          "unitId": "zoo-u1",
          "title": "Biomolecules (Biology)",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "zoo-ch3-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u1",
              "chapterId": "zoo-ch3",
              "title": "Metabolites, Amino Acids & Lipids",
              "subtopics": [
                "Acid-soluble pool vs acid-insoluble biomacromolecules",
                "Primary vs secondary metabolites (alkaloids, lectins, toxins, drugs)",
                "Zwitterionic amino acids, fatty acids, glycerol & lecithin"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 9",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch3-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u1",
              "chapterId": "zoo-ch3",
              "title": "Proteins, Polysaccharides & Nucleic Acids",
              "subtopics": [
                "Primary, secondary, tertiary & quaternary (Hb) protein structures; RuBisCO & collagen",
                "Glycosidic, peptide & phosphodiester bonds; cellulose, starch, glycogen, inulin, chitin"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 9",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch3-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u1",
              "chapterId": "zoo-ch3",
              "title": "Enzymes: Kinetics, Inhibition & Cofactors",
              "subtopics": [
                "Activation energy lowering & effect of temp/pH/[S] (Km & Vmax)",
                "Competitive inhibition (malonate on succinate dehydrogenase)",
                "6 enzyme classes; prosthetic groups, coenzymes & metal ion cofactors"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 9",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "zoo-u2",
      "subjectId": "zoology",
      "unitNumber": 2,
      "title": "Human Physiology",
      "chapters": [
        {
          "id": "zoo-ch4",
          "subjectId": "zoology",
          "unitId": "zoo-u2",
          "title": "Breathing and Exchange of Gases",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "zoo-ch4-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch4",
              "title": "Respiratory Organs, Mechanism & Lung Volumes",
              "subtopics": [
                "Human respiratory tract & alveolar diffusion membrane (3 layers)",
                "Inspiration/expiration mechanics (diaphragm & intercostals)",
                "TV, IRV, ERV, RV, IC, EC, FRC, VC & TLC"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 14",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch4-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch4",
              "title": "Gas Exchange & Transport of O₂ / CO₂",
              "subtopics": [
                "Partial pressures of O₂ & CO₂ in alveoli, blood & tissues",
                "Sigmoid Hb-O₂ dissociation curve & Bohr effect (right/left shift)",
                "CO₂ transport: 70% HCO₃⁻ (carbonic anhydrase), 20–25% carbamino-Hb, 7% plasma"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 14",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch4-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch4",
              "title": "Regulation & Respiratory Disorders",
              "subtopics": [
                "Medullary rhythm centre, pneumotaxic centre (pons) & chemosensitive area",
                "Asthma, emphysema (cigarette smoking) & occupational respiratory disorders"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 14",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "zoo-ch5",
          "subjectId": "zoology",
          "unitId": "zoo-u2",
          "title": "Body Fluids and Circulation",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "zoo-ch5-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch5",
              "title": "Blood, Lymph, Blood Groups & Coagulation",
              "subtopics": [
                "Plasma proteins (fibrinogen, globulins, albumins) & formed elements (RBC, WBC types, platelets)",
                "ABO & Rh blood grouping (erythroblastosis foetalis)",
                "Thrombokinase clotting cascade (prothrombin → thrombin → fibrin, Ca²⁺)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 15",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch5-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch5",
              "title": "Heart Anatomy, Cardiac Cycle & ECG",
              "subtopics": [
                "SA node (pacemaker), AV node, Bundle of His & Purkinje fibres",
                "Cardiac cycle (0.8 s), stroke volume (70 mL), cardiac output (~5 L/min) & lub-dub sounds",
                "Standard ECG waves: P, QRS & T interpretation"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 15",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch5-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch5",
              "title": "Double Circulation, Regulation & Disorders",
              "subtopics": [
                "Pulmonary, systemic, hepatic portal & coronary circulation",
                "Autonomic neural & adrenal regulation of heart rate",
                "Hypertension, CAD, angina pectoris & heart failure"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 15",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "zoo-ch6",
          "subjectId": "zoology",
          "unitId": "zoo-u2",
          "title": "Excretory Products and Their Elimination",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "zoo-ch6-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch6",
              "title": "Nitrogenous Wastes & Nephron Structure",
              "subtopics": [
                "Ammonotelism, ureotelism & uricotelism with examples",
                "Cortical vs juxtamedullary nephrons & Malpighian body"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 16",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch6-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch6",
              "title": "Urine Formation & Counter-Current Mechanism",
              "subtopics": [
                "Glomerular filtration (GFR 125 mL/min), PCT/DCT reabsorption & tubular secretion",
                "Henle's loop & vasa recta counter-current osmolarity gradient (300→1200 mOsmol/L)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 16",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch6-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch6",
              "title": "Regulation of Kidney Function & Disorders",
              "subtopics": [
                "ADH (osmoreceptors), JGA Renin-Angiotensin-Aldosterone (RAAS) & ANF check",
                "Micturition reflex, uraemia, haemodialysis, renal calculi & glomerulonephritis"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 16",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "zoo-ch7",
          "subjectId": "zoology",
          "unitId": "zoo-u2",
          "title": "Locomotion and Movement",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "zoo-ch7-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch7",
              "title": "Muscle Structure & Sliding Filament Mechanism",
              "subtopics": [
                "Skeletal, visceral & cardiac muscles; sarcomere (A, I, H, Z, M bands)",
                "Actin (F-actin, tropomyosin, troponin) & Myosin (meromyosin) structure",
                "Ca²⁺-troponin binding, ATP cross-bridge cycle & red vs white fibres"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 17",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch7-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch7",
              "title": "Human Skeletal System",
              "subtopics": [
                "Axial skeleton (80 bones: skull, vertebral column, sternum, 12 pairs ribs)",
                "Appendicular skeleton (126 bones: limbs, pectoral & pelvic girdles)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 17",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch7-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch7",
              "title": "Joints & Musculoskeletal Disorders",
              "subtopics": [
                "Fibrous, cartilaginous & synovial joints (ball-socket, hinge, pivot, gliding, saddle)",
                "Myasthenia gravis, muscular dystrophy, tetany, arthritis, osteoporosis & gout"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 17",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "zoo-ch8",
          "subjectId": "zoology",
          "unitId": "zoo-u2",
          "title": "Neural Control and Coordination",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "zoo-ch8-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch8",
              "title": "Neuron & Nerve Impulse Conduction",
              "subtopics": [
                "Multipolar, bipolar & unipolar neurons; myelinated vs unmyelinated axons",
                "Resting membrane potential (3 Na⁺ out / 2 K⁺ in pump)",
                "Depolarisation (Na⁺ influx), repolarisation (K⁺ efflux) & saltatory conduction"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 18",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch8-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch8",
              "title": "Synaptic Transmission",
              "subtopics": [
                "Electrical vs chemical synapses",
                "Ca²⁺-triggered synaptic vesicle fusion & neurotransmitter binding"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 18",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch8-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch8",
              "title": "Central Nervous System (Human Brain)",
              "subtopics": [
                "Forebrain: cerebrum (association areas), thalamus & hypothalamus (limbic system)",
                "Midbrain (corpora quadrigemina) & Hindbrain (pons, cerebellum, medulla oblongata)"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 18",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "zoo-ch9",
          "subjectId": "zoology",
          "unitId": "zoo-u2",
          "title": "Chemical Coordination and Integration",
          "classLevel": "Class 11",
          "topics": [
            {
              "id": "zoo-ch9-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch9",
              "title": "Hypothalamus, Pituitary & Pineal Glands",
              "subtopics": [
                "Releasing/inhibiting hormones & portal circulation",
                "Adenohypophysis (GH, PRL, TSH, ACTH, LH, FSH) & Neurohypophysis (Oxytocin, ADH)",
                "Pineal melatonin & diurnal rhythm"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 19",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch9-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch9",
              "title": "Thyroid, Parathyroid, Thymus, Adrenal & Pancreas",
              "subtopics": [
                "Thyroxine/TCT vs PTH (Ca²⁺ homeostasis) & Thymosin (T-lymphocytes)",
                "Adrenal medulla (catecholamines) vs cortex (cortisol, aldosterone, androgens)",
                "Pancreatic α-cells (glucagon) & β-cells (insulin) + GI/kidney/heart hormones"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 19",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch9-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u2",
              "chapterId": "zoo-ch9",
              "title": "Mechanism of Hormone Action & Disorders",
              "subtopics": [
                "Membrane-bound receptors (cAMP, IP₃, Ca²⁺ second messengers) vs intracellular steroid/thyroid receptors",
                "Gigantism, acromegaly, goitre, Graves', Addison's, diabetes mellitus & insipidus"
              ],
              "ncertRef": "NCERT Class 11 Biology — Ch. 19",
              "highYieldTag": true
            }
          ]
        }
      ]
    },
    {
      "id": "zoo-u3",
      "subjectId": "zoology",
      "unitNumber": 3,
      "title": "Reproduction, Evolution, Health & Biotechnology",
      "chapters": [
        {
          "id": "zoo-ch10",
          "subjectId": "zoology",
          "unitId": "zoo-u3",
          "title": "Human Reproduction",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "zoo-ch10-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch10",
              "title": "Male & Female Reproductive Systems + Gametogenesis",
              "subtopics": [
                "Seminiferous tubules (Sertoli & Leydig cells), accessory glands & sperm structure",
                "Ovary, fallopian tube, uterus & hormonal control of spermatogenesis vs oogenesis"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 2",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch10-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch10",
              "title": "Menstrual Cycle & Fertilisation",
              "subtopics": [
                "Menstrual, follicular, ovulatory (LH surge) & luteal (progesterone) phases",
                "Acrosomal reaction, cortical block to polyspermy & meiosis II completion"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 2",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch10-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch10",
              "title": "Embryonic Development, Placenta & Parturition",
              "subtopics": [
                "Cleavage, morula, blastocyst implantation & germ layers",
                "Placental hormones (hCG, hPL, relaxin, oestrogen, progesterone)",
                "Foetal ejection reflex (oxytocin) & colostrum lactation"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 2",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "zoo-ch11",
          "subjectId": "zoology",
          "unitId": "zoo-u3",
          "title": "Reproductive Health",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "zoo-ch11-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch11",
              "title": "Population Stabilisation & Contraceptive Methods",
              "subtopics": [
                "Natural methods (periodic abstinence, lactational amenorrhoea) & barriers",
                "IUDs: non-medicated (Lippes), Cu-releasing (CuT, Multiload 375), hormone-releasing (LNG-20)",
                "Oral pills (progestogen-oestrogen, Saheli), implants & surgical vasectomy/tubectomy"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 3",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch11-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch11",
              "title": "MTP & Sexually Transmitted Infections (STIs)",
              "subtopics": [
                "Medical Termination of Pregnancy (MTP) safe window & legal safeguards",
                "Curable vs incurable STIs (Hepatitis-B, genital herpes, HIV) & amniocentesis ban"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 3",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch11-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch11",
              "title": "Infertility & Assisted Reproductive Technologies (ART)",
              "subtopics": [
                "IVF-ET (test-tube baby): ZIFT (≤8 blastomeres) vs IUT (>8 blastomeres)",
                "GIFT, ICSI & Artificial Insemination (IUI)"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 3",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "zoo-ch12",
          "subjectId": "zoology",
          "unitId": "zoo-u3",
          "title": "Evolution",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "zoo-ch12-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch12",
              "title": "Origin of Life & Evidences of Evolution",
              "subtopics": [
                "Oparin-Haldane chemical evolution & S.L. Miller's 1953 experiment (CH₄, H₂, NH₃, H₂O)",
                "Homologous (divergent) vs analogous (convergent) organs & industrial melanism",
                "Adaptive radiation (Darwin's finches & Australian marsupials)"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 6",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch12-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch12",
              "title": "Mechanisms & Hardy-Weinberg Principle",
              "subtopics": [
                "Darwin's natural selection vs Hugo de Vries' saltation (mutations)",
                "Hardy-Weinberg equilibrium (p² + 2pq + q² = 1) & 5 disturbing factors",
                "Stabilising, directional & disruptive natural selection"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 6",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch12-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch12",
              "title": "Brief Account of Evolution & Human Evolution",
              "subtopics": [
                "Geological timeline (invertebrates → fish → amphibians → reptiles → mammals)",
                "Dryopithecus, Ramapithecus, Australopithecus, Homo habilis, H. erectus, Neanderthal & H. sapiens"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 6",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "zoo-ch13",
          "subjectId": "zoology",
          "unitId": "zoo-u3",
          "title": "Human Health and Disease",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "zoo-ch13-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch13",
              "title": "Common Human Diseases & Pathogens",
              "subtopics": [
                "Typhoid (Widal), Pneumonia, Common cold, Malaria (Plasmodium sporozoite/haemozoin)",
                "Amoebiasis, Ascariasis, Filariasis (Wuchereria) & Ringworm"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 7",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch13-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch13",
              "title": "Immunity, Vaccines, Allergies & Autoimmunity",
              "subtopics": [
                "Innate barriers vs Acquired humoral (B-cells, H₂L₂ IgA/IgG/IgE/IgM) & CMI (T-cells)",
                "Active vs passive immunity (colostrum, antivenom) & recombinant vaccines",
                "Allergy (IgE, mast cell histamine) & autoimmune diseases (rheumatoid arthritis)"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 7",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch13-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch13",
              "title": "AIDS, Cancer & Drug/Alcohol Abuse",
              "subtopics": [
                "HIV retrovirus (reverse transcriptase, helper T-cell depletion, ELISA)",
                "Benign vs malignant tumours (metastasis), oncogenes & biopsy/MRI/chemotherapy",
                "Opioids (heroin/Papaver), Cannabinoids (Cannabis) & Coca alkaloids (cocaine)"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 7",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "zoo-ch14",
          "subjectId": "zoology",
          "unitId": "zoo-u3",
          "title": "Biotechnology: Principles and Processes",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "zoo-ch14-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch14",
              "title": "Tools of Recombinant DNA Technology",
              "subtopics": [
                "Restriction endonucleases (EcoRI palindromic cuts, sticky ends) & DNA ligase",
                "Agarose gel electrophoresis (anode migration, EtBr UV staining, elution)",
                "Cloning vectors: pBR322 (ori, rop, ampR, tetR), insertional inactivation & Ti plasmid"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 9",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch14-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch14",
              "title": "Competent Host & DNA Isolation",
              "subtopics": [
                "Ca²⁺ heat-shock, micro-injection, gene gun (biolistics) & disarmed pathogens",
                "Cell lysis (lysozyme, cellulase, chitinase) & chilled ethanol DNA precipitation"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 9",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch14-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch14",
              "title": "PCR, Bioreactors & Downstream Processing",
              "subtopics": [
                "PCR: Denaturation, Annealing & Extension using thermostable Taq polymerase",
                "Simple stirred-tank vs sparged stirred-tank bioreactors",
                "Downstream separation, purification & quality control"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 9",
              "highYieldTag": true
            }
          ]
        },
        {
          "id": "zoo-ch15",
          "subjectId": "zoology",
          "unitId": "zoo-u3",
          "title": "Biotechnology and Its Applications",
          "classLevel": "Class 12",
          "topics": [
            {
              "id": "zoo-ch15-t1",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch15",
              "title": "Applications in Agriculture",
              "subtopics": [
                "Bt cotton/corn: CryIAc/CryIIAb (bollworm) & CryIAb (corn borer) alkaline gut activation",
                "RNA interference (RNAi) against nematode Meloidegyne incognita in tobacco roots"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 10",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch15-t2",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch15",
              "title": "Applications in Medicine",
              "subtopics": [
                "Eli Lilly recombinant human insulin (separate A & B chains + disulphide bonds)",
                "First clinical gene therapy (1990) for ADA deficiency",
                "Molecular diagnostics: PCR, ELISA (antigen-antibody) & radioactive probes"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 10",
              "highYieldTag": true
            },
            {
              "id": "zoo-ch15-t3",
              "subjectId": "zoology",
              "unitId": "zoo-u3",
              "chapterId": "zoo-ch15",
              "title": "Transgenic Animals & Ethical Issues",
              "subtopics": [
                "Transgenic mice/Rosie cow (α-lactalbumin) & α-1-antitrypsin for emphysema",
                "GEAC regulatory body, biopiracy (Basmati rice, turmeric, neem) & patent ethics"
              ],
              "ncertRef": "NCERT Class 12 Biology — Ch. 10",
              "highYieldTag": true
            }
          ]
        }
      ]
    }
  ]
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

export function getAllSyllabusChapters(dataset: SyllabusDataset = NEET_2027_SYLLABUS_BASELINE): SyllabusChapter[] {
  const result: SyllabusChapter[] = [];
  for (const unit of dataset.units) {
    for (const chapter of unit.chapters) {
      result.push(chapter);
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
