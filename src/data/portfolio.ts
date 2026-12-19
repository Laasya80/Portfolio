/**
 * All portfolio content lives here. Edit this file to update the site.
 * Optional fields (links, images, resume) appear on the page once filled in.
 */

export const profile = {
  name: "Laasya Shanmukhi Sai Kanneganti",
  shortName: "Laasya",
  logo: "LSK",
  roles: [
    "Aspiring Software Engineer",
    "AI & RAG Developer",
    "Full-Stack Developer",
  ],
  tagline: "Turning complex problems into intelligent, scalable digital solutions.",
  description:
    "I'm passionate about artificial intelligence, full-stack development, and building impactful applications that solve real-world problems.",
  about: [
    "I am a Computer Science and Engineering undergraduate at Malla Reddy Engineering College for Women, Hyderabad, with a strong foundation in Python, Data Structures and Algorithms, Object-Oriented Programming, and full-stack web development.",
    "My interests include Generative AI, Retrieval-Augmented Generation, intelligent applications, databases, and building scalable software solutions. I enjoy learning new technologies and transforming ideas into meaningful real-world projects.",
  ],
  email: "laasyashanmukhisaik@gmail.com",
  github: "https://github.com/Laasya80",
  linkedin: "https://www.linkedin.com/in/laasya-shanmukhi-sai-kanneganti-66a3972b9",
  location: "Hyderabad, Telangana, India",
  /** URL of the resume PDF. Set to null to hide the download until a PDF is added. */
  resumeUrl: "/Laasya_Kanneganti_Resume.pdf" as string | null,
  /** URL of the portrait photo. Set to null to show the monogram frame instead. */
  portraitUrl: "/portrait.jpg" as string | null,
};

export const stats = [
  { value: 8.2, decimals: 1, suffix: "/10", label: "CGPA" },
  { value: 2, decimals: 0, suffix: "", label: "Featured Projects" },
  { value: 1, decimals: 0, suffix: "", label: "AI Internship" },
  { value: 8, decimals: 0, suffix: "", label: "Certifications" },
] as const;

export type SkillIconKey =
  | "python"
  | "java"
  | "javascript"
  | "typescript"
  | "sql"
  | "dsa"
  | "oop"
  | "html"
  | "css"
  | "nextjs"
  | "tailwind"
  | "flask"
  | "rest"
  | "genai"
  | "llm"
  | "rag"
  | "embeddings"
  | "semantic"
  | "hybrid"
  | "mysql"
  | "postgresql"
  | "supabase"
  | "pgvector"
  | "git"
  | "github"
  | "vscode";

export type SkillCategory = {
  title: string;
  blurb: string;
  skills: { name: string; icon: SkillIconKey }[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    blurb: "The languages I write and think in.",
    skills: [
      { name: "Python", icon: "python" },
      { name: "Java (Basics)", icon: "java" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "SQL", icon: "sql" },
    ],
  },
  {
    title: "Artificial Intelligence",
    blurb: "Grounded, retrieval-driven AI applications.",
    skills: [
      { name: "Generative AI", icon: "genai" },
      { name: "LLM APIs", icon: "llm" },
      { name: "Retrieval-Augmented Generation", icon: "rag" },
      { name: "Embeddings", icon: "embeddings" },
      { name: "Semantic Search", icon: "semantic" },
      { name: "Hybrid Search", icon: "hybrid" },
    ],
  },
  {
    title: "Web Development",
    blurb: "Interfaces and APIs, end to end.",
    skills: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Flask", icon: "flask" },
      { name: "REST APIs", icon: "rest" },
    ],
  },
  {
    title: "Databases",
    blurb: "Relational and vector storage.",
    skills: [
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Supabase", icon: "supabase" },
      { name: "pgvector", icon: "pgvector" },
    ],
  },
  {
    title: "Computer Science Fundamentals",
    blurb: "The foundation under everything else.",
    skills: [
      { name: "Data Structures & Algorithms", icon: "dsa" },
      { name: "Object-Oriented Programming", icon: "oop" },
    ],
  },
  {
    title: "Developer Tools",
    blurb: "My everyday workbench.",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "vscode" },
    ],
  },
];

export type Project = {
  id: "uniregbot" | "timetable";
  index: string;
  name: string;
  subtitle: string;
  duration: string;
  description: string;
  highlightsTitle: string;
  highlights: string[];
  metrics?: { value: string; label: string }[];
  stack: string[];
  /** Only real links. Buttons appear when a URL is set. */
  links: { project?: string; github?: string; demo?: string };
};

export const projects: Project[] = [
  {
    id: "uniregbot",
    index: "01",
    name: "UniRegBot",
    subtitle: "AI-Powered University Regulations Assistant",
    duration: "July 2026 – September 2026",
    description:
      "A multi-role RAG application designed to provide students and faculty with accurate, source-grounded answers from university regulations, examination rules, and academic policy documents.",
    highlightsTitle: "Key features",
    highlights: [
      "AI-powered question answering",
      "PDF extraction and intelligent document chunking",
      "Embeddings and hybrid retrieval",
      "Page-level source citations",
      "Student, Faculty, and Admin portals",
      "Role-based authentication",
      "Persistent chat history",
      "Regulation comparison and document management",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "pgvector", "RAG", "LLM APIs"],
    links: {
      github: "https://github.com/Laasya80/UniRegBot",
      demo: "https://uniregbot-laasya.netlify.app/",
    },
  },
  {
    id: "timetable",
    index: "02",
    name: "Automated Timetable Generator",
    subtitle: "Academic scheduling, automated",
    duration: "February 2026 – April 2026",
    description:
      "A web-based academic scheduling system that automates timetable creation, detects scheduling conflicts, and ensures efficient allocation of faculty, classrooms, subjects, and time slots.",
    highlightsTitle: "Key highlights",
    highlights: [
      "Automated timetable scheduling",
      "Teacher and classroom conflict detection",
      "Balanced faculty workloads",
    ],
    stack: ["Python", "Flask", "MySQL", "HTML", "CSS"],
    links: {
      github: "https://github.com/Laasya80/Automated-Timetable-Generator",
      demo: "https://laasya80-timetable-studio.onrender.com",
    },
  },
];

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  points: string[];
  certificateUrl?: string;
  certificateFilename?: string;
  verifyUrl?: string;
  verifyCode?: string;
};

export const experience: ExperienceItem[] = [
  {
    company: "Swecha – IIIT Hyderabad (VISWAM.AI Internship)",
    role: "AI-Powered Voice Avatar Development",
    period: "June 29, 2025 – July 27, 2025",
    points: [
      "Completed assigned learning modules focused on language model development and corpus preparation.",
      "Collected and structured text corpus data according to the prescribed dataset format.",
      "Prepared and uploaded datasets for custom language model training.",
      "Worked on training the model using the collected corpus and developing a voice-avatar system.",
      "Evaluated language model performance using Perplexity.",
      "Managed project deliverables and code submissions through GitLab.",
    ],
    certificateUrl: "/VISWAM_AI_Internship_Certificate.pdf",
    certificateFilename: "VISWAM_AI_Internship_Certificate.pdf",
    verifyUrl: "https://learning.swecha.org/mod/customcert/verify_certificate.php",
    verifyCode: "d9wKjoEc7A",
  },
];

export const education = [
  {
    school: "Malla Reddy Engineering College for Women",
    detail: "B.Tech in Computer Science and Engineering",
    period: "2023–2027",
    score: "CGPA: 8.2/10",
  },
  {
    school: "Narayana Junior College",
    detail: "Senior Secondary",
    period: "2021–2023",
    score: "88%",
  },
  {
    school: "Vijays Vibgyor International School",
    detail: "Secondary School",
    period: "2015–2020",
    score: "CGPA: 10/10",
  },
];

export type Achievement = {
  kind: "Research" | "Hackathon" | "Community";
  title: string;
  body: string;
  certificateUrl?: string;
  certificateFilename?: string;
};

export const achievements: Achievement[] = [
  {
    kind: "Research",
    title: "Research paper presented at ICDCA 2026",
    body: "Presented the research paper “An Enhanced Deep Learning Framework for Real-Time Object Detection and Waste Classification Using YOLOv8 & ViT” at ICDCA 2026, organized by KSSEM, Karnataka.",
    certificateUrl: "/icdca-2026-certificate.jpg",
    certificateFilename: "ICDCA_2026_Certificate.jpg",
  },
  {
    kind: "Hackathon",
    title: "Top 1,000 at Hack With Hyderabad",
    body: "Ranked among the top 1,000 of over 3,000 participating teams at Hack With Hyderabad.",
    certificateUrl: "/hack-with-hyderabad-certificate.jpg",
    certificateFilename: "Hack_With_Hyderabad_Certificate.jpg",
  },
  {
    kind: "Community",
    title: "Tech Team, Hidden Hours",
    body: "Tech Team member at the Hidden Hours event, presented by Curious, contributing to technical execution and operations.",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  platform: string;
  date?: string;
  certId?: string;
  /** Add a certificate image URL, PDF URL, and/or verification link when available. */
  imageUrl?: string;
  pdfUrl?: string;
  pdfFilename?: string;
  verifyUrl?: string;
};

export const certifications: Certification[] = [
  {
    title: "Go for Gold Contest — Gold Level",
    issuer: "Accenture",
    platform: "iAspire",
    date: "Dec 2025",
    pdfUrl: "/certificates/accenture-go-for-gold.pdf",
    pdfFilename: "Accenture_Go_for_Gold_Certificate.pdf",
  },
  {
    title: "Microsoft BUILD Localhost 2026",
    issuer: "Microsoft",
    platform: "AI Innovators Hub",
    date: "Jun 2026",
    pdfUrl: "/certificates/microsoft-build-localhost-2026.pdf",
    pdfFilename: "Microsoft_BUILD_Localhost_2026_Certificate.pdf",
  },
  {
    title: "Technoverse Hackathon 2026",
    issuer: "Cognizant",
    platform: "Superset",
    date: "2026",
    certId: "SUPERSET-618BE-7A010",
    pdfUrl: "/certificates/cognizant-technoverse-2026.pdf",
    pdfFilename: "Cognizant_Technoverse_2026_Certificate.pdf",
  },
  {
    title: "Python Essentials 1",
    issuer: "Cisco",
    platform: "Cisco Networking Academy",
    date: "Jun 2026",
    certId: "9b1a5c54-aa1f-49f6-9159-856107050354",
    pdfUrl: "/certificates/cisco-python-essentials-1.pdf",
    pdfFilename: "Cisco_Python_Essentials_1_Certificate.pdf",
  },
  {
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata Group",
    platform: "Forage",
    date: "May 2026",
    certId: "n5B9GEQXeoj8jCSzp",
    pdfUrl: "/certificates/tata-genai-data-analytics.pdf",
    pdfFilename: "Tata_GenAI_Data_Analytics_Certificate.pdf",
  },
  {
    title: "Solutions Architecture Job Simulation",
    issuer: "AWS",
    platform: "Forage",
    date: "Jul 2025",
    certId: "S4KxTmDHZZwfP2n8q",
    pdfUrl: "/certificates/aws-solutions-architecture.pdf",
    pdfFilename: "AWS_Solutions_Architecture_Certificate.pdf",
  },
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "IBM",
    platform: "IBM SkillsBuild",
    date: "Dec 2025",
    certId: "ALM-COURSE_4058918",
    pdfUrl: "/certificates/ibm-intro-ai.pdf",
    pdfFilename: "IBM_Intro_to_AI_Certificate.pdf",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    platform: "Forage",
    date: "Jul 2025",
  },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;
