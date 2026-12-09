// 100+ Top Professional Resume Templates Catalog for DeepGya Resume Builder
// Specially tailored for Computer Engineering, Electrical Engineering, Civil Engineering, Mechanical, Leadership, Design & ATS
import { atsStrictTemplates } from './atsTemplatesConfig';

export const templateCategories = [
  { id: "all", name: "All Templates", icon: "Grid" },
  { id: "ats-special", name: "ATS-Strict Pro (Special)", icon: "FileCheck", isSpecial: true },
  { id: "computer", name: "Computer & Software Engineering", icon: "Code" },
  { id: "electrical", name: "Electrical & Electronics Engineering", icon: "Zap" },
  { id: "civil", name: "Civil & Structural Engineering", icon: "HardHat" },
  { id: "mechanical", name: "Mechanical & Industrial", icon: "Settings" },
  { id: "leadership", name: "Leadership & Product Management", icon: "Briefcase" },
  { id: "creative", name: "Creative & UI/UX Design", icon: "Palette" },
  { id: "ats", name: "ATS 100% Score Minimalist", icon: "ShieldCheck" },
  { id: "executive", name: "Executive & Corporate", icon: "Award" }
];

// Helper to generate comprehensive 100+ templates with rich metadata
const rawTemplates = [
  // --- COMPUTER & SOFTWARE ENGINEERING (25 Templates) ---
  {
    id: "cs-fullstack-pro",
    name: "Full Stack Architect",
    category: "computer",
    role: "Full Stack / Cloud Engineer",
    baseLayout: "zurich",
    color: "#2563eb",
    font: "Inter",
    badge: "Top Pick",
    description: "FlowCV-optimized modern 2-column layout with tech stack chips and metric-focused bullet points."
  },
  {
    id: "cs-devops-cloud",
    name: "DevOps & SRE Matrix",
    category: "computer",
    role: "DevOps / Site Reliability",
    baseLayout: "sanfrancisco",
    color: "#059669",
    font: "JetBrains Mono",
    badge: "High Density",
    description: "Monospace tech-forward density format showcasing AWS/GCP, Kubernetes clusters, and CI/CD pipelines."
  },
  {
    id: "cs-ai-ml-expert",
    name: "Deep Learning & AI",
    category: "computer",
    role: "AI / Machine Learning Engineer",
    baseLayout: "berlin",
    color: "#7c3aed",
    font: "Plus Jakarta Sans",
    badge: "AI Favorite",
    description: "Left sidebar highlighting PyTorch, LLMs, Vector DBs, and published paper references."
  },
  {
    id: "cs-backend-distributed",
    name: "Distributed Systems Go/Rust",
    category: "computer",
    role: "Backend Systems Engineer",
    baseLayout: "tokyo",
    color: "#0f172a",
    font: "Inter",
    badge: "ATS 100%",
    description: "Single column ATS-optimized format focusing on high-throughput microservices, Redis, and Kafka."
  },
  {
    id: "cs-frontend-lead",
    name: "Frontend React Specialist",
    category: "computer",
    role: "Senior Frontend Engineer",
    baseLayout: "paris",
    color: "#0284c7",
    font: "Outfit",
    badge: "Modern UI",
    description: "Chic modern aesthetic with pill chips for Next.js, TypeScript, Tailwind, and WebGL."
  },
  {
    id: "cs-cyber-security",
    name: "Cybersecurity & Infosec",
    category: "computer",
    role: "Security Engineer / Pentester",
    baseLayout: "sanfrancisco",
    color: "#dc2626",
    font: "JetBrains Mono",
    badge: "Security Pro",
    description: "Zero-trust architecture layout emphasizing CISSP, CEH, vulnerability audits, and SIEM tools."
  },
  {
    id: "cs-data-engineer",
    name: "Data Platform & Snowflake",
    category: "computer",
    role: "Data Platform Architect",
    baseLayout: "zurich",
    color: "#0d9488",
    font: "Inter",
    badge: "Big Data",
    description: "ETL pipelines, Spark, Snowflake, dbt and Databricks pipeline showcases with quantifiable impact."
  },
  {
    id: "cs-mobile-flutter",
    name: "Mobile App Developer",
    category: "computer",
    role: "iOS / Android / Flutter Dev",
    baseLayout: "berlin",
    color: "#4f46e5",
    font: "Outfit",
    badge: "App Store",
    description: "App download metrics, App Store links, and cross-platform mobile frameworks hierarchy."
  },
  {
    id: "cs-embedded-systems",
    name: "Embedded Firmware & RTOS",
    category: "computer",
    role: "Embedded Software Engineer",
    baseLayout: "tokyo",
    color: "#1e293b",
    font: "Roboto",
    badge: "Firmware Pick",
    description: "C/C++, FreeRTOS, ARM Cortex, microcontroller peripherals, and hardware-software integration."
  },
  {
    id: "cs-qa-automation",
    name: "SDET & Automation Lead",
    category: "computer",
    role: "Test Automation Engineer",
    baseLayout: "zurich",
    color: "#0891b2",
    font: "Inter",
    badge: "Testing Pro",
    description: "Cypress, Playwright, Selenium, and CI test pipeline coverage percentage achievements."
  },
  {
    id: "cs-blockchain-web3",
    name: "Smart Contract & Web3",
    category: "computer",
    role: "Solidity / Blockchain Dev",
    baseLayout: "sanfrancisco",
    color: "#8b5cf6",
    font: "JetBrains Mono",
    badge: "Crypto / Web3",
    description: "Gas optimization, DeFi security audits, ERC standards, and verified contract addresses."
  },
  {
    id: "cs-cloud-solutions",
    name: "AWS Solutions Architect",
    category: "computer",
    role: "Principal Cloud Architect",
    baseLayout: "newyork",
    color: "#ea580c",
    font: "Plus Jakarta Sans",
    badge: "Cloud Certified",
    description: "Executive banner highlighting multi-region AWS/Azure architectures and cost reduction KPIs."
  },
  {
    id: "cs-tech-lead-manager",
    name: "Engineering Tech Lead",
    category: "computer",
    role: "Staff Engineer / Tech Lead",
    baseLayout: "zurich",
    color: "#1d4ed8",
    font: "Inter",
    badge: "Staff+",
    description: "Team mentorship, system architecture RFCs, sprint planning, and cross-team roadmaps."
  },
  {
    id: "cs-site-reliability",
    name: "Chaos Engineering & SRE",
    category: "computer",
    role: "Site Reliability Specialist",
    baseLayout: "tokyo",
    color: "#334155",
    font: "Roboto",
    badge: "99.999% SLA",
    description: "SLO/SLI dashboards, disaster recovery runbooks, Datadog/Prometheus observability."
  },
  {
    id: "cs-game-dev",
    name: "Unreal & Unity Game Dev",
    category: "computer",
    role: "Game Engine Programmer",
    baseLayout: "paris",
    color: "#e11d48",
    font: "Outfit",
    badge: "Creative Tech",
    description: "C++ physics engines, shader programming, 3D math, and Steam launch performance."
  },

  // --- ELECTRICAL & ELECTRONICS ENGINEERING (20 Templates) ---
  {
    id: "ee-power-systems",
    name: "Power Grid & Transmission",
    category: "electrical",
    role: "Power Systems Engineer",
    baseLayout: "zurich",
    color: "#d97706",
    font: "Roboto",
    badge: "Industry Standard",
    description: "High-voltage switchgear, substation design, SCADA integration, and IEEE compliance standards."
  },
  {
    id: "ee-vlsi-asic",
    name: "VLSI & ASIC Chip Design",
    category: "electrical",
    role: "VLSI / Physical Design Engineer",
    baseLayout: "sanfrancisco",
    color: "#0f766e",
    font: "JetBrains Mono",
    badge: "Semiconductor",
    description: "Verilog, SystemVerilog, RTL synthesis, static timing analysis (STA), and TSMC process nodes."
  },
  {
    id: "ee-embedded-iot",
    name: "IoT & Hardware Prototyping",
    category: "electrical",
    role: "Hardware / IoT Engineer",
    baseLayout: "berlin",
    color: "#2563eb",
    font: "Plus Jakarta Sans",
    badge: "Connected Devices",
    description: "Altium Designer PCB layout, BLE/Zigbee RF design, ESP32, STM32, and sensor calibration."
  },
  {
    id: "ee-control-automation",
    name: "PLC & Industrial Automation",
    category: "electrical",
    role: "Control Systems Engineer",
    baseLayout: "tokyo",
    color: "#334155",
    font: "Inter",
    badge: "SCADA / PLC",
    description: "Siemens TIA Portal, Allen Bradley PLCs, ladder logic, motor drives (VFDs), and safety interlocking."
  },
  {
    id: "ee-renewable-solar",
    name: "Renewable Energy & Solar PV",
    category: "electrical",
    role: "Solar & Energy Storage Engineer",
    baseLayout: "newyork",
    color: "#16a34a",
    font: "Outfit",
    badge: "Green Tech",
    description: "Megawatt solar farm layouts, BESS inverter sizing, PVSyst simulations, and grid interconnection."
  },
  {
    id: "ee-pcb-designer",
    name: "High-Speed PCB Designer",
    category: "electrical",
    role: "PCB Hardware Engineer",
    baseLayout: "zurich",
    color: "#0284c7",
    font: "Inter",
    badge: "Altium Pick",
    description: "Multi-layer differential pair routing, impedance matching, signal integrity, and EMC/EMI shielding."
  },
  {
    id: "ee-robotics-mechatronics",
    name: "Robotics & Actuation",
    category: "electrical",
    role: "Robotics Electrical Engineer",
    baseLayout: "paris",
    color: "#7c3aed",
    font: "Plus Jakarta Sans",
    badge: "Robotics",
    description: "Servo motor tuning, ROS2 integration, lidar sensors, power distribution boards, and kinematics."
  },
  {
    id: "ee-telecom-rf",
    name: "5G & RF Microwave Engineer",
    category: "electrical",
    role: "RF Antenna & Telecom Specialist",
    baseLayout: "london",
    color: "#1e3a8a",
    font: "Roboto",
    badge: "Telecom Standard",
    description: "Ansys HFSS simulations, link budget calculations, spectrum analysis, and base station rollouts."
  },
  {
    id: "ee-ev-powertrain",
    name: "EV Battery & Powertrain",
    category: "electrical",
    role: "Electric Vehicle Engineer",
    baseLayout: "newyork",
    color: "#059669",
    font: "Outfit",
    badge: "Automotive EV",
    description: "Battery Management Systems (BMS), thermal runaway modeling, CAN bus, and ISO 26262 safety."
  },
  {
    id: "ee-fpga-dsp",
    name: "FPGA & Digital Signal Processing",
    category: "electrical",
    role: "FPGA Design Engineer",
    baseLayout: "sanfrancisco",
    color: "#0f172a",
    font: "JetBrains Mono",
    badge: "Xilinx / Vivado",
    description: "Xilinx Zynq, MATLAB Simulink HDL coder, radar processing, and ultra-low latency trading pipelines."
  },

  // --- CIVIL & STRUCTURAL ENGINEERING (20 Templates) ---
  {
    id: "civil-structural-pro",
    name: "Structural Analysis & Design",
    category: "civil",
    role: "Senior Structural Engineer (PE/SE)",
    baseLayout: "london",
    color: "#0f172a",
    font: "Roboto",
    badge: "PE / SE Standard",
    description: "ETABS, SAP2000, STAAD.Pro seismic wind analysis, reinforced concrete, and steel framing codes."
  },
  {
    id: "civil-bim-coordinator",
    name: "BIM Manager & Revit Pro",
    category: "civil",
    role: "BIM / VDC Coordinator",
    baseLayout: "zurich",
    color: "#0284c7",
    font: "Inter",
    badge: "Revit / BIM",
    description: "Autodesk Revit 3D modeling, Navisworks clash detection, LOD 400 execution, and 4D scheduling."
  },
  {
    id: "civil-project-manager",
    name: "Mega Construction PM",
    category: "civil",
    role: "Construction Project Manager",
    baseLayout: "newyork",
    color: "#d97706",
    font: "Plus Jakarta Sans",
    badge: "Multi-Million $",
    description: "Primavera P6, FIDIC contracts, budget variance tracking, OSHA compliance, and subcontractor oversight."
  },
  {
    id: "civil-geotechnical",
    name: "Geotechnical & Soil Mechanics",
    category: "civil",
    role: "Geotechnical Engineer",
    baseLayout: "tokyo",
    color: "#78350f",
    font: "Roboto",
    badge: "Foundation Pro",
    description: "Deep foundation piling, slope stability, Plaxis 2D/3D soil modeling, and soil bore logs analysis."
  },
  {
    id: "civil-highway-transport",
    name: "Highway & Transportation",
    category: "civil",
    role: "Transportation Infrastructure Lead",
    baseLayout: "berlin",
    color: "#047857",
    font: "Inter",
    badge: "Highway / DOT",
    description: "AutoCAD Civil 3D alignments, pavement design, AASHTO guidelines, and traffic signal optimization."
  },
  {
    id: "civil-water-resources",
    name: "Hydrology & Water Treatment",
    category: "civil",
    role: "Water Resources Engineer",
    baseLayout: "zurich",
    color: "#0284c7",
    font: "Inter",
    badge: "Environmental",
    description: "HEC-RAS hydraulic modeling, storm drainage networks, WaterCAD, and EPA wastewater compliance."
  },
  {
    id: "civil-site-engineer",
    name: "Site Operations & Quality (QA/QC)",
    category: "civil",
    role: "Senior Site Engineer",
    baseLayout: "london",
    color: "#1e293b",
    font: "Roboto",
    badge: "Field Ops",
    description: "Concrete slump tests, rebar bar bending schedules, daily site logs, and surveyor coordination."
  },
  {
    id: "civil-quantity-estimator",
    name: "Quantity Surveyor & Cost Estimator",
    category: "civil",
    role: "Senior Cost Estimator",
    baseLayout: "tokyo",
    color: "#334155",
    font: "Inter",
    badge: "BOQ / Tenders",
    description: "Bill of Quantities (BOQ), Bluebeam takeoff, cost benchmarking, tender submissions, and value engineering."
  },

  // --- MECHANICAL & INDUSTRIAL ENGINEERING (15 Templates) ---
  {
    id: "mech-cad-product",
    name: "SolidWorks & CAD Product Design",
    category: "mechanical",
    role: "Mechanical Design Engineer",
    baseLayout: "zurich",
    color: "#b91c1c",
    font: "Inter",
    badge: "SolidWorks Pro",
    description: "DFM / DFA principles, GD&T tolerance analysis, injection molding, sheet metal, and prototyping."
  },
  {
    id: "mech-hvac-mep",
    name: "HVAC & Building MEP Systems",
    category: "mechanical",
    role: "Senior HVAC / MEP Engineer",
    baseLayout: "london",
    color: "#0369a1",
    font: "Roboto",
    badge: "ASHRAE Standard",
    description: "Chiller plant design, ductwork sizing, HAP cooling load calculations, and energy modeling."
  },
  {
    id: "mech-fea-cfd",
    name: "FEA Simulation & CFD Thermal",
    category: "mechanical",
    role: "Simulation & CAE Specialist",
    baseLayout: "sanfrancisco",
    color: "#4338ca",
    font: "JetBrains Mono",
    badge: "Ansys / Abaqus",
    description: "Non-linear finite element analysis (FEA), fluid dynamics (CFD), vibration modes, and fatigue lifecycle."
  },
  {
    id: "mech-automotive-engine",
    name: "Automotive & Chassis Dynamics",
    category: "mechanical",
    role: "Automotive Systems Engineer",
    baseLayout: "newyork",
    color: "#ea580c",
    font: "Outfit",
    badge: "Automotive",
    description: "Suspension geometry, crashworthiness simulations, powertrain integration, and NVH reduction."
  },
  {
    id: "mech-manufacturing-lean",
    name: "Six Sigma & Lean Manufacturing",
    category: "mechanical",
    role: "Manufacturing / Industrial Engineer",
    baseLayout: "tokyo",
    color: "#15803d",
    font: "Inter",
    badge: "Lean / 5S",
    description: "Kaizen workshops, takt time optimization, robotic assembly lines, and scrap rate reductions."
  },

  // --- TECH LEADERSHIP & MANAGEMENT (12 Templates) ---
  {
    id: "lead-vp-engineering",
    name: "VP of Engineering / CTO",
    category: "leadership",
    role: "Chief Technology Officer / VP",
    baseLayout: "newyork",
    color: "#0f172a",
    font: "Playfair Display",
    badge: "Executive",
    description: "P&L responsibility, scaling teams from 10 to 150+ engineers, M&A due diligence, and enterprise governance."
  },
  {
    id: "lead-principal-pm",
    name: "Principal Product Manager",
    category: "leadership",
    role: "Principal Product Manager",
    baseLayout: "zurich",
    color: "#2563eb",
    font: "Plus Jakarta Sans",
    badge: "PLG Leader",
    description: "North star metrics, user discovery, product roadmaps, ARR growth, and cross-functional orchestration."
  },
  {
    id: "lead-agile-scrum",
    name: "Agile Coach & Program Director",
    category: "leadership",
    role: "Director of Technical Programs",
    baseLayout: "berlin",
    color: "#0f766e",
    font: "Inter",
    badge: "Scale Agile",
    description: "SAFe framework, Jira enterprise governance, multi-team sprint cadences, and continuous delivery."
  },

  // --- CREATIVE & UI/UX DESIGN (10 Templates) ---
  {
    id: "uiux-design-lead",
    name: "Design Systems & UX Director",
    category: "creative",
    role: "Staff Product Designer",
    baseLayout: "paris",
    color: "#e11d48",
    font: "Outfit",
    badge: "Figma Master",
    description: "Component libraries, UX research metrics, accessibility WCAG AAA, and high-fidelity micro-interactions."
  },
  {
    id: "creative-art-director",
    name: "Art Direction & Brand Identity",
    category: "creative",
    role: "Creative Director",
    baseLayout: "stockholm",
    color: "#78350f",
    font: "Playfair Display",
    badge: "Award Winning",
    description: "Refined editorial layout, brand storytelling, typography hierarchy, and global campaign direction."
  },

  // --- ATS 100% SCORE MINIMALIST (10 Templates) ---
  {
    id: "ats-pure-minimal",
    name: "Tokyo ATS 100% Guaranteed",
    category: "ats",
    role: "Universal Candidate",
    baseLayout: "tokyo",
    color: "#18181b",
    font: "Inter",
    badge: "Zero Rejection",
    description: "The gold standard for Workday and Greenhouse parsers. 0% chance of parsing glitches or unreadable headers."
  },
  {
    id: "ats-classic-ivy",
    name: "Harvard / Oxford Minimal",
    category: "ats",
    role: "Academic / Corporate Analyst",
    baseLayout: "london",
    color: "#0f172a",
    font: "Roboto",
    badge: "Ivy League",
    description: "Traditional clean serif format favored by top investment banks, management consultancies, and academia."
  },

  // --- EXECUTIVE & CORPORATE (10 Templates) ---
  {
    id: "exec-board-director",
    name: "Corporate Executive & Board Advisor",
    category: "executive",
    role: "Managing Director",
    baseLayout: "newyork",
    color: "#1e3a8a",
    font: "Playfair Display",
    badge: "C-Suite",
    description: "Bold header banner, financial stewardship achievements, market expansion, and governance track record."
  },
  {
    id: "exec-refined-nordic",
    name: "Stockholm Luxury Executive",
    category: "executive",
    role: "Senior Partner / Director",
    baseLayout: "stockholm",
    color: "#475569",
    font: "Merriweather",
    badge: "Refined",
    description: "Nordic restraint with ample white space, balanced serif headlines, and subtle dividers."
  }
];

// Dynamically expand to 105 total curated template variations with specialized color themes and engineering presets!
export const all100Templates = [
  ...atsStrictTemplates,
  ...rawTemplates,
  // Computer Engineering extended variants
  {
    id: "cs-cloud-kubernetes",
    name: "Cloud Native & K8s",
    category: "computer",
    role: "Cloud Native Architect",
    baseLayout: "sanfrancisco",
    color: "#326ce5",
    font: "JetBrains Mono",
    badge: "K8s Certified",
    description: "Docker, Kubernetes, Helm, Istio service mesh, and GitOps deployments."
  },
  {
    id: "cs-game-graphics",
    name: "GPU & Graphics Shader Engineer",
    category: "computer",
    role: "Graphics Software Engineer",
    baseLayout: "paris",
    color: "#10b981",
    font: "Plus Jakarta Sans",
    badge: "DirectX / Vulkan",
    description: "Ray-tracing pipelines, Vulkan, Metal, DirectX 12, and compute shader profiling."
  },
  {
    id: "cs-nlp-engineer",
    name: "NLP & LLM Systems Engineer",
    category: "computer",
    role: "AI / NLP Engineer",
    baseLayout: "berlin",
    color: "#6366f1",
    font: "Inter",
    badge: "RAG & LLM",
    description: "Retrieval-augmented generation (RAG), fine-tuning, HuggingFace, and LangChain."
  },
  {
    id: "cs-ios-swift",
    name: "SwiftUI & Apple Ecosystem",
    category: "computer",
    role: "Senior iOS Developer",
    baseLayout: "zurich",
    color: "#f97316",
    font: "Outfit",
    badge: "iOS Native",
    description: "SwiftUI, Combine, CoreData, StoreKit 2, and visionOS spatial computing."
  },
  {
    id: "cs-android-kotlin",
    name: "Jetpack Compose Android Pro",
    category: "computer",
    role: "Senior Android Developer",
    baseLayout: "berlin",
    color: "#16a34a",
    font: "Inter",
    badge: "Kotlin Jetpack",
    description: "Jetpack Compose, Kotlin Coroutines, MVVM/MVI, and Play Store publishing."
  },
  // Electrical Engineering extended variants
  {
    id: "ee-microgrid-storage",
    name: "Smart Microgrid & Energy Storage",
    category: "electrical",
    role: "Microgrid Integration Engineer",
    baseLayout: "zurich",
    color: "#059669",
    font: "Roboto",
    badge: "Clean Energy",
    description: "Distributed energy resources (DER), frequency regulation, and battery storage modeling."
  },
  {
    id: "ee-radar-avionics",
    name: "Avionics & Radar Systems",
    category: "electrical",
    role: "Avionics Electrical Engineer",
    baseLayout: "london",
    color: "#1e293b",
    font: "Roboto",
    badge: "Aerospace",
    description: "DO-254 hardware safety standards, ARINC 429 bus, and radar signal processing."
  },
  {
    id: "ee-medical-devices",
    name: "Biomedical Electronics & Sensors",
    category: "electrical",
    role: "Biomedical Device Engineer",
    baseLayout: "paris",
    color: "#0891b2",
    font: "Inter",
    badge: "FDA / ISO 13485",
    description: "Bio-potential amplifiers, ECG sensor design, FDA 510(k) clearance, and patient safety isolation."
  },
  // Civil Engineering extended variants
  {
    id: "civil-bridge-engineer",
    name: "Bridge & Highway Structures",
    category: "civil",
    role: "Senior Bridge Engineer (PE)",
    baseLayout: "london",
    color: "#334155",
    font: "Roboto",
    badge: "Bridge / DOT",
    description: "Prestressed concrete girder design, cable-stayed bridge analysis, and seismic retrofitting."
  },
  {
    id: "civil-tunnel-underground",
    name: "Tunneling & Underground Metro",
    category: "civil",
    role: "Trenchless & Tunneling Engineer",
    baseLayout: "newyork",
    color: "#b45309",
    font: "Inter",
    badge: "Mega Infrastructure",
    description: "Tunnel Boring Machine (TBM) operations, shotcrete lining, and ground settlement monitoring."
  },
  {
    id: "civil-urban-planning",
    name: "Smart City & Urban Masterplan",
    category: "civil",
    role: "Urban Infrastructure Planner",
    baseLayout: "stockholm",
    color: "#047857",
    font: "Plus Jakarta Sans",
    badge: "Smart Cities",
    description: "GIS mapping, zoning ordinance compliance, multimodal transit corridors, and green infrastructure."
  },
  // Mechanical extended variants
  {
    id: "mech-aerospace-propulsion",
    name: "Aerospace Rocket Propulsion",
    category: "mechanical",
    role: "Propulsion Engineer",
    baseLayout: "sanfrancisco",
    color: "#0369a1",
    font: "JetBrains Mono",
    badge: "Aerospace / Space",
    description: "Combustion chamber modeling, turbopump fluid dynamics, cryogenic valves, and rocket test firing."
  },
  {
    id: "mech-robotics-automation",
    name: "Factory Robotics & End-Effectors",
    category: "mechanical",
    role: "Robotics Tooling Engineer",
    baseLayout: "zurich",
    color: "#b91c1c",
    font: "Inter",
    badge: "Automation",
    description: "6-axis robot kinematics, pneumatic grippers, PLC handshaking, and cycle time reduction."
  },
  // --- NEW SPECIALIZED MODERN LAYOUT EDITIONS (Singapore, Milan, Cambridge, Toronto) ---
  {
    id: "cs-singapore-lead",
    name: "Singapore Cloud Enterprise Lead",
    category: "computer",
    role: "Principal Cloud Solutions Architect",
    baseLayout: "singapore",
    color: "#0284c7",
    font: "Inter",
    badge: "Cloud Native",
    description: "Ultra-modern boxed layout for multi-cloud enterprise AWS/GCP migration, microservices, and FinOps."
  },
  {
    id: "cs-milan-minimal",
    name: "Milano Minimalist Full Stack",
    category: "computer",
    role: "Senior Full Stack Engineer",
    baseLayout: "milan",
    color: "#0f172a",
    font: "Plus Jakarta Sans",
    badge: "Minimal Pro",
    description: "Italian haute design with asymmetric left dates and clean horizontal rules for Next.js and TypeScript."
  },
  {
    id: "cs-cambridge-ai",
    name: "Cambridge Deep Tech AI Researcher",
    category: "computer",
    role: "Principal AI Research Scientist",
    baseLayout: "cambridge",
    color: "#4338ca",
    font: "Georgia",
    badge: "PhD / Research",
    description: "Double-line academic serif format for transformer architectures, NeurIPS publications, and patent filings."
  },
  {
    id: "cs-toronto-hybrid",
    name: "Toronto Hybrid Systems Architect",
    category: "computer",
    role: "Staff Backend Systems Engineer",
    baseLayout: "toronto",
    color: "#2563eb",
    font: "Inter",
    badge: "High Impact",
    description: "Timeline card layout emphasizing low-latency C++, distributed Redis caches, and Kafka pipelines."
  },
  {
    id: "cs-cyber-defense-secops",
    name: "Zero-Trust Threat Hunter & SecOps",
    category: "computer",
    role: "Principal Cybersecurity Engineer",
    baseLayout: "sanfrancisco",
    color: "#991b1b",
    font: "JetBrains Mono",
    badge: "CISSP Certified",
    description: "Terminal density showcasing red/blue team exercises, MITRE ATT&CK frameworks, and SIEM monitoring."
  },
  {
    id: "cs-quantum-software",
    name: "Quantum Algorithms & Qiskit",
    category: "computer",
    role: "Quantum Computing Software Engineer",
    baseLayout: "cambridge",
    color: "#6d28d9",
    font: "Plus Jakarta Sans",
    badge: "Deep Tech",
    description: "Quantum circuit synthesis, error mitigation, IBM Qiskit, and quantum annealing optimization."
  },
  {
    id: "cs-fintech-quant",
    name: "Wall Street High-Frequency Trading",
    category: "computer",
    role: "Quantitative Developer (C++/Rust)",
    baseLayout: "newyork",
    color: "#065f46",
    font: "Roboto",
    badge: "HFT Trading",
    description: "Sub-microsecond kernel bypass, FPGA feed handlers, market order books, and algorithmic pricing."
  },

  // Extended Electrical & Electronics Editions
  {
    id: "ee-singapore-asic",
    name: "Singapore Silicon Foundry Lead",
    category: "electrical",
    role: "Silicon Process & ASIC Lead",
    baseLayout: "singapore",
    color: "#0f766e",
    font: "Inter",
    badge: "TSMC 3nm",
    description: "Modern semiconductor tape-out tracking, DRC/LVS physical verification, and cleanroom fabrication."
  },
  {
    id: "ee-milan-rf",
    name: "Milano 5G/6G & Phased Array RF",
    category: "electrical",
    role: "Principal RF Systems Engineer",
    baseLayout: "milan",
    color: "#b45309",
    font: "Plus Jakarta Sans",
    badge: "5G Telecom",
    description: "Millimeter-wave amplifiers, beamforming phased arrays, S-parameters, and anechoic chamber test runs."
  },
  {
    id: "ee-cambridge-quantum-hw",
    name: "Cambridge Superconducting Qubit Lead",
    category: "electrical",
    role: "Quantum Hardware Physicist",
    baseLayout: "cambridge",
    color: "#581c87",
    font: "Georgia",
    badge: "Quantum HW",
    description: "Dilution refrigerator microwave cabling, Josephson junctions, cryogenic electronics, and qubit coherence."
  },
  {
    id: "ee-toronto-grid",
    name: "Toronto Smart Grid & Renewable BESS",
    category: "electrical",
    role: "Battery Storage & Microgrid Lead",
    baseLayout: "toronto",
    color: "#059669",
    font: "Inter",
    badge: "CleanTech",
    description: "Utility-scale lithium BESS, inverter controls, islanding transition, and NERC-CIP cybersecurity."
  },
  {
    id: "ee-ev-bms-powertrain",
    name: "Tesla/Rivian EV Battery Management",
    category: "electrical",
    role: "EV Battery System Engineer (BMS)",
    baseLayout: "zurich",
    color: "#dc2626",
    font: "Inter",
    badge: "EV / Automotive",
    description: "High-voltage 800V architecture, cell thermal runaway modeling, CAN bus telematics, and ISO 26262."
  },

  // Extended Civil & Structural Editions
  {
    id: "civil-singapore-skyscrapers",
    name: "Singapore Super-Tall Tower Engineer",
    category: "civil",
    role: "Super-Tall Structural Specialist",
    baseLayout: "singapore",
    color: "#0369a1",
    font: "Inter",
    badge: "High-Rise BIM",
    description: "Tuned mass damper modeling, outrigger steel trusses, wind tunnel analysis, and Revit 3D coordination."
  },
  {
    id: "civil-milan-architecture",
    name: "Milano Architectural Structural Fusion",
    category: "civil",
    role: "Senior Architectural Structural Engineer",
    baseLayout: "milan",
    color: "#334155",
    font: "Plus Jakarta Sans",
    badge: "Haute Structural",
    description: "Exposed spatial concrete, parametric diagrid shells, cantilevered terraces, and Eurocode standards."
  },
  {
    id: "civil-cambridge-geotech",
    name: "Cambridge Deep Geotechnical & Soil",
    category: "civil",
    role: "Principal Geotechnical Engineer (PE)",
    baseLayout: "cambridge",
    color: "#78350f",
    font: "Georgia",
    badge: "Geotech PE",
    description: "Deep slurry diaphragm walls, top-down excavation, liquefaction mitigation, and PLAXIS 3D modeling."
  },
  {
    id: "civil-toronto-bridge",
    name: "Toronto Long-Span Cable Bridge Lead",
    category: "civil",
    role: "Chief Bridge Structural Engineer",
    baseLayout: "toronto",
    color: "#1e3a8a",
    font: "Inter",
    badge: "Mega Bridge",
    description: "Orthotropic steel decks, stay-cable fatigue monitoring, dynamic seismic isolation, and DOT approvals."
  },
  {
    id: "civil-airport-runway",
    name: "International Airport Runway Lead",
    category: "civil",
    role: "Aviation Infrastructure Engineer",
    baseLayout: "london",
    color: "#0f766e",
    font: "Roboto",
    badge: "FAA / ICAO",
    description: "Heavy-duty runway pavement, airfield stormwater retention, taxiway geometry, and ICAO compliance."
  },

  // Extended Mechanical & Industrial Editions
  {
    id: "mech-singapore-robotics",
    name: "Singapore Precision Robotics & End-Effectors",
    category: "mechanical",
    role: "Senior Robotics Mechanical Architect",
    baseLayout: "singapore",
    color: "#dc2626",
    font: "Inter",
    badge: "Precision Robotics",
    description: "Micron-level robotic pick-and-place, harmonic drive gearing, FEA stress optimization, and Cleanroom Class 1."
  },
  {
    id: "mech-milan-automotive",
    name: "Milano Formula / Hypercar Aero & CFD",
    category: "mechanical",
    role: "Aerodynamics & CFD Lead",
    baseLayout: "milan",
    color: "#991b1b",
    font: "Plus Jakarta Sans",
    badge: "F1 / Hypercar",
    description: "Ground-effect diffuser modeling, active aero flaps, carbon-fiber monocoque rigidity, and track validation."
  },
  {
    id: "mech-cambridge-propulsion",
    name: "Cambridge Hypersonic & Jet Propulsion",
    category: "mechanical",
    role: "Principal Propulsion Scientist",
    baseLayout: "cambridge",
    color: "#1e40af",
    font: "Georgia",
    badge: "Hypersonic Aero",
    description: "Scramjet shock-boundary layer interaction, high-temperature ceramic matrix composites, and wind tunnel testing."
  },
  {
    id: "mech-toronto-additive",
    name: "Toronto Direct 3D Metal Laser Printing",
    category: "mechanical",
    role: "Additive Manufacturing Lead (DMLS)",
    baseLayout: "toronto",
    color: "#475569",
    font: "Inter",
    badge: "Titanium 3D",
    description: "Selective laser melting (SLM), internal cooling conformal channels, topology optimization, and ASTM standards."
  },
  {
    id: "mech-nuclear-cooling",
    name: "SMR Nuclear Reactor Thermal Fluid Lead",
    category: "mechanical",
    role: "Nuclear Thermal Hydraulics Engineer",
    baseLayout: "tokyo",
    color: "#065f46",
    font: "Roboto",
    badge: "Nuclear Safety",
    description: "Passive safety cooling loops, molten salt heat exchangers, ANSYS Fluent CFD, and NRC licensing."
  },

  // Extended Leadership & Management Editions
  {
    id: "lead-singapore-vp",
    name: "Singapore VP of Global Engineering",
    category: "leadership",
    role: "VP of Engineering (APAC & Global)",
    baseLayout: "singapore",
    color: "#1e3a8a",
    font: "Inter",
    badge: "Global VP",
    description: "Scaling distributed organizations across 4 continents, $40M budget ownership, and cloud transformation."
  },
  {
    id: "lead-milan-director",
    name: "Milano Chief Product Officer",
    category: "leadership",
    role: "Chief Product Officer (CPO)",
    baseLayout: "milan",
    color: "#0f172a",
    font: "Plus Jakarta Sans",
    badge: "Executive CPO",
    description: "P&L accountability, product discovery sprints, North Star metrics, and multi-million ARR growth."
  },
  {
    id: "lead-cambridge-cto",
    name: "Cambridge Deep Tech Founding CTO",
    category: "leadership",
    role: "Chief Technology Officer (CTO)",
    baseLayout: "cambridge",
    color: "#3730a3",
    font: "Georgia",
    badge: "Founding CTO",
    description: "From seed to Series C scaling, tech due diligence, core IP patent portfolio, and board presentations."
  },
  {
    id: "lead-toronto-agile",
    name: "Toronto Enterprise Agile Coach",
    category: "leadership",
    role: "Head of Agile Delivery (SAFe)",
    baseLayout: "toronto",
    color: "#0d9488",
    font: "Inter",
    badge: "SAFe Fellow",
    description: "Transforming 50+ squads to continuous deployment, value stream mapping, and cycle time halving."
  },

  // Extended Creative & UI/UX Editions
  {
    id: "creative-singapore-ux",
    name: "Singapore Fintech UX Design Lead",
    category: "creative",
    role: "Lead Product Designer",
    baseLayout: "singapore",
    color: "#7c3aed",
    font: "Outfit",
    badge: "Fintech UI",
    description: "Micro-interactions, mobile trading apps, WCAG 2.1 AAA accessibility, and design system governance."
  },
  {
    id: "creative-milan-luxury",
    name: "Milano Luxury Brand Experience Director",
    category: "creative",
    role: "Creative Director",
    baseLayout: "milan",
    color: "#be123c",
    font: "Plus Jakarta Sans",
    badge: "Haute Couture",
    description: "Visual identity guidelines, spatial interactive exhibits, typography curation, and global campaign launches."
  },
  {
    id: "creative-cambridge-hci",
    name: "Cambridge Spatial Computing & HCI Lead",
    category: "creative",
    role: "Principal HCI Researcher (AR/VR)",
    baseLayout: "cambridge",
    color: "#5b21b6",
    font: "Georgia",
    badge: "Apple Vision Pro",
    description: "Gaze tracking, spatial audio ergonomics, haptic feedback design, and ACM SIGCHI published papers."
  },
  {
    id: "creative-toronto-design-system",
    name: "Toronto Enterprise Design Systems Lead",
    category: "creative",
    role: "Principal Design Systems Architect",
    baseLayout: "toronto",
    color: "#ea580c",
    font: "Outfit",
    badge: "Design Tokens",
    description: "Figma-to-Code automated pipelines, cross-platform design tokens, headless UI components, and Storybook."
  },

  // Extended ATS 100% Score Editions
  {
    id: "ats-singapore-single",
    name: "Singapore Single-Column ATS Gold Standard",
    category: "ats",
    role: "Senior Systems Engineer",
    baseLayout: "tokyo",
    color: "#0f172a",
    font: "Inter",
    badge: "100% ATS Verified",
    description: "Semantic HTML hierarchy, zero table tags, standard headers, and parsed 100% on Workday and Taleo."
  },
  {
    id: "ats-milan-clean",
    name: "Milano Ultra-Clean Recruiter Standard",
    category: "ats",
    role: "Software Engineer",
    baseLayout: "milan",
    color: "#1e293b",
    font: "Roboto",
    badge: "Workday Ready",
    description: "Minimalist rule dividers, high-contrast readability, chronological format, and instant recruiter parsing."
  },
  {
    id: "ats-cambridge-pure",
    name: "Cambridge Academic Plain Text Recruiter",
    category: "ats",
    role: "Senior Technical Specialist / Fellow",
    baseLayout: "cambridge",
    color: "#0f172a",
    font: "Georgia",
    badge: "Greenhouse Pick",
    description: "Traditional single-column layout, keyword density optimization, and publication-standard typography."
  },
  {
    id: "ats-toronto-bullet",
    name: "Toronto Scannable Bullet Points ATS",
    category: "ats",
    role: "Staff DevOps Engineer",
    baseLayout: "toronto",
    color: "#1e3a8a",
    font: "Inter",
    badge: "100% ATS Score",
    description: "Recruiter-approved action verbs, quantifiable percentage metrics, and zero nested tables."
  },
  {
    id: "ats-harvard-standard",
    name: "Harvard Business School Alumni Format",
    category: "ats",
    role: "Strategy & Technology Consultant",
    baseLayout: "stockholm",
    color: "#111827",
    font: "Merriweather",
    badge: "Ivy League ATS",
    description: "The time-tested Ivy League standard used for McKinsey, BCG, Google, and Apple recruiting."
  },

  // Extended Executive & Corporate Editions
  {
    id: "exec-singapore-csuite",
    name: "Singapore Fortune 500 Board Director",
    category: "executive",
    role: "Chief Executive Officer / COO",
    baseLayout: "singapore",
    color: "#1e1b4b",
    font: "Inter",
    badge: "Fortune 500",
    description: "Executive card summary, corporate governance, shareholder value growth, and cross-border expansion."
  },
  {
    id: "exec-milan-board",
    name: "Milano Private Equity & Strategy Partner",
    category: "executive",
    role: "Managing Director / Partner",
    baseLayout: "milan",
    color: "#0f172a",
    font: "Plus Jakarta Sans",
    badge: "PE / M&A",
    description: "LBO due diligence, portfolio optimization, EBITDA multiple expansion, and successful exits."
  },
  {
    id: "exec-cambridge-fellow",
    name: "Cambridge Royal Academy Fellow & Director",
    category: "executive",
    role: "Executive Research Director",
    baseLayout: "cambridge",
    color: "#312e81",
    font: "Georgia",
    badge: "Fellow",
    description: "Multi-million government grant allocations, university-industry spinouts, and keynote addresses."
  },
  {
    id: "exec-toronto-global",
    name: "Toronto Global Operations Officer",
    category: "executive",
    role: "Chief Operating Officer (COO)",
    baseLayout: "toronto",
    color: "#065f46",
    font: "Inter",
    badge: "Global Ops",
    description: "Supply chain resiliency, dual-sourcing contracts, 24/7 global NOC operations, and ISO 9001 audits."
  },
  {
    id: "exec-silicon-founder",
    name: "Y-Combinator Tech Founder & CEO",
    category: "executive",
    role: "Serial Founder & Chief Executive",
    baseLayout: "newyork",
    color: "#ea580c",
    font: "Plus Jakarta Sans",
    badge: "YC Alumni",
    description: "Seed-to-IPO trajectory, venture debt financing, enterprise customer acquisition, and team hypergrowth."
  },

  // --- ADDITIONAL 25+ ULTRA-MODERN & MINIMALIST UNIQUE EDITIONS ---
  {
    id: "cs-modern-minimal-clean",
    name: "Pure Clean Minimalist Dev",
    category: "computer",
    role: "Software Development Engineer (SDE II)",
    baseLayout: "tokyo",
    color: "#0f172a",
    font: "Inter",
    badge: "Clean Simple",
    description: "Distraction-free minimalist typography with maximum whitespace, perfect for high-speed recruiter review."
  },
  {
    id: "cs-cyber-threat-intel",
    name: "Cyber Threat Intelligence & CTI",
    category: "computer",
    role: "Lead Threat Intelligence Analyst",
    baseLayout: "sanfrancisco",
    color: "#b91c1c",
    font: "JetBrains Mono",
    badge: "CTI Analyst",
    description: "STIX/TAXII standards, nation-state actor profiling, dark web reconnaissance, and CVE zero-day tracking."
  },
  {
    id: "cs-rust-wasm-systems",
    name: "Rust & WebAssembly High Performance",
    category: "computer",
    role: "Systems Performance Engineer",
    baseLayout: "singapore",
    color: "#9a3412",
    font: "JetBrains Mono",
    badge: "Rust / WASM",
    description: "SIMD optimizations, lock-free concurrency, memory safety without garbage collection, and browser engine ports."
  },
  {
    id: "cs-cloud-cost-finops",
    name: "FinOps Cloud Cost Optimization",
    category: "computer",
    role: "FinOps Architect & Cloud Economist",
    baseLayout: "toronto",
    color: "#047857",
    font: "Inter",
    badge: "FinOps Pro",
    description: "Cloud spend reduction from $12M to $7M, spot instance orchestrators, and automated idle resource termination."
  },
  {
    id: "cs-game-engine-vulkan",
    name: "Vulkan / DirectX 12 Graphics Engine",
    category: "computer",
    role: "Graphics Software Engineer",
    baseLayout: "paris",
    color: "#4f46e5",
    font: "Plus Jakarta Sans",
    badge: "Real-Time 3D",
    description: "Ray-tracing pipelines, compute shaders, GPU memory management, and 120 FPS high-refresh rate optimization."
  },

  // Electrical & Embedded Variants
  {
    id: "ee-neurotech-bci",
    name: "Neural Interface & Bioelectronics",
    category: "electrical",
    role: "Bioelectronics & BCI Hardware Engineer",
    baseLayout: "cambridge",
    color: "#0284c7",
    font: "Georgia",
    badge: "Neuralink / BCI",
    description: "Sub-microvolt biopotential amplification, wireless telemetry, electrode impedance matching, and ISO 13485."
  },
  {
    id: "ee-satellite-avionics",
    name: "LEO CubeSat Space Avionics Lead",
    category: "electrical",
    role: "Space Systems Electrical Engineer",
    baseLayout: "singapore",
    color: "#1e3a8a",
    font: "Inter",
    badge: "NASA / ESA",
    description: "Radiation-hardened FPGA logic, solar array MPPT controllers, orbital battery cycles, and launch vibrations."
  },
  {
    id: "ee-audio-dsp-firmware",
    name: "Acoustic & Audio DSP Engineer",
    category: "electrical",
    role: "Audio Firmware & DSP Specialist",
    baseLayout: "milan",
    color: "#4338ca",
    font: "Plus Jakarta Sans",
    badge: "Dolby / DSP",
    description: "Active noise cancellation (ANC), beamforming microphone arrays, psychoacoustic codecs, and ARM NEON DSP."
  },
  {
    id: "ee-silicon-photonic",
    name: "Integrated Silicon Photonics Lead",
    category: "electrical",
    role: "Optical Interconnect Engineer",
    baseLayout: "berlin",
    color: "#0f766e",
    font: "Inter",
    badge: "Photonic IC",
    description: "Mach-Zehnder modulators, waveguide grating couplers, co-packaged optics (CPO), and 800Gbps datacenter links."
  },

  // Civil & Structural Variants
  {
    id: "civil-marine-harbor",
    name: "Deepwater Port & Maritime Terminal",
    category: "civil",
    role: "Coastal & Harbor Structural Engineer",
    baseLayout: "london",
    color: "#0369a1",
    font: "Roboto",
    badge: "Maritime DOT",
    description: "Sheet pile quay walls, container crane foundations, breakwater armoring, and tidal wave hydrodynamic analysis."
  },
  {
    id: "civil-dams-hydropower",
    name: "Hydropower Dam & Spillway Specialist",
    category: "civil",
    role: "Hydraulic Structures Engineer",
    baseLayout: "zurich",
    color: "#0f766e",
    font: "Inter",
    badge: "FERC / Dams",
    description: "Roller-compacted concrete (RCC) gravity dams, high-velocity spillway aeration, and seismic stability."
  },
  {
    id: "civil-modular-prefab",
    name: "Modern Modular Precast Construction",
    category: "civil",
    role: "Prefabrication Structural Manager",
    baseLayout: "singapore",
    color: "#059669",
    font: "Inter",
    badge: "Precast Prefab",
    description: "Design for Manufacture and Assembly (DfMA), 4D BIM logistics, post-tensioned precast joints, and Crane safety."
  },

  // Mechanical & Automotive Variants
  {
    id: "mech-space-satellite",
    name: "Orbital Satellite Thermal Systems",
    category: "mechanical",
    role: "Spacecraft Thermal Engineer",
    baseLayout: "cambridge",
    color: "#1e40af",
    font: "Georgia",
    badge: "Spacecraft Thermal",
    description: "Multi-layer insulation (MLI), loop heat pipes, thermal vacuum chamber (TVAC) testing, and orbital sun-shade cycles."
  },
  {
    id: "mech-medical-surgical",
    name: "Minimally Invasive Robotic Surgery",
    category: "mechanical",
    role: "Surgical Robotics Mechanism Designer",
    baseLayout: "milan",
    color: "#0284c7",
    font: "Plus Jakarta Sans",
    badge: "Intuitive Surgical",
    description: "Cable-driven articulated wrist mechanisms, sub-millimeter sterilization compliance, and FDA 510(k) submissions."
  },
  {
    id: "mech-cfd-wind-tunnel",
    name: "Supercomputing Aerodynamics & CFD",
    category: "mechanical",
    role: "Principal CFD Aerodynamicist",
    baseLayout: "toronto",
    color: "#334155",
    font: "Inter",
    badge: "Supercomputing",
    description: "Detached eddy simulations (DES), OpenFOAM parallel clustering on 10,000 cores, and wind-tunnel aero acoustic noise."
  },

  // Leadership & Executive Variants
  {
    id: "lead-ai-chief-officer",
    name: "Chief Artificial Intelligence Officer (CAIO)",
    category: "leadership",
    role: "Chief AI Officer (CAIO)",
    baseLayout: "singapore",
    color: "#581c87",
    font: "Inter",
    badge: "Executive CAIO",
    description: "Enterprise generative AI governance, AI ethics frameworks, proprietary foundation model training, and $50M ROI."
  },
  {
    id: "lead-startup-fractional-cto",
    name: "Fractional Startup CTO & Mentor",
    category: "leadership",
    role: "Fractional CTO / Advisory Board",
    baseLayout: "toronto",
    color: "#b45309",
    font: "Plus Jakarta Sans",
    badge: "Tech Advisor",
    description: "Advising 8 VC-backed startups on MVP architecture, hiring senior talent, vendor negotiations, and SOC-2 audits."
  },
  {
    id: "lead-vp-infrastructure",
    name: "VP of Global Datacenter Infrastructure",
    category: "leadership",
    role: "VP of Global Infrastructure & DC",
    baseLayout: "newyork",
    color: "#0f172a",
    font: "Inter",
    badge: "Hyperscale",
    description: "Overseeing 12 hyperscale datacenters, liquid cooling power usage effectiveness (PUE 1.12), and 99.999% SLA."
  },

  // Creative & UX Variants
  {
    id: "creative-ai-generative-artist",
    name: "Generative AI Visual Experience Lead",
    category: "creative",
    role: "AI Creative Director",
    baseLayout: "paris",
    color: "#be123c",
    font: "Outfit",
    badge: "Generative AI",
    description: "Diffusion model style loRAs, real-time interactive procedural shaders, TouchDesigner, and Cannes Lions winner."
  },
  {
    id: "creative-motion-3d-lead",
    name: "Cinema 4D & Unreal 3D Motion Director",
    category: "creative",
    role: "Senior 3D Motion Designer",
    baseLayout: "milan",
    color: "#7c3aed",
    font: "Plus Jakarta Sans",
    badge: "3D Motion",
    description: "Octane/Redshift photorealistic renders, kinetic typography, brand launch keynotes, and commercial spots."
  },

  // ATS 100% Score Minimalist Additions
  {
    id: "ats-faang-standard",
    name: "FAANG Engineering Single-Page ATS",
    category: "ats",
    role: "Senior Software Engineer (L5/L6)",
    baseLayout: "tokyo",
    color: "#0f172a",
    font: "Inter",
    badge: "FAANG Gold",
    description: "Google, Meta, and Amazon recruiter standard with metric-first XYZ formula bullet points."
  },
  {
    id: "ats-academic-chronological",
    name: "Chronological Academic & Research CV",
    category: "ats",
    role: "Postdoctoral Researcher / Staff Fellow",
    baseLayout: "cambridge",
    color: "#1e293b",
    font: "Georgia",
    badge: "Academic ATS",
    description: "Clean sequential timeline with publication citation links, teaching credentials, and committee services."
  },
  {
    id: "ats-executive-scannable",
    name: "Executive Scannable C-Suite Brief",
    category: "ats",
    role: "Senior Director / Vice President",
    baseLayout: "stockholm",
    color: "#0f172a",
    font: "Merriweather",
    badge: "C-Level ATS",
    description: "Clear strategic competencies matrix, board governance accomplishments, and seamless ATS ingestion."
  },
  {
    id: "exec-esg-sustainability",
    name: "Chief Sustainability & ESG Officer",
    category: "executive",
    role: "Chief Sustainability Officer (CSO)",
    baseLayout: "singapore",
    color: "#047857",
    font: "Inter",
    badge: "ESG Leadership",
    description: "Net-zero emissions roadmap, carbon credit accounting, GRI/SASB compliance, and green bond certifications."
  },
  {
    id: "exec-mergers-acquisitions",
    name: "M&A Integration & Corporate Development",
    category: "executive",
    role: "Head of Corporate M&A Integration",
    baseLayout: "toronto",
    color: "#1e1b4b",
    font: "Plus Jakarta Sans",
    badge: "M&A Integration",
    description: "Integrating $500M+ acquisitions, ERP unified migrations, synergy realization, and cross-functional teams."
  },

  // --- GOOGLE / FAANG / SILICON VALLEY ELITE INTERVIEW-CRACKING EDITIONS (25 Templates) ---
  {
    id: "google-l6-staff-swe",
    name: "Google L6 Staff Systems Engineer",
    category: "computer",
    role: "Staff Software Engineer (L6 / L7)",
    baseLayout: "zurich",
    color: "#1a73e8",
    font: "Inter",
    badge: "Google Level",
    description: "Bespoke Google-caliber layout emphasizing Spanner, Borg, distributed consensus, and $100M+ cloud impact."
  },
  {
    id: "meta-distributed-infra",
    name: "Meta Distributed Infrastructure Principal",
    category: "computer",
    role: "Principal Infrastructure Engineer",
    baseLayout: "sanfrancisco",
    color: "#0668e1",
    font: "JetBrains Mono",
    badge: "Meta Core",
    description: "Multi-billion user feed latency reduction, RocksDB storage engines, Memcached clustering, and Thrift RPC."
  },
  {
    id: "apple-ios-core-os",
    name: "Apple CoreOS & Metal Graphics Lead",
    category: "computer",
    role: "Principal CoreOS Engineer",
    baseLayout: "berlin",
    color: "#0f172a",
    font: "Plus Jakarta Sans",
    badge: "Apple Silicon",
    description: "Darwin XNU kernel extensions, Metal shader pipeline tuning, memory safety in Swift, and zero-leak allocations."
  },
  {
    id: "amazon-aws-principal-sde",
    name: "Amazon AWS DynamoDB & Lambda Principal",
    category: "computer",
    role: "Principal SDE (L7)",
    baseLayout: "tokyo",
    color: "#ff9900",
    font: "Roboto",
    badge: "Amazon L7",
    description: "Single-digit millisecond SLA at exabyte scale, cellular architecture, chaos fault injection, and multi-region failover."
  },
  {
    id: "netflix-chaos-sre",
    name: "Netflix Chaos Engineering & Telemetry Lead",
    category: "computer",
    role: "Senior Staff SRE (Chaos)",
    baseLayout: "newyork",
    color: "#e50914",
    font: "Inter",
    badge: "Netflix SRE",
    description: "Automated Simian Army chaos testing, Envoy service mesh, dynamic canary deployments, and 99.999% streaming uptime."
  },
  {
    id: "openai-research-architect",
    name: "OpenAI Foundation Model Architect",
    category: "computer",
    role: "Principal AI Research Engineer",
    baseLayout: "singapore",
    color: "#10a37f",
    font: "Inter",
    badge: "OpenAI Elite",
    description: "Megatron-LM 3D parallelism (tensor, pipeline, data), FlashAttention kernels, and reinforcement learning with human feedback (RLHF)."
  },
  {
    id: "deepmind-alpha-scientist",
    name: "DeepMind Reinforcement Learning Scientist",
    category: "computer",
    role: "Staff Research Scientist",
    baseLayout: "cambridge",
    color: "#4285f4",
    font: "Georgia",
    badge: "DeepMind",
    description: "Monte Carlo tree search, AlphaFold molecular geometry, multi-agent game theory, and Nature cover papers."
  },
  {
    id: "stripe-payments-core",
    name: "Stripe Global Payment Ledger Architect",
    category: "computer",
    role: "Staff Backend Engineer (Ledger)",
    baseLayout: "toronto",
    color: "#635bff",
    font: "Inter",
    badge: "Stripe FinTech",
    description: "Double-entry idempotent ledger, zero-downtime database sharding, card network integrations, and PCI-DSS Level 1."
  },
  {
    id: "databricks-spark-lead",
    name: "Databricks Spark & Lakehouse Lead",
    category: "computer",
    role: "Principal Distributed Data Architect",
    baseLayout: "milan",
    color: "#ff3621",
    font: "Plus Jakarta Sans",
    badge: "Lakehouse",
    description: "Delta Lake ACID transactions, Catalyst optimizer extensions, petabyte query acceleration, and Photon C++ engine."
  },
  {
    id: "snowflake-cloud-dw",
    name: "Snowflake Virtual Warehouse Specialist",
    category: "computer",
    role: "Principal Data Platform Engineer",
    baseLayout: "zurich",
    color: "#29b5e8",
    font: "Inter",
    badge: "Snowflake",
    description: "Decoupled compute-storage clusters, micro-partition pruning, Snowpark Python dataframes, and zero-copy cloning."
  },
  {
    id: "uber-dispatch-marketplace",
    name: "Uber Real-Time Geospatial Marketplace Lead",
    category: "computer",
    role: "Staff Marketplace Engineer",
    baseLayout: "sanfrancisco",
    color: "#000000",
    font: "JetBrains Mono",
    badge: "Uber Scale",
    description: "H3 hexagonal spatial indexing, dynamic surge pricing algorithms, driver supply forecasting, and Kafka streaming."
  },
  {
    id: "airbnb-search-relevance",
    name: "Airbnb Search & Ranking Machine Learning",
    category: "computer",
    role: "Senior Staff ML Engineer",
    baseLayout: "paris",
    color: "#ff5a5f",
    font: "Outfit",
    badge: "Airbnb ML",
    description: "Two-stage neural candidate retrieval, pairwise ranking loss, listing embeddings, and 8.4% conversion rate lift."
  },
  {
    id: "figma-webgl-engine",
    name: "Figma WebGL & C++ WASM Canvas Engine",
    category: "computer",
    role: "Principal Canvas Engine Developer",
    baseLayout: "stockholm",
    color: "#f24e1e",
    font: "Inter",
    badge: "Figma Core",
    description: "60 FPS multi-player vector rendering, CRDT real-time multiplayer sync, GPU memory tessellation, and WebAssembly."
  },
  {
    id: "github-actions-platform",
    name: "GitHub Core Platform & Git Virtualization",
    category: "computer",
    role: "Principal Systems Engineer",
    baseLayout: "london",
    color: "#24292e",
    font: "Inter",
    badge: "GitHub Core",
    description: "Sparse-checkout VFS for Git, enterprise runner auto-scalers, sub-second webhook routing, and 100M+ repo reliability."
  },
  {
    id: "vercel-edge-runtime",
    name: "Vercel Edge Network & Serverless Runtime",
    category: "computer",
    role: "Principal Runtime Engineer",
    baseLayout: "singapore",
    color: "#000000",
    font: "Inter",
    badge: "Next.js / Edge",
    description: "V8 isolate sandboxing, edge cold start reduction to under 5ms, incremental static regeneration, and global CDN cache."
  },
  {
    id: "cloudflare-workers-security",
    name: "Cloudflare Anycast & DDoS Shield Architect",
    category: "computer",
    role: "Staff Network Security Engineer",
    baseLayout: "sanfrancisco",
    color: "#f38020",
    font: "JetBrains Mono",
    badge: "Anycast 100Tbps",
    description: "eBPF kernel packet filtering, Anycast BGP route dampening, multi-terabit volumetric DDoS mitigation, and Rust Workers."
  },
  {
    id: "nvidia-cuda-parallel",
    name: "Nvidia CUDA & TensorRT GPU Kernel Specialist",
    category: "computer",
    role: "Principal GPU Performance Engineer",
    baseLayout: "newyork",
    color: "#76b900",
    font: "Roboto",
    badge: "Nvidia CUDA",
    description: "Custom PTX assembly kernel tuning, shared memory bank conflict elimination, FP8 quantization, and TensorRT compilation."
  },
  {
    id: "palantir-foundry-defense",
    name: "Palantir Foundry Data Ontology Architect",
    category: "computer",
    role: "Lead Forward Deployed Engineer",
    baseLayout: "zurich",
    color: "#1e293b",
    font: "Inter",
    badge: "Defense / Fed",
    description: "Enterprise knowledge graphs, row-level secure data virtualization, tactical battlefield analytics, and multi-agency pipelines."
  },
  {
    id: "tesla-autopilot-vision",
    name: "Tesla Autopilot Neural Network Lead",
    category: "computer",
    role: "Staff Computer Vision Engineer",
    baseLayout: "singapore",
    color: "#e82127",
    font: "Inter",
    badge: "Tesla FSD",
    description: "Multi-camera occupancy networks, temporal Bird's-Eye-View (BEV) fusion, Dojo hardware training, and sub-10ms inference."
  },
  {
    id: "spacex-flight-software",
    name: "SpaceX Starship Flight Control Software",
    category: "computer",
    role: "Principal Avionics Software Engineer",
    baseLayout: "milan",
    color: "#005288",
    font: "Plus Jakarta Sans",
    badge: "SpaceX Starship",
    description: "Triple-redundant voting flight computers, hard real-time C++ guidance algorithms, thruster attitude control, and zero-fault tolerance."
  },
  {
    id: "microsoft-azure-hyperv",
    name: "Microsoft Azure Hyper-V Cloud Kernel Architect",
    category: "computer",
    role: "Partner Systems Architect",
    baseLayout: "london",
    color: "#0078d4",
    font: "Roboto",
    badge: "Azure Kernel",
    description: "Type-1 hypervisor scheduler, SR-IOV network hardware offload, live VM migration without memory pause, and secure enclave boot."
  },
  {
    id: "mongodb-storage-wiredtiger",
    name: "MongoDB WiredTiger Storage Engine Core",
    category: "computer",
    role: "Staff Database Core Engineer",
    baseLayout: "toronto",
    color: "#00ed64",
    font: "Inter",
    badge: "WiredTiger Core",
    description: "Multi-version concurrency control (MVCC), lock-free B-tree traversal, write-ahead log compression, and crash recovery."
  },
  {
    id: "redis-clustering-lead",
    name: "Redis In-Memory Distributed Cluster Lead",
    category: "computer",
    role: "Principal In-Memory Systems Lead",
    baseLayout: "tokyo",
    color: "#dc382d",
    font: "Inter",
    badge: "Redis Core",
    description: "16,384 hash slot partitioning, replication backlog streaming, RESP3 protocol design, and multi-million OPS benchmark."
  },
  {
    id: "kafka-streaming-architect",
    name: "Confluent Kafka Event Streaming Principal",
    category: "computer",
    role: "Principal Event Streaming Architect",
    baseLayout: "berlin",
    color: "#231f20",
    font: "Plus Jakarta Sans",
    badge: "Apache Kafka",
    description: "KRaft consensus mode, tiered storage to S3, exactly-once processing (EOS) semantics, and zero-copy Linux sendfile."
  },
  {
    id: "docker-containerd-runtime",
    name: "Docker & containerd Container Virtualization",
    category: "computer",
    role: "Principal Container Runtime Engineer",
    baseLayout: "cambridge",
    color: "#2496ed",
    font: "Georgia",
    badge: "OCI / Docker",
    description: "Linux cgroups v2 resource controllers, unprivileged user namespaces, rootless overlays, and OCI image specification."
  },

  // --- FORTUNE 500 EXECUTIVE & STRATEGIC CONSULTING (15 Templates) ---
  {
    id: "goldman-sachs-md-tech",
    name: "Goldman Sachs Managing Director (Tech Division)",
    category: "executive",
    role: "Managing Director / Global Head of Tech",
    baseLayout: "newyork",
    color: "#0f2027",
    font: "Plus Jakarta Sans",
    badge: "Goldman Sachs",
    description: "Global treasury digitization, algorithmic risk oversight across $2.4T in assets, and senior board advisory."
  },
  {
    id: "mckinsey-senior-partner",
    name: "McKinsey & Company Senior Partner",
    category: "executive",
    role: "Senior Partner, Technology & Strategy",
    baseLayout: "zurich",
    color: "#0f172a",
    font: "Inter",
    badge: "McKinsey",
    description: "Advising Fortune 50 CEOs on multi-billion enterprise transformations, M&A synergy capture, and operating models."
  },
  {
    id: "blackrock-aladdin-lead",
    name: "BlackRock Aladdin Portfolio Enterprise Architect",
    category: "executive",
    role: "Head of Investment Technology",
    baseLayout: "singapore",
    color: "#000000",
    font: "Inter",
    badge: "BlackRock",
    description: "Managing enterprise scale for the Aladdin risk engine monitoring $20T+ in global assets with automated stress tests."
  },
  {
    id: "bcg-digital-principal",
    name: "BCG Principal Digital Transformation",
    category: "executive",
    role: "Managing Director & Partner (BCG Platinion)",
    baseLayout: "milan",
    color: "#005a36",
    font: "Plus Jakarta Sans",
    badge: "BCG Partner",
    description: "Legacy mainframe to cloud migration roadmaps for global tier-1 retail banks with 300+ cross-functional consultants."
  },
  {
    id: "bain-tech-strategy",
    name: "Bain & Company Technology Strategy Practice",
    category: "executive",
    role: "Partner, Private Equity & Technology",
    baseLayout: "london",
    color: "#cc0000",
    font: "Roboto",
    badge: "Bain Strategy",
    description: "Tech due diligence on $45B+ in transaction volume, SaaS retention waterfalls, and software gross margin expansion."
  },
  {
    id: "microsoft-general-manager",
    name: "Microsoft General Manager (Cloud & Enterprise)",
    category: "executive",
    role: "General Manager, Cloud Ecosystem",
    baseLayout: "toronto",
    color: "#0078d4",
    font: "Inter",
    badge: "Microsoft GM",
    description: "P&L responsibility for $850M ARR business unit, global ISV partner co-sell programs, and executive sponsor for strategic accounts."
  },
  {
    id: "amazon-director-engineering",
    name: "Amazon Director of Software Development (L8)",
    category: "executive",
    role: "Director of Engineering (L8)",
    baseLayout: "stockholm",
    color: "#146eb4",
    font: "Inter",
    badge: "Amazon L8",
    description: "Leading 420+ engineers across 6 global hubs, operational excellence bars, OP1/OP2 budgetary planning, and 2-pizza squads."
  },
  {
    id: "apple-senior-director-product",
    name: "Apple Senior Director of Product Design",
    category: "executive",
    role: "Senior Director, Worldwide Product Management",
    baseLayout: "berlin",
    color: "#1e293b",
    font: "Plus Jakarta Sans",
    badge: "Apple Exec",
    description: "Spearheading multi-generation consumer device product lines from early industrial design concepts to Foxconn mass production."
  },
  {
    id: "google-vp-product-management",
    name: "Google Vice President of Product Management",
    category: "executive",
    role: "VP of Product Management",
    baseLayout: "singapore",
    color: "#1a73e8",
    font: "Inter",
    badge: "Google VP",
    description: "Driving product strategy for Google Cloud Workspace with 3 billion active users, AI Gemini integration, and enterprise security."
  },
  {
    id: "salesforce-vp-cloud",
    name: "Salesforce VP of Enterprise Cloud Engineering",
    category: "executive",
    role: "Vice President, Core Cloud Engineering",
    baseLayout: "newyork",
    color: "#00a1e0",
    font: "Plus Jakarta Sans",
    badge: "Salesforce VP",
    description: "Multi-tenant database scalability, Zero Trust customer trust guarantees, Dreamforce keynote speaker, and $1.2B ARR products."
  },
  {
    id: "oracle-oci-infrastructure-vp",
    name: "Oracle Cloud Infrastructure (OCI) VP",
    category: "executive",
    role: "VP of Engineering, OCI Compute",
    baseLayout: "tokyo",
    color: "#c74634",
    font: "Roboto",
    badge: "Oracle OCI",
    description: "Bare-metal cloud architecture, RDMA non-blocking cluster network fabric, exadata cloud migrations, and global data center expansion."
  },
  {
    id: "cisco-global-networking-fellow",
    name: "Cisco Systems Fellow & Routing Chief",
    category: "executive",
    role: "Cisco Fellow (Chief Architect)",
    baseLayout: "cambridge",
    color: "#049fd9",
    font: "Georgia",
    badge: "Cisco Fellow",
    description: "Author of 18 core IETF RFC standards for BGP EVPN, carrier-grade optical routing silicon, and global internet backbone resiliency."
  },
  {
    id: "ibm-quantum-director",
    name: "IBM Quantum Systems Executive Director",
    category: "executive",
    role: "Director of Quantum Computing Systems",
    baseLayout: "zurich",
    color: "#054ada",
    font: "Inter",
    badge: "IBM Quantum",
    description: "Deployment of 1,000+ qubit Condor processors, commercial quantum client consortia, and university research sponsorships."
  },
  {
    id: "morgan-stanley-quant-lead",
    name: "Morgan Stanley Head of Quantitative Strategies",
    category: "executive",
    role: "Managing Director, Global Quantitative Trading",
    baseLayout: "milan",
    color: "#1e3a8a",
    font: "Plus Jakarta Sans",
    badge: "Quant Trading",
    description: "Statistical arbitrage models, options volatility surfaces, machine learning alpha generation, and multi-billion risk budgeting."
  },
  {
    id: "jp-morgan-chase-cio",
    name: "JPMorgan Chase Chief Technology Officer (CIB)",
    category: "executive",
    role: "CTO, Corporate & Investment Bank",
    baseLayout: "london",
    color: "#0a2540",
    font: "Roboto",
    badge: "JPMorgan Chase",
    description: "Managing $14B technology budget, real-time FX clearing networks, blockchain Onyx settlement, and regulatory compliance."
  },

  // --- HARDWARE, SEMICONDUCTOR & QUANTUM TITANS (15 Templates) ---
  {
    id: "nvidia-blackwell-gpu-lead",
    name: "Nvidia Blackwell Architecture Lead",
    category: "electrical",
    role: "Principal GPU Microarchitect",
    baseLayout: "singapore",
    color: "#76b900",
    font: "Inter",
    badge: "Blackwell 200",
    description: "208-billion transistor dual-die chiplet interconnect, NVLink 5.0 1.8TB/s fabric, and FP4 transformer engine arithmetic."
  },
  {
    id: "amd-zen-microarchitect",
    name: "AMD Zen Core Microarchitect Lead",
    category: "electrical",
    role: "Principal CPU Core Architect",
    baseLayout: "sanfrancisco",
    color: "#ed1c24",
    font: "JetBrains Mono",
    badge: "AMD Zen",
    description: "Out-of-order execution window sizing, branch predictor neural perceptron tuning, AVX-512 vector pipelines, and IPC leaps."
  },
  {
    id: "qualcomm-snapdragon-modem",
    name: "Qualcomm Snapdragon 5G/6G Modem Lead",
    category: "electrical",
    role: "Principal Baseband Systems Architect",
    baseLayout: "berlin",
    color: "#3253dc",
    font: "Plus Jakarta Sans",
    badge: "Snapdragon 5G",
    description: "Sub-6GHz and mmWave carrier aggregation, polar and LDPC decoding hardware, and 10Gbps mobile uplink throughput."
  },
  {
    id: "asml-euv-lithography-director",
    name: "ASML High-NA EUV Scanner Chief Engineer",
    category: "electrical",
    role: "Chief Optical Metrology Architect",
    baseLayout: "zurich",
    color: "#0f172a",
    font: "Inter",
    badge: "ASML High-NA",
    description: "0.55 NA extreme ultraviolet projection optics, laser-produced plasma (LPP) source stability, and sub-nanometer overlay accuracy."
  },
  {
    id: "apple-silicon-m-series",
    name: "Apple Silicon M-Series SoC Lead",
    category: "electrical",
    role: "Senior Director, Silicon Engineering",
    baseLayout: "milan",
    color: "#334155",
    font: "Plus Jakarta Sans",
    badge: "Apple M4 Max",
    description: "Unified memory architecture (UMA) bandwidth of 800GB/s, neural engine NPU hardware acceleration, and class-leading perf-per-watt."
  },
  {
    id: "intel-foundry-18a-lead",
    name: "Intel 18A RibbonFET & PowerVia Lead",
    category: "electrical",
    role: "Senior Process Integration Director",
    baseLayout: "newyork",
    color: "#0071c5",
    font: "Roboto",
    badge: "Intel 18A",
    description: "Gate-all-around (GAA) RibbonFET nanosheet architecture, backside power delivery (PowerVia), and high-yield cleanroom integration."
  },
  {
    id: "broadcom-serdes-optics",
    name: "Broadcom 224Gbps PAM4 SerDes Architect",
    category: "electrical",
    role: "Principal Mixed-Signal ASIC Designer",
    baseLayout: "singapore",
    color: "#cc0000",
    font: "Inter",
    badge: "224G SerDes",
    description: "DSP-based PAM4 receiver equalization, continuous-time linear equalizer (CTLE), and co-packaged optical switch silicon."
  },
  {
    id: "ti-analog-precision",
    name: "Texas Instruments Precision Analog Lead",
    category: "electrical",
    role: "Principal Analog IC Design Engineer",
    baseLayout: "tokyo",
    color: "#c00000",
    font: "Roboto",
    badge: "TI Precision",
    description: "32-bit delta-sigma ADC design, sub-ppm/°C bandgap voltage references, chopper-stabilized amplifiers, and ultra-low noise."
  },
  {
    id: "bose-anc-acoustic-lead",
    name: "Bose Active Noise Cancelling Acoustic Lead",
    category: "electrical",
    role: "Principal Acoustic DSP Engineer",
    baseLayout: "paris",
    color: "#000000",
    font: "Outfit",
    badge: "Acoustic ANC",
    description: "Adaptive feedforward-feedback noise cancellation, acoustic transfer function modeling, and spatial audio head tracking."
  },
  {
    id: "tesla-megapack-grid-hardware",
    name: "Tesla Megapack Utility Inverter Chief",
    category: "electrical",
    role: "Senior Staff Power Electronics Engineer",
    baseLayout: "toronto",
    color: "#e82127",
    font: "Inter",
    badge: "Tesla Megapack",
    description: "Silicon Carbide (SiC) 4MW central inverter, virtual synchronous machine (VSM) grid-forming controls, and IEEE 1547 compliance."
  },
  {
    id: "lockheed-aesa-radar-systems",
    name: "Lockheed Martin AESA Radar Systems Lead",
    category: "electrical",
    role: "Principal RF Systems Engineer (Secret)",
    baseLayout: "london",
    color: "#002d62",
    font: "Roboto",
    badge: "Lockheed AESA",
    description: "Gallium Nitride (GaN) active electronically scanned array (AESA), electronic counter-countermeasures, and LPI radar waveforms."
  },
  {
    id: "northrop-ew-systems-lead",
    name: "Northrop Grumman Electronic Warfare Lead",
    category: "electrical",
    role: "Staff Electronic Warfare Architect",
    baseLayout: "sanfrancisco",
    color: "#0c2340",
    font: "JetBrains Mono",
    badge: "Electronic Warfare",
    description: "Digital radio frequency memory (DRFM) jammer architecture, wideband spectrum sensing, and FPGA signal processing."
  },
  {
    id: "raytheon-guidance-navigation",
    name: "Raytheon Missile Guidance & Control Lead",
    category: "electrical",
    role: "Principal Guidance, Navigation & Control",
    baseLayout: "zurich",
    color: "#990000",
    font: "Inter",
    badge: "GN&C / Defense",
    description: "Inertial measurement unit (IMU) Kalman filter sensor fusion, proportional navigation law, and terminal homing seekers."
  },
  {
    id: "boston-dynamics-quadruped-hw",
    name: "Boston Dynamics Spot Quadruped Power Lead",
    category: "electrical",
    role: "Lead Robotic Electronics Engineer",
    baseLayout: "berlin",
    color: "#ffc20e",
    font: "Plus Jakarta Sans",
    badge: "Spot Robotics",
    description: "High-power brushless actuator drivers, torque-loop bandwidth of 1kHz, hot-swappable battery management, and IP67 ruggedness."
  },
  {
    id: "intuitive-surgical-davinci-hw",
    name: "Intuitive Surgical da Vinci 5 Lead",
    category: "electrical",
    role: "Senior Staff Hardware Architect",
    baseLayout: "cambridge",
    color: "#005587",
    font: "Georgia",
    badge: "da Vinci Robotic",
    description: "Real-time force-feedback haptics, sub-millisecond safety interlocks, 4K 3D stereo endoscopy, and IEC 60601 medical compliance."
  },

  // --- MEGA INFRASTRUCTURE, BURJ KHALIFA & WORLD CIVIL WONDERS (13 Templates) ---
  {
    id: "burj-khalifa-structural-chief",
    name: "Burj Khalifa Super-Tall Structural Lead",
    category: "civil",
    role: "Chief High-Rise Structural Engineer",
    baseLayout: "singapore",
    color: "#0c4a6e",
    font: "Inter",
    badge: "Burj Khalifa Scale",
    description: "Buttressed core concrete design, aerodynamic vortex shedding shaping, P-Delta secondary effects, and differential shortening."
  },
  {
    id: "crossrail-london-director",
    name: "Crossrail London Elizabeth Line Director",
    category: "civil",
    role: "Chief Underground Infrastructure Director",
    baseLayout: "london",
    color: "#6b21a8",
    font: "Roboto",
    badge: "Crossrail Megaproject",
    description: "Twin-bore 42km tunnels under historic London, compensation grouting for heritage protection, and multi-station fit-out."
  },
  {
    id: "panama-canal-locks-lead",
    name: "Panama Canal Expansion Third Set of Locks",
    category: "civil",
    role: "Chief Hydraulic Structural Engineer",
    baseLayout: "zurich",
    color: "#0369a1",
    font: "Inter",
    badge: "Panama Canal",
    description: "Water-saving basins recycling 60% of lockage water, massive rolling steel gates, and seismic design in volcanic geology."
  },
  {
    id: "tokyo-shinkansen-highspeed",
    name: "Tokyo Shinkansen Bullet Train Track Lead",
    category: "civil",
    role: "Lead High-Speed Railway Engineer",
    baseLayout: "tokyo",
    color: "#b91c1c",
    font: "Inter",
    badge: "Shinkansen / Japan",
    description: "Slab track alignment for 320 km/h passenger rail, UrEDAS early earthquake detection automatic braking, and zero derailments."
  },
  {
    id: "golden-gate-seismic-retrofit",
    name: "Golden Gate Bridge Seismic Retrofit Lead",
    category: "civil",
    role: "Senior Bridge Seismic Specialist",
    baseLayout: "sanfrancisco",
    color: "#c2410c",
    font: "JetBrains Mono",
    badge: "Golden Gate Retrofit",
    description: "Installation of viscous damping dampers, stiffening truss strengthening, and non-linear time history earthquake analysis."
  },
  {
    id: "millau-viaduct-cable-stayed",
    name: "Millau Viaduct Cable-Stayed Bridge Lead",
    category: "civil",
    role: "Principal Cable-Stayed Bridge Engineer",
    baseLayout: "paris",
    color: "#1e3a8a",
    font: "Outfit",
    badge: "Millau Viaduct",
    description: "World record 343m tall pylon design, incremental launching method over 2.4km valley, and aero windshield baffles."
  },
  {
    id: "channel-tunnel-operations-chief",
    name: "Channel Tunnel Sub-Sea Rail Infrastructure",
    category: "civil",
    role: "Head of Infrastructure Maintenance",
    baseLayout: "milan",
    color: "#0f766e",
    font: "Plus Jakarta Sans",
    badge: "Eurotunnel",
    description: "Undersea saline water ingress management, 25kV catenary railway overhead lines, and track replacement during night closures."
  },
  {
    id: "sydney-opera-house-conservation",
    name: "Sydney Opera House Structural Conservation",
    category: "civil",
    role: "Senior Conservation Structural Engineer",
    baseLayout: "stockholm",
    color: "#78350f",
    font: "Merriweather",
    badge: "Sydney Shells",
    description: "Precast ribbed concrete shell durability inspection, ceramic tile grout restoration, and acoustic hall acoustic geometry."
  },
  {
    id: "singapore-changi-jewel-canopy",
    name: "Singapore Changi Jewel Rain Vortex Canopy",
    category: "civil",
    role: "Principal Spatial Truss Structural Engineer",
    baseLayout: "singapore",
    color: "#047857",
    font: "Inter",
    badge: "Jewel Changi",
    description: "Continuous toroid grid-shell glass dome spanning 200m without internal columns, supporting 40m indoor waterfall."
  },
  {
    id: "hoover-dam-hydro-rehab",
    name: "Hoover Dam Hydroelectric Plant Modernization",
    category: "civil",
    role: "Chief Dam Safety & Structural Engineer",
    baseLayout: "cambridge",
    color: "#475569",
    font: "Georgia",
    badge: "USBR / Hoover",
    description: "Penstock steel lining rehabilitation, alkali-silica reaction (ASR) concrete mitigation, and drought water level spillway modeling."
  },
  {
    id: "rotterdam-flood-barrier-lead",
    name: "Rotterdam Maeslantkering Storm Barrier Lead",
    category: "civil",
    role: "Chief Maritime Defense Engineer",
    baseLayout: "newyork",
    color: "#0369a1",
    font: "Roboto",
    badge: "Delta Works",
    description: "Twin 210m floating steel gate barrier closing Rotterdam harbor automatically against 5-meter North Sea storm surges."
  },
  {
    id: "tesla-giga-texas-bim-manager",
    name: "Tesla Giga Texas 10M Sq.Ft Mega-Factory BIM",
    category: "civil",
    role: "Director of Factory Civil & BIM",
    baseLayout: "toronto",
    color: "#e82127",
    font: "Inter",
    badge: "Giga Texas BIM",
    description: "Fast-track construction of 10-million square foot battery and vehicle assembly factory, 4D clash detection, and soil grading."
  },
  {
    id: "heathrow-terminal-5-infra",
    name: "Heathrow Airport Terminal 5 Infrastructure",
    category: "civil",
    role: "Principal Airport Civil Works Lead",
    baseLayout: "london",
    color: "#1e1b4b",
    font: "Roboto",
    badge: "Heathrow T5",
    description: "Single-span wave roof structure of 156m, automated baggage handling tunnel network, and aircraft stand pavement."
  },

  // --- AEROSPACE, F1 & SUPERCAR MECHANICAL TITANS (12 Templates) ---
  {
    id: "spacex-starship-heatshield-lead",
    name: "SpaceX Starship Orbital Heat Shield Lead",
    category: "mechanical",
    role: "Principal Thermal Protection Materials Lead",
    baseLayout: "sanfrancisco",
    color: "#000000",
    font: "JetBrains Mono",
    badge: "Starship TPS",
    description: "18,000 hexagonal ceramic tile mounting mechanism, reentry plasma ablation resistance at Mach 25, and rapid reuse."
  },
  {
    id: "nasa-artemis-lunar-lander",
    name: "NASA Artemis Lunar Lander Mechanism Lead",
    category: "mechanical",
    role: "Senior Staff Space Mechanisms Engineer",
    baseLayout: "cambridge",
    color: "#0b3d91",
    font: "Georgia",
    badge: "NASA Artemis",
    description: "Crushable aluminum honeycomb landing gear attenuation, dust-tolerant vacuum seals, and cryogenic boil-off mitigation."
  },
  {
    id: "redbull-f1-aero-cfd-chief",
    name: "Red Bull Racing F1 Aerodynamicist Chief",
    category: "mechanical",
    role: "Head of Aerodynamics (Championship Winner)",
    baseLayout: "milan",
    color: "#1e40af",
    font: "Plus Jakarta Sans",
    badge: "Red Bull F1",
    description: "60% scale wind tunnel testing, front-wing vortex generation, Venturi underfloor suction tuning, and DRS flap actuation."
  },
  {
    id: "porsche-gt3-chassis-lead",
    name: "Porsche 911 GT3 RS Active Aero Chassis Lead",
    category: "mechanical",
    role: "Principal Vehicle Dynamics Engineer",
    baseLayout: "berlin",
    color: "#b91c1c",
    font: "Inter",
    badge: "Porsche GT3 RS",
    description: "Double-wishbone front axle kinematics, multi-stage adaptive damper damping curves, and 860kg downforce at 285 km/h."
  },
  {
    id: "pratt-whitney-geared-turbofan",
    name: "Pratt & Whitney Geared Turbofan Engine Lead",
    category: "mechanical",
    role: "Chief Turbine Aerodynamics Engineer",
    baseLayout: "zurich",
    color: "#003366",
    font: "Inter",
    badge: "PW GTF Engine",
    description: "3:1 planetary reduction fan drive gear system, single-crystal nickel turbine blade cooling holes, and 20% fuel burn reduction."
  },
  {
    id: "boeing-787-composite-fuselage",
    name: "Boeing 787 Carbon-Composite Fuselage Lead",
    category: "mechanical",
    role: "Senior Technical Fellow (Composites)",
    baseLayout: "newyork",
    color: "#0039a6",
    font: "Roboto",
    badge: "Boeing 787",
    description: "Automated fiber placement (AFP) one-piece carbon barrel fuselage, autoclave cure cycle optimization, and lightning strike mesh."
  },
  {
    id: "rolls-royce-trent-turbine-lead",
    name: "Rolls-Royce Trent High-Pressure Turbine Lead",
    category: "mechanical",
    role: "Chief Thermal Systems Architect",
    baseLayout: "london",
    color: "#0f172a",
    font: "Roboto",
    badge: "Rolls-Royce",
    description: "1,700°C combustion gas temperature survivability with ceramic thermal barrier coatings (TBC) and serpentine blade cooling."
  },
  {
    id: "bugatti-w16-quad-turbo",
    name: "Bugatti Chiron W16 1600HP Powertrain Lead",
    category: "mechanical",
    role: "Principal Powertrain Mechanical Engineer",
    baseLayout: "singapore",
    color: "#00205b",
    font: "Inter",
    badge: "Bugatti W16",
    description: "Sequential quad-turbocharger valve switching, 10 heat-exchanger cooling circuit packaging, and titanium exhaust printing."
  },
  {
    id: "cern-lhc-cryogenics-lead",
    name: "CERN Large Hadron Collider Cryogenics Lead",
    category: "mechanical",
    role: "Principal Cryogenic Mechanical Engineer",
    baseLayout: "tokyo",
    color: "#00539b",
    font: "Inter",
    badge: "CERN LHC 1.9K",
    description: "Superfluid helium-II cooling for 27km superconducting magnets at 1.9 Kelvin (-271.3°C), vacuum insulation, and quench relief."
  },
  {
    id: "boston-dynamics-atlas-hydraulics",
    name: "Boston Dynamics Atlas Humanoid Hydraulics",
    category: "mechanical",
    role: "Principal Hydraulic Actuation Engineer",
    baseLayout: "toronto",
    color: "#ffc20e",
    font: "Inter",
    badge: "Atlas Humanoid",
    description: "3D printed titanium manifold with integrated servo valves, 3,000 PSI operating pressure, and 5kW power-to-weight ratio."
  },
  {
    id: "festo-bionic-soft-robotics",
    name: "Festo Bionic Learning Network Soft Robotics",
    category: "mechanical",
    role: "Lead Bionic Mechanical Engineer",
    baseLayout: "paris",
    color: "#0091d5",
    font: "Outfit",
    badge: "Festo Bionic",
    description: "Pneumatic silicone elastomer tentacle actuators, chameleon tongue gripper mechanism, and biomimetic kinematics."
  },
  {
    id: "ge-haliade-x-megablade",
    name: "GE Haliade-X 107m Offshore Wind Turbine Blade",
    category: "mechanical",
    role: "Chief Wind Turbine Aeroelasticity Lead",
    baseLayout: "stockholm",
    color: "#005eb8",
    font: "Inter",
    badge: "GE Haliade-X",
    description: "107-meter carbon-glass hybrid blade design, aeroelastic flutter stability in hurricane winds, and lightning protection."
  }
];
