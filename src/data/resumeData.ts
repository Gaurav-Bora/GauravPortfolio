export interface Experience {
  role: string;
  company: string;
  client?: string;
  duration: string;
  description: string[];
  skills: string[];
  accentColor: 'teal' | 'blue' | 'green';
}

export interface Project {
  title: string;
  tagline: string;
  type: string;
  description: string[];
  technologies: string[];
  highlights: string[];
  accentColor: 'teal' | 'blue' | 'green';
  demoUrl?: string;
  codeUrl?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
  accentColor: 'teal' | 'blue' | 'green';
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  grade?: string;
}

export interface Achievement {
  title: string;
  issuer: string;
  details: string;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    title: string;
    experienceYears: string;
    location: string;
    email: string;
    githubUrl: string;
    linkedinUrl: string;
  };
  experiences: Experience[];
  projects: Project[];
  skills: SkillCategory[];
  education: Education[];
  achievements: Achievement[];
}

export const resumeData: ResumeData = {
  personalInfo: {
    name: "Gaurav Bora",
    title: "Java Full-Stack Developer",
    experienceYears: "2+",
    location: "Nerul West, Navi Mumbai",
    email: "gauravbora311@gmail.com",
    githubUrl: "https://github.com/Gaurav-Bora", // Placeholder fallback or user's exact profile if known
    linkedinUrl: "https://www.linkedin.com/in/gaurav-bora311/", // Placeholder fallback or user's exact profile if known
  },
  experiences: [
    {
      role: "Software Engineer",
      company: "Planet Ecom Solutions → Creant Technologies",
      client: "Indian Oil Corporation (IOCL), Bandra",
      duration: "July 2024 – Present",
      description: [
        "Own and manage the end-to-end Software Development Life Cycle (SDLC) for high-impact applications deployed across one of India's largest Public Sector Undertakings (PSUs).",
        "Architect and implement RESTful Microservices using Java & Spring Boot, securing endpoints with JWT & Role-Based Access Control (RBAC).",
        "Collaborate with cross-functional teams to design, test, deploy, and maintain mission-critical tools used by thousands of employees and external vendors."
      ],
      skills: ["Java", "Spring Boot", "Microservices", "Spring Security", "ReactJS", "PWA", "Oracle", "Git"],
      accentColor: "teal"
    },
    {
      role: "Web Developer Intern",
      company: "Codeferry Technology",
      duration: "Dec 2023 – Mar 2024",
      description: [
        "Assisted in crafting modular and responsive frontend interfaces using HTML5, CSS3, JavaScript, and React.",
        "Collaborated with backend engineers to integrate APIs and improve data rendering performance in dashboard applications.",
        "Debugged legacy codebases, optimized page loading speeds by 20%, and resolved responsive design alignment bugs."
      ],
      skills: ["ReactJS", "JavaScript", "HTML5", "CSS3", "API Integration", "Git"],
      accentColor: "blue"
    }
  ],
  projects: [
    {
      title: "IOCL-AI-GPT",
      tagline: "Internal AI Knowledge Assistant (PWA)",
      type: "Internal Application",
      description: [
        "A secure Progressive Web Application (PWA) designed for IOCL staff to query internal documents, manuals, and databases.",
        "Utilizes a robust microservice architecture built with Spring Boot and Spring Security for secure internal access control."
      ],
      technologies: ["Spring Boot", "Microservices", "React PWA", "JWT/RBAC", "PostgreSQL"],
      highlights: [
        "Complete ownership of PWA setup and frontend routing",
        "Optimized client-side state for offline accessibility support",
        "Robust JWT verification and authorization scopes"
      ],
      accentColor: "teal"
    },
    {
      title: "Gatepass Visitor Management",
      tagline: "Pan-India Automated Visitor Tracking",
      type: "Enterprise Application",
      description: [
        "An automated guest registration, validation, and check-in system deployed across all pan-India IOCL corporate offices.",
        "Integrates dynamic QR code generation for digital badges and stores uploaded documents securely on AWS S3."
      ],
      technologies: ["Java", "Spring Boot", "ReactJS", "AWS S3", "QR Generator", "MySQL"],
      highlights: [
        "Deployed enterprise-wide across 100+ IOCL regional offices",
        "Automated QR code delivery via SMS/Email templates",
        "Direct AWS S3 file hosting integration for identity documents"
      ],
      accentColor: "blue"
    },
    {
      title: "Quarters Complaint Management",
      tagline: "PWA for IOCL Residential Quarters",
      type: "Community PWA",
      description: [
        "A localized complaints reporting and tracking tool tailored for the residents of IOCL officer quarters.",
        "Enables instant reporting, tracking of vendor assignments, and feedback logging."
      ],
      technologies: ["ReactJS", "Spring Boot", "OTP Verification", "PWA", "Hibernate/JPA"],
      highlights: [
        "Secured vendor check-ins via OTP authentication",
        "PWA notification badges for real-time ticket status updates",
        "Automated ticket assignment based on vendor categories"
      ],
      accentColor: "green"
    },
    {
      title: "Eximcomm",
      tagline: "Vessel Tracking & Logistics Dashboard",
      type: "Logistics Application",
      description: [
        "An import/export tracking dashboard designed to monitor maritime vessels, cargo status, and custom approvals.",
        "Utilizes Apache Struts 2 framework integrated with enterprise Oracle Database tables."
      ],
      technologies: ["Java", "Struts 2", "Oracle DB", "JSP", "SQL Developer"],
      highlights: [
        "High-performance PL/SQL stored procedures for vessel tracking telemetry",
        "Custom charts for port load analysis and shipping transit durations",
        "Maintained legacy reliability for critical logistics workflows"
      ],
      accentColor: "teal"
    }
  ],
  skills: [
    {
      category: "Core & Backend",
      skills: ["Java", "Spring Boot", "Microservices", "Spring Security (JWT/RBAC)", "Hibernate/JPA", "SQL / PL-SQL"],
      accentColor: "teal"
    },
    {
      category: "Frontend",
      skills: ["ReactJS", "TypeScript", "JavaScript", "Dart", "Flutter", "Progressive Web Apps (PWA)", "Tailwind CSS", "HTML5 & CSS3"],
      accentColor: "blue"
    },
    {
      category: "Databases & Tools",
      skills: ["MySQL", "PostgreSQL", "Oracle DB", "Git / GitHub", "AWS S3", "Docker", "Postman", "Vite"],
      accentColor: "green"
    }
  ],
  education: [
    {
      degree: "Post Graduate Diploma in Mobile Computing (PG-DMC)",
      institution: "C-DAC, Pune",
      year: "2023",
      grade: "A Grade"
    },
    {
      degree: "Master of Science in Mathematics (M.Sc. Maths)",
      institution: "MIT World Peace University (MIT-WPU), Pune",
      year: "2022",
      grade: "First Class with Distinction"
    }
  ],
  achievements: [
    {
      title: "Flutter Developer Certification",
      issuer: "Udemy",
      details: "Comprehensive certification covering state management (Provider/Bloc), custom animations, and API consumption in Dart/Flutter."
    },
    {
      title: "NCC National Level 'C' Certificate",
      issuer: "Indian Army Wing (National Cadet Corps)",
      details: "Earned B & C level certifications, exemplifying leadership, self-discipline, and dedication in field exercises and national integration camps."
    }
  ]
};
