export const sampleProfiles = {
  computerEngineer: {
    profile: {
      firstName: "Alex",
      lastName: "Morgan",
      jobTitle: "Senior Cloud & Full Stack Software Engineer",
      email: "alex.morgan@deepgya.io",
      phone: "+1 (555) 382-9014",
      location: "San Francisco, CA (Open to Remote)",
      website: "https://alexmorgan.dev",
      linkedin: "linkedin.com/in/alexmorgandev",
      github: "github.com/alexmorgan",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
      showAvatar: true,
      summary: "High-impact Computer Engineer with 7+ years of experience architecting distributed cloud applications, microservices, and real-time streaming pipelines. Spearheaded containerized Kubernetes deployment cutting infrastructure overhead by 42% while scaling SaaS throughput to 3.5M active monthly requests. Passionate about clean system architecture, developer velocity, and high-concurrency systems."
    },
    experience: [
      {
        id: "exp-cs-1",
        title: "Senior Full Stack Tech Lead",
        company: "Stripe / DeepGya Cloud",
        location: "San Francisco, CA",
        startDate: "2022-03",
        endDate: "Present",
        current: true,
        description: "• Architected distributed payment processing microservices using Go, Node.js, and Redis, ensuring 99.999% SLA across $14M daily volume.\n• Led migration to modern React 19 and Next.js micro-frontends, cutting initial bundle load time by 48%.\n• Instituted automated CI/CD pipelines with GitHub Actions, raising automated unit/integration test coverage from 68% to 94%.\n• Integrated LLM vector retrieval (RAG) into candidate search, reducing customer query resolution latency by 35%."
      },
      {
        id: "exp-cs-2",
        title: "Systems & Backend Software Engineer",
        company: "Apex Distributed Labs",
        location: "Seattle, WA",
        startDate: "2019-06",
        endDate: "2022-02",
        current: false,
        description: "• Engineered fault-tolerant distributed message broker handling 80,000 events/sec with Apache Kafka and PostgreSQL.\n• Diagnosed critical database query bottlenecks, reducing p99 latency from 320ms to 28ms.\n• Provisioned multi-region cloud infrastructure on AWS utilizing Terraform, Docker, and Kubernetes (EKS)."
      }
    ],
    education: [
      {
        id: "edu-cs-1",
        degree: "B.S. in Computer Science & Engineering",
        school: "University of California, Berkeley",
        location: "Berkeley, CA",
        startDate: "2015-09",
        endDate: "2019-05",
        current: false,
        gpa: "3.89 / 4.0",
        description: "Dean's Honors List. Coursework: Distributed Operating Systems, Advanced Algorithms, Database Architecture, Machine Learning, Computer Networks."
      }
    ],
    skills: [
      {
        category: "Programming & Languages",
        items: ["TypeScript", "JavaScript", "Go (Golang)", "Python", "Rust", "C++", "SQL"]
      },
      {
        category: "Frontend & Full Stack",
        items: ["React", "Next.js", "Tailwind CSS", "GraphQL", "WebSockets", "Vite", "Redux Toolkit"]
      },
      {
        category: "Cloud & Distributed Systems",
        items: ["AWS (EKS, S3, Lambda)", "Docker", "Kubernetes", "Kafka", "Redis", "PostgreSQL", "Terraform", "CI/CD"]
      },
      {
        category: "Engineering Practices",
        items: ["System Design", "Microservices", "TDD", "Agile / Scrum", "Observability (Datadog)", "RESTful APIs"]
      }
    ],
    projects: [
      {
        id: "proj-cs-1",
        title: "HyperFlow - Distributed Task Engine",
        subtitle: "Go, Redis, gRPC, React",
        link: "https://github.com/alexmorgan/hyperflow",
        description: "Open-source asynchronous job broker processing 50,000 jobs/sec with sub-millisecond dispatching. Starred by 3,400+ developers on GitHub."
      }
    ],
    certifications: [
      {
        id: "cert-cs-1",
        title: "AWS Certified Solutions Architect – Professional",
        issuer: "Amazon Web Services",
        date: "2023",
        credentialId: "AWS-PSA-882194"
      },
      {
        id: "cert-cs-2",
        title: "Certified Kubernetes Administrator (CKA)",
        issuer: "CNCF",
        date: "2022",
        credentialId: "CKA-77401-22"
      }
    ],
    languages: [
      { id: "lang-cs-1", language: "English", proficiency: "Native / Bilingual" },
      { id: "lang-cs-2", language: "German", proficiency: "Professional Working" }
    ],
    customSections: []
  },

  electricalEngineer: {
    profile: {
      firstName: "David",
      lastName: "Kowalski",
      jobTitle: "Senior Electrical & Embedded Hardware Engineer (PE)",
      email: "david.kowalski@deepgya.io",
      phone: "+1 (555) 819-3302",
      location: "Austin, TX (Open to Relocation)",
      website: "https://davidkowalski-ee.dev",
      linkedin: "linkedin.com/in/davidkowalski-ee",
      github: "github.com/dkowalski-ee",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
      showAvatar: true,
      summary: "Licensed Professional Electrical Engineer (PE) with 8+ years specializing in high-speed PCB hardware design, embedded firmware development (C/C++), power electronics, and industrial automation. Led end-to-end design of 12-layer impedance-matched boards for aerospace and IoT sensors, meeting strict IEEE, UL, and CE EMC compliance standards."
    },
    experience: [
      {
        id: "exp-ee-1",
        title: "Lead Electrical & Hardware Engineer",
        company: "Tesla / Novaira Energy Systems",
        location: "Austin, TX",
        startDate: "2021-04",
        endDate: "Present",
        current: true,
        description: "• Spearheaded the schematic design and multi-layer layout of 800V DC-DC converters and Battery Management Systems (BMS).\n• Formulated automated Hardware-in-the-Loop (HIL) test racks using National Instruments LabVIEW, shrinking hardware verification cycles by 32%.\n• Optimized high-speed differential signal routing for DDR4 and PCIe Gen 3 in Altium Designer with rigorous EMC/EMI mitigation.\n• Developed low-power FreeRTOS firmware in Embedded C on STM32 microcontrollers, cutting sleep power consumption by 45%."
      },
      {
        id: "exp-ee-2",
        title: "Electrical Systems Engineer",
        company: "Siemens Energy & Automation",
        location: "Houston, TX",
        startDate: "2018-06",
        endDate: "2021-03",
        current: false,
        description: "• Engineered 480V/13.8kV electrical distribution single-line diagrams, substation protection relays, and transformer sizing.\n• Programmed Siemens TIA Portal PLC ladder logic and SCADA Human-Machine Interfaces (HMI) for continuous manufacturing plants.\n• Conducted short-circuit and arc flash hazard evaluations using ETAP software in compliance with NFPA 70E standards."
      }
    ],
    education: [
      {
        id: "edu-ee-1",
        degree: "B.S. in Electrical & Electronics Engineering",
        school: "Purdue University",
        location: "West Lafayette, IN",
        startDate: "2014-08",
        endDate: "2018-05",
        current: false,
        gpa: "3.91 / 4.0",
        description: "Focus on Power Electronics, Embedded Systems, Signal Integrity, and Semiconductor Physics. IEEE Student Chair."
      }
    ],
    skills: [
      {
        category: "Hardware & PCB Design",
        items: ["Altium Designer", "Cadence OrCAD", "High-Speed Layout", "EMC/EMI Shielding", "Signal Integrity", "DFM/DFA"]
      },
      {
        category: "Embedded Firmware & Protocols",
        items: ["Embedded C/C++", "FreeRTOS", "STM32 / ARM Cortex", "CAN Bus", "SPI / I2C / UART", "BLE / Zigbee", "LabVIEW"]
      },
      {
        category: "Power Systems & Simulation",
        items: ["ETAP", "MATLAB Simulink", "LTspice", "PSpice", "Switchgear & VFDs", "Motor Controls", "NFPA 70E / NEC"]
      },
      {
        category: "Laboratory Equipment",
        items: ["Digital Oscilloscopes", "Spectrum Analyzers", "Logic Analyzers", "Thermal Imaging", "Soldering & Rework"]
      }
    ],
    projects: [
      {
        id: "proj-ee-1",
        title: "Smart Solar MPPT Inverter & Grid Tie",
        subtitle: "Hardware Design, GaN FETs, STM32",
        link: "https://github.com/dkowalski-ee/mppt-inverter",
        description: "Custom 1.5kW maximum power point tracking inverter achieving 97.8% peak efficiency using GaN transistors."
      }
    ],
    certifications: [
      {
        id: "cert-ee-1",
        title: "Professional Engineer (PE) – Electrical & Computer",
        issuer: "Texas Board of Professional Engineers (TBPE)",
        date: "2022",
        credentialId: "PE-TX-104921"
      },
      {
        id: "cert-ee-2",
        title: "IPC Certified Interconnect Designer (CID+)",
        issuer: "IPC",
        date: "2020",
        credentialId: "CID-8820"
      }
    ],
    languages: [
      { id: "lang-ee-1", language: "English", proficiency: "Native" },
      { id: "lang-ee-2", language: "Polish", proficiency: "Bilingual" }
    ],
    customSections: []
  },

  civilEngineer: {
    profile: {
      firstName: "Sarah",
      lastName: "Jenkins",
      jobTitle: "Senior Structural & Infrastructure Civil Engineer (PE, SE)",
      email: "sarah.jenkins@deepgya.io",
      phone: "+1 (555) 441-9820",
      location: "Chicago, IL & Hybrid",
      website: "https://sarahjenkins-civil.com",
      linkedin: "linkedin.com/in/sarahjenkins-pe",
      github: "autodesk.com/sarahjenkins-bim",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
      showAvatar: true,
      summary: "Licensed Professional Engineer (PE, SE) with 9+ years managing multi-million dollar structural design, seismic analysis, and commercial infrastructure projects. Expertise in ETABS, STAAD.Pro, Autodesk Revit BIM modeling, and ASCE 7 / ACI 318 building codes. Proven track record executing 14 high-rise and bridge projects on schedule and within budget."
    },
    experience: [
      {
        id: "exp-ce-1",
        title: "Principal Structural Project Engineer",
        company: "AECOM / Infrastructure Solutions",
        location: "Chicago, IL",
        startDate: "2020-08",
        endDate: "Present",
        current: true,
        description: "• Directed the structural analysis and foundation design for a 42-story mixed-use commercial tower ($180M budget).\n• Generated 3D dynamic finite element seismic and wind load models in ETABS and SAFE, reducing concrete volume by 12% through value engineering.\n• Spearheaded cross-discipline BIM clash detection in Autodesk Navisworks with mechanical and architectural squads, preventing 140+ site RFIs.\n• Reviewed concrete mix designs, post-tensioned slab tendons, and steel shear wall connection details according to AISC 360 standards."
      },
      {
        id: "exp-ce-2",
        title: "Civil & Structural Site Engineer",
        company: "Turner Construction",
        location: "Dallas, TX",
        startDate: "2016-06",
        endDate: "2020-07",
        current: false,
        description: "• Managed on-site structural inspections, deep foundation pile integrity testing, and rebar placement verification for highway overpasses.\n• Formulated detailed structural drawing sets and bar bending schedules (BBS) using AutoCAD Civil 3D and Revit.\n• Oversaw OSHA job-site safety compliance and supervised daily subcontractors across 220,000 sq ft construction footprint."
      }
    ],
    education: [
      {
        id: "edu-ce-1",
        degree: "M.S. in Structural Engineering",
        school: "University of Illinois Urbana-Champaign",
        location: "Champaign, IL",
        startDate: "2014-09",
        endDate: "2016-05",
        current: false,
        gpa: "3.94 / 4.0",
        description: "Specialized in Earthquake Engineering, Prestressed Concrete Design, and Non-Linear Finite Element Analysis."
      },
      {
        id: "edu-ce-2",
        degree: "B.S. in Civil Engineering",
        school: "University of Michigan",
        location: "Ann Arbor, MI",
        startDate: "2010-09",
        endDate: "2014-05",
        current: false,
        gpa: "3.88 / 4.0",
        description: "Summa Cum Laude. ASCE Student Chapter President."
      }
    ],
    skills: [
      {
        category: "Structural Analysis & FEA",
        items: ["ETABS", "SAP2000", "STAAD.Pro", "SAFE", "RISA-3D", "Non-linear Seismic Analysis", "Wind Tunnel Modeling"]
      },
      {
        category: "BIM & Drafting Software",
        items: ["Autodesk Revit", "AutoCAD Civil 3D", "Navisworks Manage", "Bluebeam Revu", "Rhino / Grasshopper"]
      },
      {
        category: "Building Codes & Standards",
        items: ["IBC 2024", "ASCE 7-22", "ACI 318 (Concrete)", "AISC 360 (Steel)", "AASHTO LRFD", "OSHA 30-Hour"]
      },
      {
        category: "Project & Site Management",
        items: ["Primavera P6", "Construction Administration", "Submittal & RFI Review", "Foundation Testing", "Value Engineering"]
      }
    ],
    projects: [
      {
        id: "proj-ce-1",
        title: "Metropolitan Cable-Stayed Pedestrian Bridge",
        subtitle: "Structural Lead, Cable Tensioning & Vibration",
        link: "https://sarahjenkins-civil.com/projects/bridge",
        description: "320-meter landmark pedestrian bridge over Chicago River with integrated tuned mass dampers for pedestrian comfort."
      }
    ],
    certifications: [
      {
        id: "cert-ce-1",
        title: "Licensed Structural Engineer (SE)",
        issuer: "Illinois Department of Financial and Professional Regulation",
        date: "2021",
        credentialId: "SE-IL-081920"
      },
      {
        id: "cert-ce-2",
        title: "LEED AP Building Design + Construction (BD+C)",
        issuer: "U.S. Green Building Council",
        date: "2019",
        credentialId: "LEED-BDC-44109"
      }
    ],
    languages: [
      { id: "lang-ce-1", language: "English", proficiency: "Native" },
      { id: "lang-ce-2", language: "Spanish", proficiency: "Professional Working" }
    ],
    customSections: []
  },

  mechanicalEngineer: {
    profile: {
      firstName: "Marcus",
      lastName: "Sterling",
      jobTitle: "Senior Mechanical & Product Design Engineer",
      email: "marcus.sterling@deepgya.io",
      phone: "+1 (555) 912-3844",
      location: "Detroit, MI (Open to Relocation)",
      website: "https://marcussterling-mech.dev",
      linkedin: "linkedin.com/in/marcussterling-mech",
      github: "grabcad.com/marcussterling",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
      showAvatar: true,
      summary: "Mechanical Engineer with 8+ years experience designing precision electromechanical products, automotive chassis components, and thermal dissipation systems. Expert in SolidWorks 3D CAD, GD&T (ASME Y14.5), DFM/DFA for injection molding, CNC machining, and Ansys FEA thermal/stress simulations."
    },
    experience: [
      {
        id: "exp-me-1",
        title: "Staff Mechanical Design Engineer",
        company: "Ford Motor Company / Advanced Mobility",
        location: "Dearborn, MI",
        startDate: "2021-02",
        endDate: "Present",
        current: true,
        description: "• Engineered lightweight aluminum die-cast battery enclosures for next-gen electric vehicles, shaving 18% chassis mass.\n• Executed non-linear crash impact and thermal dissipation simulations using Ansys Mechanical, cutting physical crash tests by 3.\n• Applied stringent GD&T tolerance stack-up analyses across 80+ part assemblies, raising first-pass manufacturing yield to 99.4%."
      }
    ],
    education: [
      {
        id: "edu-me-1",
        degree: "B.S. in Mechanical Engineering",
        school: "Georgia Institute of Technology",
        location: "Atlanta, GA",
        startDate: "2014-08",
        endDate: "2018-05",
        current: false,
        gpa: "3.87 / 4.0",
        description: "Formula SAE Team Suspension Lead. Coursework: Thermodynamics, Fluid Mechanics, Kinematics, Heat Transfer, Machine Component Design."
      }
    ],
    skills: [
      {
        category: "CAD & Modeling",
        items: ["SolidWorks (CSWE)", "PTC Creo", "Autodesk Inventor", "Catia V5", "GD&T (ASME Y14.5)", "DFM / DFA"]
      },
      {
        category: "Simulation & CAE",
        items: ["Ansys Mechanical FEA", "Ansys Fluent CFD", "SolidWorks Simulation", "Thermal Management", "Vibration Analysis"]
      },
      {
        category: "Manufacturing Processes",
        items: ["Plastic Injection Molding", "Aluminum Die Casting", "CNC Machining (3/5 Axis)", "Sheet Metal Stamping", "3D Printing"]
      }
    ],
    projects: [],
    certifications: [
      {
        id: "cert-me-1",
        title: "Certified SolidWorks Expert (CSWE)",
        issuer: "Dassault Systèmes",
        date: "2021",
        credentialId: "CSWE-99214"
      }
    ],
    languages: [
      { id: "lang-me-1", language: "English", proficiency: "Native" }
    ],
    customSections: []
  },

  blank: {
    profile: {
      firstName: "",
      lastName: "",
      jobTitle: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      linkedin: "",
      github: "",
      avatar: "",
      showAvatar: false,
      summary: ""
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: [],
    customSections: []
  }
};

export const freshCleanResumeData = {
  profile: {
    firstName: "",
    lastName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
    avatar: "",
    showAvatar: false,
    summary: ""
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  customSections: []
};

export const subhadeepResumeData = {
  profile: {
    firstName: "Subhadeep",
    lastName: "Jana",
    jobTitle: "Full Stack Cloud Architect",
    email: "subhadeep@deepgya.io",
    phone: "+91 98765 43210",
    location: "Kolkata, WB (Open to Remote)",
    website: "https://deepgya.com",
    linkedin: "linkedin.com/in/subhadeep-jana",
    github: "github.com/subhadeepjana",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    showAvatar: true,
    summary: "Senior Full Stack Cloud Architect and Systems Engineer specializing in scalable cloud applications, distributed microservices, React/Next.js frontend systems, and high-throughput backend APIs."
  },
  experience: [
    {
      id: "exp-subha-1",
      title: "Senior Full Stack Tech Lead",
      company: "DeepGya Cloud Technologies",
      location: "Kolkata, WB / Remote",
      startDate: "2022-03",
      endDate: "Present",
      current: true,
      description: "• Architected high-performance web applications and cloud microservices ensuring 99.99% uptime and sub-second latencies.\n• Led development of responsive React workflows, custom component design systems, and real-time cloud data pipelines.\n• Spearheaded automated CI/CD deployment pipelines, optimizing build throughput and security benchmarks."
    },
    {
      id: "exp-subha-2",
      title: "Software & Systems Engineer",
      company: "Cloud Solutions Lab",
      location: "India",
      startDate: "2019-06",
      endDate: "2022-02",
      current: false,
      description: "• Engineered scalable REST APIs, relational and NoSQL database schemas, and caching layers.\n• Collaborated cross-functionally to deliver enterprise web products on tight turnaround deadlines."
    }
  ],
  education: [
    {
      id: "edu-cst-1",
      degree: "Diploma in Computer Science & Technology",
      school: "Canning Government Polytechnic",
      location: "Canning, West Bengal",
      startDate: "2015-09",
      endDate: "2019-05",
      current: false,
      gpa: "3.89 / 4.0",
      description: "Dean's Honors List. Coursework: Distributed Operating Systems, Advanced Algorithms, Database Architecture, Machine Learning, Computer Networks."
    },
    {
      id: "edu-bse-2",
      degree: "B.S. in Engineering",
      school: "University / Institute",
      location: "West Bengal, India",
      startDate: "2018",
      endDate: "2022",
      current: false,
      gpa: "3.8 / 4.0",
      description: "Dean's Honors List. Specialization in engineering design and applied project research."
    }
  ],
  skills: [
    {
      category: "Frontend & Web",
      items: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "HTML5/CSS3", "Next.js", "Vite"]
    },
    {
      category: "Backend & Cloud",
      items: ["Node.js", "Express", "Python", "Firebase", "Firestore", "REST APIs", "Cloud Architecture"]
    },
    {
      category: "Databases & Tools",
      items: ["PostgreSQL", "MongoDB", "Redis", "Git", "Docker", "Linux", "CI/CD"]
    }
  ],
  projects: [
    {
      id: "proj-subha-1",
      title: "DeepGya Resume Builder & Career Suite",
      subtitle: "React, Firebase, Tailwind CSS",
      link: "https://deepgya.com",
      description: "Full-featured professional resume builder with 100+ templates, ATS analysis, direct vector A4 PDF export, and cloud database auto-sync."
    }
  ],
  certifications: [
    {
      id: "cert-subha-1",
      title: "Full Stack Cloud Architecture Certification",
      issuer: "Cloud Authority",
      date: "2023",
      credentialId: "CERT-DG-9921"
    }
  ],
  languages: [
    { id: "lang-subha-1", language: "English", proficiency: "Professional Working" },
    { id: "lang-subha-2", language: "Bengali", proficiency: "Native" }
  ],
  customSections: []
};

export const initialResumeData = subhadeepResumeData;

export const initialDesignConfig = {
  template: "cs-fullstack-pro",
  primaryColor: "#059669",
  textColor: "#1e293b",
  headerColor: "#0f172a",
  fontFamily: "Inter",
  fontSize: "medium", // small, medium, large
  headingSize: "medium", // compact, medium, bold
  lineHeight: "normal", // tight, normal, relaxed
  pageMargin: "normal", // compact, normal, spacious
  sectionSpacing: "normal", // tight, normal, relaxed
  itemSpacing: "normal", // compact, normal, roomy
  photoShape: "circle", // circle, rounded, square
  photoSize: 76,
  showPhoto: true,
  skillsStyle: "tags",
  dateFormat: "MMM YYYY"
};

export const colorPresets = [
  { name: "Deep Ocean", color: "#2563eb" },
  { name: "Emerald Forest", color: "#059669" },
  { name: "Electric Indigo", color: "#4f46e5" },
  { name: "Semiconductor Teal", color: "#0f766e" },
  { name: "Obsidian Slate", color: "#1e293b" },
  { name: "Crimson Ruby", color: "#e11d48" },
  { name: "Sunset Amber", color: "#d97706" },
  { name: "Engineering Steel", color: "#334155" },
  { name: "Monochrome Pure", color: "#000000" }
];

export const fontPresets = [
  { name: "Inter", family: "'Inter', sans-serif", description: "Ultra-clean modern standard for tech & engineering" },
  { name: "Plus Jakarta Sans", family: "'Plus Jakarta Sans', sans-serif", description: "Sleek SaaS aesthetic, high readability" },
  { name: "Outfit", family: "'Outfit', sans-serif", description: "Modern geometric, great for designers & managers" },
  { name: "Roboto", family: "'Roboto', sans-serif", description: "Classic industrial & engineering corporate standard" },
  { name: "JetBrains Mono", family: "'JetBrains Mono', monospace", description: "Developer & firmware specialist signature" },
  { name: "Playfair Display", family: "'Playfair Display', serif", description: "Executive, academic & luxury elegance" },
  { name: "Merriweather", family: "'Merriweather', serif", description: "Traditional Ivy League & legal authority" }
];
