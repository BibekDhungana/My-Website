/**
 * All site content lives here. Edit this file to update the website:
 * the home page, research page, résumé page and search-engine metadata
 * are generated from it.
 */
import type { StaticImageData } from "next/image";

import yatriLogo from "@/assets/img/yatriLogo.png";
import tuLogo from "@/assets/img/tuLogo.svg";
import mach24 from "@/assets/img/mach24.png";
import engiNagar from "@/assets/img/engiNagar.png";
import biomed from "@/assets/img/biomed.png";
import veritaCore from "@/assets/img/veritacoreNepal.jpg";
import wingCad from "@/assets/img/flying-wing/cad-model.png";
import wingDeflection from "@/assets/img/flying-wing/tip-deflection.png";
import wingPhoto from "@/assets/img/flying-wing/photo.jpg";
import wingFlightPath from "@/assets/img/flying-wing/flight-path.jpg";

export const profile = {
  name: "Bibek Dhungana",
  role: "Aerospace Engineer",
  position: "Assistant Professor, Thapathali Campus, Tribhuvan University",
  location: "Kathmandu, Nepal",
  tagline:
    "I work where aircraft design, aeroelasticity and flight dynamics meet: simulating it with CFD/FSI, then building and flying it.",
  email: "bibek.dhungana@yahoo.com",
  phone: "+977 9860293969",
  uavsBuilt: 2,
};

export const links = {
  linkedin: "https://www.linkedin.com/in/er-bibek-dhungana/",
  github: "https://github.com/BibekDhungana",
  scholar: "https://scholar.google.com/citations?user=R0BZ9d0AAAAJ&hl=en",
  grabcad: "https://grabcad.com/bibek.dhungana-1",
  designPortfolio:
    "https://sites.google.com/view/bibekdhungana/portfolio/design",
  cvPdf:
    "https://drive.google.com/file/d/1ic6vtfebDlup1ZvusIa1g4ShgFyW4_YD/view?usp=sharing",
};

export const about = {
  paragraphs: [
    "Aerospace Engineer with extensive experience in UAV design, flight dynamics, and aerodynamic analysis. Earned a Bachelor's degree from Tribhuvan University, Nepal, followed by a Master's in Aerospace Engineering, focusing on the stability of BWB VTOL UAVs. Successfully designed and fabricated an autonomous UAV, supported by a grant from Nepal's National Disaster Risk Reduction and Management Authority.",
    "Currently working as an Assistant Professor at Thapathali Campus, teaching courses on Turbo Machines, Aircraft Design, Avionics and Flight Dynamics. Previously contributed to R&D at Mach24Orbitals, a rocket startup in Nepal, working on hybrid propulsion systems for LEO launch vehicles.",
    "Demonstrated expertise in designing and simulating flight dynamics and control systems, with hands-on experience in flight control hardware and algorithm development. Adept at using advanced UAV technologies for disaster risk assessment and autonomous flight operations. Highly motivated to pursue further research and innovation that combines aerospace engineering with machine learning.",
  ],
  achievements: [
    {
      year: "2022",
      title: "NDRRMA research grant, NRs. 80,000",
      detail:
        "Awarded by the Nepal government's National Disaster Risk Reduction and Management Authority for autonomous drone research.",
    },
  ],
};

export type Experience = {
  title: string;
  company: string;
  logo: StaticImageData;
  /** Crop a wide wordmark to the symbol at its centre. */
  cropLogo?: boolean;
  start: string;
  end: string;
  roles: string[];
};

export const experience: Experience[] = [
  {
    title: "Assistant Professor",
    company: "Thapathali Campus, Kathmandu",
    logo: tuLogo,
    start: "Nov 2024",
    end: "Present",
    roles: [
      "Lecture on Turbo Machines, Aircraft Design, Avionics and Flight Dynamics",
      "Research on aeroelasticity and efficient aerodynamic structures",
      "Research on physics-informed neural networks",
    ],
  },
  {
    title: "Mechanical Design Engineer",
    company: "Yatri Motorcycles, Kathmandu",
    logo: yatriLogo,
    start: "Aug 2024",
    end: "Nov 2024",
    roles: [
      "Design and development of mechanical components and systems",
      "Supported production and assembly during prototype builds",
      "Defined Bill of Materials (BOM) documents and wrote technical, integration and test reports",
    ],
  },
  {
    title: "BIM Specialist (MEP)",
    company: "Veritacore Nepal Pvt. Ltd, Lalitpur",
    logo: veritaCore,
    start: "Jun 2024",
    end: "Aug 2024",
    roles: [
      "Developed detailed 3D models of MEP systems in Revit and AutoCAD from point clouds and LiDAR scans",
      "Ensured output quality by checking Revit and CAD models produced by the team",
    ],
  },
  {
    title: "Assistant Professor (Part-Time)",
    company: "Thapathali Campus, Kathmandu",
    logo: tuLogo,
    start: "Apr 2024",
    end: "Aug 2024",
    roles: [
      "Taught Turbo Machines, Aircraft Dynamics, Avionics, and Basic Aircraft and Airframe",
      "Supervised final-year undergraduate theses",
    ],
  },
  {
    title: "Mechanical R&D Engineer",
    company: "Mach24Orbitals, Kathmandu",
    logo: mach24,
    cropLogo: true,
    start: "Nov 2023",
    end: "Apr 2024",
    roles: [
      "R&D on rocket systems, including hybrid propulsion",
      "Launch vehicle lead for a sub-orbital rocket",
      "Weight management and payload integration",
    ],
  },
  {
    title: "BIM Modeler",
    company: "Enginagar Pvt. Ltd, Kathmandu",
    logo: engiNagar,
    start: "May 2023",
    end: "Sep 2023",
    roles: [
      "Created detailed 3D models of HVAC, plumbing, piping and fire protection systems in Revit / AutoCAD MEP",
      "Used simulation tools to evaluate mechanical system performance, such as HVAC energy efficiency",
      "Generated detailed drawings and documentation from the BIM model",
    ],
  },
  {
    title: "Biomedical Engineer",
    company: "Biomed Nepal, Kathmandu",
    logo: biomed,
    start: "Nov 2019",
    end: "Feb 2020",
    roles: [
      "Maintenance and installation of medical equipment",
      "Prepared BOQs, estimates, specifications and procurement documents",
    ],
  },
];

export type Education = {
  title: string;
  institution: string;
  date: string;
  grade: string;
  dissertation?: string;
  dissertationLink?: string;
};

export const education: Education[] = [
  {
    title: "MSc in Mechanical Design and Manufacturing",
    institution: "Tribhuvan University, Nepal",
    date: "May 2023",
    grade: "First Division, 75.67%",
    dissertation:
      "Design of UAV for Autonomous Flight and Simulation for Aeroelastic Oscillation",
    dissertationLink:
      "https://drive.google.com/file/d/1lqf6-mTeu99jLVelggVU7umhpv1ZY4ts/view",
  },
  {
    title: "BE in Mechanical Engineering",
    institution: "Tribhuvan University, Nepal",
    date: "November 2019",
    grade: "First Division, 71.94%",
    dissertation:
      "Design and Fabrication of Blended Wing Body Aircraft with VTOL Mechanism",
  },
  {
    title: "Higher Secondary, Science (with Mathematics and Biology)",
    institution: "Southwestern State College",
    date: "July 2015",
    grade: "First Division, 73%",
  },
  {
    title: "School Leaving Certificate (SLC)",
    institution: "Nepal Government Board",
    date: "May 2014",
    grade: "First Division, 75.5%",
  },
];

export const skills = [
  { title: "Programming", items: ["Python", "MATLAB"] },
  {
    title: "3D Modeling",
    items: ["CATIA", "SolidWorks", "Autodesk Inventor", "Autodesk Fusion 360"],
  },
  {
    title: "Simulation",
    items: ["ANSYS", "OpenFOAM", "FEMAP", "NASTRAN", "XFLR5", "OpenVSP"],
  },
  { title: "Software", items: ["Revit", "Navisworks", "Blender", "MS Office"] },
];

export const research = {
  summary:
    "My research sits at the intersection of aircraft design, aeroelasticity and flight dynamics, supported by CFD/FSI simulation, hands-on UAV fabrication and machine learning.",
  interests: [
    "Aircraft Design",
    "Aeroelasticity",
    "Flight Dynamics",
    "UAV Design",
    "CFD / FSI",
    "Physics-Informed Neural Networks",
  ],
};

export type Project = {
  title: string;
  period: string;
  status: "Ongoing" | "Completed";
  brief: string;
  highlights: string[];
  tags: string[];
  /** Page or section with the full story. */
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    title: "Aeroelasticity and efficient aerodynamic structures",
    period: "2024 – Present",
    status: "Ongoing",
    brief:
      "Research at Thapathali Campus on aeroelastic behaviour and efficient aerodynamic structures, alongside work on physics-informed neural networks.",
    highlights: [],
    tags: ["Aeroelasticity", "PINNs", "Machine Learning"],
  },
  {
    title: "Autonomous flying-wing UAV and its aeroelastic response",
    period: "2021 – 2023",
    status: "Completed",
    brief:
      "Design, fabrication and flight test of an autonomous UAV, with fluid-structure interaction simulation of its wing. Supported by an NDRRMA grant.",
    highlights: [
      "Flight-tested on a pre-specified flight plan",
      "Pixhawk flight controller with PID control of the surfaces",
    ],
    tags: ["UAV", "Aeroelasticity", "PID Control", "Composites"],
    caseStudy: "/research#flying-wing",
  },
  {
    title: "Blended Wing Body aircraft with VTOL",
    period: "2018 – 2019",
    status: "Completed",
    brief:
      "Design, fabrication and CFD analysis of a blended wing body UAV, later extended to a stability study.",
    highlights: [
      "Manually controlled, capable of vertical take-off and landing",
      "Combined 3D modeling, CFD, electronics and programming",
    ],
    tags: ["BWB", "VTOL", "CFD", "Stability"],
  },
];

export type Paper = {
  id: string;
  type: "journal" | "conference" | "report";
  title: string;
  authors: string[];
  /** Journal, book or series the work appeared in. */
  venue: string;
  year: number;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  /** Used when there is no DOI. */
  url?: string;
  brief: string;
};

/** Newest first. */
export const papers: Paper[] = [
  {
    id: "dhungana2026doublewedge",
    type: "journal",
    title:
      "Aerodynamic performance of double-wedge airfoils in supersonic flow at Mach 2",
    authors: ["Bibek Dhungana", "Lochan Kendra Devkota", "Pratik Adhikari"],
    venue: "Journal of Innovations in Engineering Education",
    year: 2026,
    volume: "9",
    issue: "1",
    pages: "182-191",
    doi: "10.3126/jiee.v9i1.90556",
    brief:
      "RANS study of how thickness and angle of attack affect lift, drag and pressure distribution of symmetric double-wedge airfoils at Mach 2.",
  },
  {
    id: "adhikari2026bananafiber",
    type: "journal",
    title:
      "Process Parameters Optimization for Quality Banana Fiber Extraction Using Mechanical Decorticator",
    authors: ["Pratik Adhikari", "Lochan Devkota", "Bibek Dhungana"],
    venue: "International Journal of Applied Sciences and Biotechnology",
    year: 2026,
    volume: "14",
    issue: "1",
    pages: "53-58",
    doi: "10.3126/ijasbt.v14i1.90913",
    brief:
      "Optimises blade profile, speed and clearance of a decorticator to extract banana fibre of near hand-extracted quality.",
  },
  {
    id: "dhungana2026aeroelastic",
    type: "journal",
    title:
      "Aeroelastic Analysis of a sUAV Half Span Wing within Pre-Stall Region using a Two-Way Closely Coupled FSI Model",
    authors: ["Bibek Dhungana", "Sudip Bhattrai", "Siddhartha Paudel"],
    venue: "Journal of The Institution of Engineers (India): Series C",
    year: 2026,
    volume: "107",
    issue: "2",
    pages: "545-554",
    doi: "10.1007/s40032-026-01320-1",
    brief:
      "Two-way coupled fluid-structure interaction model used to study the aeroelastic response of a small UAV half-span wing in the pre-stall region.",
  },
  {
    id: "manasi2025pinn",
    type: "report",
    title: "PINN Approximation of Steady 2D Flow Past a Square Cylinder",
    authors: [
      "Yash Ramchandra Bagwe Manasi",
      "Bibek Dhungana",
      "Chandan Bose",
      "Parees Palkar",
      "Evan Fernandes",
    ],
    venue: "OpenFOAM Case Study Project, FOSSEE, IIT Bombay",
    year: 2025,
    url: "https://static.fossee.in/fossee/reports-2025/Reports-SLI-Autumn-2025/OpenFOAM_Autumn_Internships/Yash.pdf",
    brief:
      "Physics-informed neural networks for laminar flow past a square cylinder at Reynolds numbers 10 to 30.",
  },
  {
    id: "pokhrel2025leafspring",
    type: "journal",
    title:
      "Finite Element Analysis and Performance Evaluation of Composite Leaf Spring for Lightweight Three Wheeler Vehicle",
    authors: [
      "Kamal Pokhrel",
      "Bibek Dhungana",
      "Saurav Sedhain",
      "Aman Paudel",
      "Sajan Sundas",
    ],
    venue: "OODBODHAN",
    year: 2025,
    volume: "8",
    pages: "74-81",
    doi: "10.3126/oodbodhan.v8i1.81249",
    brief:
      "Finite element analysis and performance evaluation of a composite leaf spring for a lightweight three wheeler vehicle.",
  },
  {
    id: "sedhain2023bwb",
    type: "conference",
    title: "Design and Analysis of Blended Wing Body Aircraft for Stability",
    authors: [
      "Bijaya Kumar Sedhain",
      "Bibek Dhungana",
      "Siddhartha Paudel",
      "Dikshya Bhattarai",
      "Rajan Dhakal",
      "Shishir Gautam",
      "Ashish Sedai",
      "Rabin Dhakal",
    ],
    venue:
      "Emerging Trends in Mechanical and Industrial Engineering: Select Proceedings of ICETMIE 2022, Springer",
    year: 2023,
    pages: "875-890",
    doi: "10.1007/978-981-19-6945-4_66",
    brief: "Design and stability analysis of a blended wing body aircraft.",
  },
  {
    id: "paudel2023dryer",
    type: "journal",
    title:
      "Design, Fabrication and Performance Evaluation of Mixed-Mode Solar Tunnel Dryer for Buffalo Meat by Forced Convection",
    authors: ["Siddhartha Paudel", "Bibek Dhungana"],
    venue: "Himalayan Journal of Applied Science and Engineering",
    year: 2023,
    volume: "4",
    issue: "1",
    pages: "43-51",
    doi: "10.3126/hijase.v4i1.56869",
    brief:
      "Design, fabrication and performance evaluation of a forced-convection mixed-mode solar tunnel dryer for buffalo meat.",
  },
];

/**
 * The featured project. Figures and numbers come from the MSc thesis
 * (April 2023), so change them only against that document.
 */
export const flyingWing = {
  eyebrow: "Case study · MSc research",
  title: "A flying wing, from CAD to flight",
  summary:
    "My MSc project at Thapathali Campus: a small blended-wing-body UAV for surveillance and search-and-rescue in Nepal's difficult terrain. I designed it, simulated how its wing deflects in the airflow, built it and flew it on a waypoint mission.",
  credit: "Supervised by Dr. Sudip Bhattrai. Supported by an NDRRMA grant.",
  specs: [
    { label: "Wingspan", value: "1.3 m" },
    { label: "Max take-off weight", value: "1.5 kg" },
    { label: "Aspect ratio", value: "5" },
    { label: "Cruise speed", value: "20 m/s" },
  ],
  thesisUrl: education[0].dissertationLink,
  /** Peer-reviewed article on the aeroelastic analysis. */
  paperId: "dhungana2026aeroelastic",
  stages: {
    design: {
      title: "Design",
      text: "A tailless layout with MH78 airfoil sections in the centre body and E186 on the wings, modelled in CATIA. XFLR5 analysis showed damped phugoid and Dutch roll modes.",
      image: wingCad,
      alt: "CAD model of the flying wing with a red centre body and black swept wings",
      caption: "CATIA model",
    },
    simulate: {
      title: "Simulate",
      text: "Two-way fluid-structure interaction in ANSYS on a half-span Styrofoam wing with an aluminium-tube spar. Tip oscillations decayed at every angle of attack from 0° to 15°. The model is inviscid and allows bending only, so it shows the damped response and does not predict a flutter speed.",
      image: wingDeflection,
      alt: "Plot of wing-tip deflection against time for five angles of attack, each oscillation decaying to a steady value",
      caption:
        "Tip deflection at 80 m/s, a deliberately extreme case. Peak 17.5 mm at 15°.",
    },
    build: {
      title: "Build",
      text: "Styrofoam wings cut on a CNC hot-wire cutter, a 5 mm Depron fuselage, a rear-mounted motor, two servos driving the elevons and a Pixhawk flight controller.",
      image: wingPhoto,
      alt: "The finished flying-wing UAV, red and black, lying on grass",
      caption: "The finished aircraft",
    },
    fly: {
      title: "Fly",
      text: "After a hand launch it followed a mission planned in QGroundControl: 1.11 km in 1 min 13 s at up to 20 m/s, with stable roll and pitch. It missed waypoints by some distance and landed about 7 m off target, which I traced mainly to GPS error and crosswind.",
      image: wingFlightPath,
      alt: "Flight log showing the looping GPS track of the UAV around the straight lines of the waypoint mission",
      caption: "Flight log: GPS track (blue) and mission setpoints (green)",
    },
  },
};
