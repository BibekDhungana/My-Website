"use client";
import yatriLogo from "@/assets/img/yatriLogo.png";
import tuLogo from "@/assets/img/tuLogo.svg";
import mach24 from "@/assets/img/mach24.png";
import engiNagar from "@/assets/img/engiNagar.png";
import biomed from "@/assets/img/biomed.png";
import veritaCore from "@/assets/img/veritacoreNepal.jpg";
import { GithubIcon, Linkedin, Mail, Smartphone } from "lucide-react";
import GoogleScholarIcon from "../GoogleScholarIcon";

const data = {
  grabcadUrl: "https://grabcad.com/bibek.dhungana-1",
  cv: "https://drive.google.com/file/d/1ic6vtfebDlup1ZvusIa1g4ShgFyW4_YD/view?usp=sharing",
  portfolioUrl: "https://sites.google.com/view/bibekdhungana/portfolio/design",

  about: {
    description:
      "Aerospace Engineer with extensive experience in UAV design, flight dynamics, and aerodynamic analysis. Earned a Bachelor's degree from Tribhuvan University, Nepal, followed by a Master's in Aerospace Engineering, focusing on the Stability of BWB VTOL UAVs. Successfully designed and fabricated an autonomous UAV, supported by a grant from Nepal's National Disaster Risk Reduction and Management Authority. Currently working as an Assistant Professor at Thapathali Campus, teaching courses on Turbo Machines, Aircraft Design, Avionics and Flight Dynamics. Previously contributed to R&D at Mach24Orbitals, a rocket startup in Nepal, working on hybrid propulsion systems for LEO launch vehicles. Demonstrated expertise in designing and simulating flight dynamics and control systems, with hands-on experience in flight control hardware and algorithm development. Adept at utilizing advanced UAV technologies for disaster risk assessment and autonomous flight operations. Highly motivated to pursue further research and innovation in aerospace engineering combining with Machine Learning.",
    researchInterests: [
      "Aircraft Design",
      "Flight Dynamics",
      "CFD",
      "Machine Learning",
    ],
    achievements: [
      "Received a grant worth NRs.80000 awarded by Nepal government's National Disaster Risk Reduction and Management Authority (NDRRMA) for autonomous drone research (2022)",
    ],
  },
  experience: [
    {
      title: "Assistant Professor",
      company: "Thapathali Campus, Kathmandu",
      logo: tuLogo,
      date: "November 2024 - Present",
      roles: [
        "Lectures on Turbo Machines, Aircraft Design, Avionics and Flight Dynamics",
        "Researches on Aeroelasticity and Efficient Aerodynamic Structures",
        "Physics informed neural networks"
      ],
    },
    {
      title: "Mechanical Design Engineer",
      company: "Yatri Motorcycles, Kathmandu",
      logo: yatriLogo,
      date: "August 2024 - November 2024",
      roles: [
        "Design and development of mechanical components/systems",
        "Providing support to production and assembly during the production of prototypes",
        "Defining Bill of Materials (BOM) documents, writing technical and integration documents and test reports",
      ],
    },
    {
      title: "BIM Specialist (MEP)",
      company: "Veritacore Nepal Pvt. Ltd, Lalitpur",
      logo: veritaCore,
      date: "June 2024 - August 2024",
      roles: [
        "Develop detailed 3D models of MEP systems using BIM software (e.g., Revit, AutoCAD) from point cloud files and/or LiDAR scans.",
        "Ensure the quality of outputs created by other team members by conducting quality checks of Revit and CAD models.",
      ],
    },
    {
      title: "Assistant Professor (Part-Time)",
      company: "Thapathali Campus, Kathmandu",
      logo: tuLogo,
      date: "April 2024 - August 2024",
      roles: [
        "Teaching courses such as Turbo Machines, Aircraft Dynamics, Avionics, and Basic Aircraft and Airframe",
        "Supervise final year undergrad thesis",
      ],
    },
    {
      title: "Mechanical R&D Engineer",
      company: "Mach24Orbitals, Kathmandu",
      logo: mach24,
      date: "November 2023 - April 2024",
      roles: [
        "R&D on systems of rocket",
        " Hybrid propulsion R&D",
        "Launch vehicle lead for sub-orbital rocket",
        "Weight management and payload integration system",
      ],
    },
    {
      title: "BIM Modeler",
      company: "Enginagar Pvt. Ltd, Kathmandu",
      logo: engiNagar,
      date: "May 2023 - September 2023",
      roles: [
        "Created accurate and detailed 3D models of mechanical systems, including HVAC, plumbing, piping, and fire protection systems, using BIM software such as Revit or AutoCAD MEP.",
        "Utilized simulation tools to evaluate the performance of mechanical systems, such as analyzing the energy efficiency of HVAC system.",
        "Generated detailed drawings, diagrams, and documentation of mechanical systems based on the BIM model.",
      ],
    },
    {
      title: "Biomedical Engineer",
      company: "Biomed Nepal, Kathmandu",
      logo: biomed,
      date: "November 2019 - February 2020",
      roles: [
        "Maintenance and installation of medical equipments",
        "BOQ, estimation, specification and procurement document preparations",
      ],
    },
  ],
  education: [
    {
      title: "MSc Engineering in Mechanical Design and Manufacturing",
      university: "Tribhuvan University, Nepal",
      graduatedOn: "May 2023",
      dissertation:
        "“Design and Fabrication of Autonomous UAV for Analysis of Aeroelastic Oscillation“",
      dissertationLink:
        "https://drive.google.com/file/d/1lqf6-mTeu99jLVelggVU7umhpv1ZY4ts/view",
      grade: "First Division, 75.67%",
    },
    {
      title: "BE Engineering in Mechanical Engineering",
      university: "Tribhuvan University, Nepal",
      graduatedOn: "November 2019",
      grade: "First Division, 71.94%",
      dissertation:
        "“Design and Fabrication of Blended Wing Body Aircraft with VTOL Mechanism”",
      dissertationLink: "google.com",
    },
    {
      title:
        "Higher Secondary Education Board, Science stream (with Mathematics and Biology)",
      university: "Southwestern state college",
      graduatedOn: "July 2015",
      grade: "First Division, 73%",
    },
    {
      title: "School Leaving Certificate (SLC)",
      university: "Nepal Government Board",
      graduatedOn: "May 2014",
      grade: "First Division, 75.5%",
    },
  ],
  skills: [
    {
      title: "Programming",
      skills: ["Python", "Matlab"],
    },
    {
      title: "3D Modeling",
      skills: [
        "CATIA",
        "Solidworks",
        "Autodesk Inventor",
        "Autodesk Fusion 360",
      ],
    },
    {
      title: "Simulation",
      skills: ["ANSYS", "OpenFOAM", "FEMAP", "NASTRAN", "XFLR", "OpenVSP"],
    },
    {
      title: "Software",
      skills: ["Revit", "Naviswork", "Blender", "MS Office"],
    },
  ],
  research: [
    {
      title:
        "Design and Fabrication of Autonomous UAV for the inflight flutter analysis",
      year: "2021/2022",
      description: [
        "Accomplishment: Testing of autonomous UAV with pre-specified flight plan",
        "Application: Use of PID controller and Pixhawk flight controller to control surfaces for managing flight characteristics",
        "Skills: Aircraft design, composite materials, 3D modeling and CFD",
      ],
    },
    {
      title: "Design, Fabrication and Analysis of BWB Aircraft with VTOL",
      year: "2018/2019",
      description: [
        "Accomplishment: A manual control blended wing body(BWB) UAV capable of takeoff and land vertically",
        "Application: Application of aircraft dynamics and basic aircraft structure along with fluid mechanics",
        "Skills: 3D modeling and computational fluid dynamics, Electronics, Programming",
      ],
    },
  ],
  publications: [
    {
      title:
        "Bibek Dhungana; Sudip Bhattrai; Siddhartha Paudel. Aeroelastic analysis of an UAV wing using two-way closely coupled FSI model. ",
      year: "Submitted 2023 July",
      journal:
        "Journal of Fluid and Structures (Manuscript ID: YJFLS-D-23-00409)",
      link: "",
    },
    {
      title:
        "Sedhain, Bijaya Kumar; Bibek Dhungana; Siddhartha Paudel; et.al. Design and Analysis of Blended Wing Body Aircraft for Stability",
      year: "2023",
      journal:
        "Emerging Trends in Mechanical and Industrial Engineering: Select Proceedings of ICETMIE 2022, pp. 875-890. Singapore: Springer Nature Singapore, 2023.",
      link: "https://link.springer.com/chapter/10.1007/978-981-19-6945-4_66",
    },
    {
      title:
        "S. Paudel and B. Dhungana, “Design, Fabrication and Performance Evaluation of Mixed-Mode Solar Tunnel Dryer for Buffalo Meat by Forced Convection”",
      year: "July 2023",
      journal: "Himalayan J. Appl. Sci. Engin., vol. 4, no. 1, pp. 43–51",
      link: "https://nepjol.info/index.php/hijase/article/view/56869",
    },
    {
    title:
        "Pokhrel, K., Dhungana, B., Sedhain, S., Paudel, A., & Sundas, S. Finite Element Analysis and Performance Evaluation of Composite Leaf Spring for Lightweight Three Wheeler Vehicle. ",
      year: "July 2025",
      journal: "OODBODHAN, vol. 8, no. 1, pp. 74-81",
      link: "https://www.nepjol.info/index.php/oodbodhan/article/view/81249",
    },
  ],
  contact: [
    {
      title: "Email",
      link: "mailto:bibek.dhungana@yahoo.com",
      content: "bibek.dhungana@yahoo.com",
      icon: <Mail />,
    },
    {
      title: "Phone",
      link: "callto:9860293969",
      content: "9860293969",
      icon: <Smartphone />,
    },
  ],
  contactLinks: [
    {
      title: "LinkedIn",
      content: "https://www.linkedin.com/in/er-bibek-dhungana/",
      icon: <Linkedin />,
    },
    {
      title: "GitHub",
      content: "https://github.com/BibekDhungana",
      icon: <GithubIcon />,
    },
    {
      title: "Google Scholar",
      content:
        "https://scholar.google.com/citations?view_op=list_works&hl=id&user=oFNInWMAAAAJ",
      icon: <GoogleScholarIcon />,
    },
  ],
};
const {
  about,
  experience,
  education,
  skills,
  research,
  publications,
  contact,
  contactLinks,
  grabcadUrl,
  portfolioUrl,
  cv,
} = data;

export {
  about,
  experience,
  education,
  skills,
  research,
  publications,
  contact,
  contactLinks,
  grabcadUrl,
  portfolioUrl,
  cv,
};
