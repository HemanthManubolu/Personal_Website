export interface Profile {
  name: string;
  firstName: string;
  role: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  institution: string;
  degree: string;
  cgpa: string;
  validTill: string;
  dept: string;
  idNo: string;
  resumeSummary: string;
  secondarySummary: string;
  github: string;
  linkedin: string;
  leetcode: string;
  resumeUrl: string;
  bustPhotoUrl: string;
}

export interface NavItem {
  name: string;
  href: string;
  index: string;
}

export interface SkillItem {
  atomicNumber: number;
  symbol: string;
  name: string;
  family: "Languages" | "Frontend" | "Backend" | "Cloud & DevOps" | "Databases" | "AI & ML" | "Concepts";
  isBrand: boolean;
  logoKey: string;
  projects: string[];
  description: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  tech: string[];
  supportingTech?: string[];
  liveUrl?: string;
  githubUrl?: string;
  sourceNote?: string;
}

export interface CertificationItem {
  index: string;
  title: string;
  issuer: string;
  credentialDate?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  place: string;
  type: "experience" | "education";
  detail: string;
  tags?: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface AchievementItem {
  index: string;
  logoKey: string;
  brandGlow: string;
  label: string;
  caption: string;
  detail: string;
  value: number;
  suffix?: string;
  decimals?: number;
}

export const PROFILE: Profile = {
  name: "Hemanth Manubolu",
  firstName: "HEMANTH",
  role: "AI FullStack Developer.",
  email: "manuboluhemanth18@gmail.com",
  phone: "+91 76720 91433",
  phoneHref: "tel:+917672091433",
  location: "Amaravathi, AP, India",
  institution: "SRM University, Amaravathi, AP",
  degree: "B.Tech in Computer Science Engineering",
  cgpa: "7.52/10",
  validTill: "2026",
  dept: "Computer Science & Engineering",
  idNo: "SRM-CSE-2026",
  resumeSummary:
    "AI FullStack Developer with hands-on experience building AI-powered platforms, concurrency-safe distributed applications, and secure RESTful microservices. Passionate about engineering high-performance web systems with clean architecture.",
  secondarySummary:
    "Built and deployed AI-powered thumbnail generation platform using the MERN Stack, integrating the Gemini API and Cloudinary with sub-500ms protected endpoints.",
  github: "https://github.com/HemanthManubolu",
  linkedin: "https://www.linkedin.com/in/hemanth-manubolu/",
  leetcode: "https://leetcode.com/u/Hemanth_2606/",
  resumeUrl: "/resume.pdf",
  bustPhotoUrl: "/developer-photo.webp"
};

export const NAV: NavItem[] = [
  { name: "About", href: "#about", index: "01" },
  { name: "Skills", href: "#skills", index: "02" },
  { name: "Work", href: "#work", index: "03" },
  { name: "Experience", href: "#experience", index: "04" },
  { name: "Achievements", href: "#achievements", index: "05" },
  { name: "Contact", href: "#contact", index: "06" }
];

export const SKILL_GROUPS: {
  family: SkillItem["family"];
  label: string;
}[] = [
  { family: "Languages", label: "Languages" },
  { family: "Frontend", label: "Frontend" },
  { family: "Backend", label: "Backend" },
  { family: "Cloud & DevOps", label: "Cloud & DevOps" },
  { family: "Databases", label: "Databases" },
  { family: "AI & ML", label: "AI & ML" },
  { family: "Concepts", label: "Core Concepts" }
];

export const SKILLS: SkillItem[] = [
  // Languages
  { atomicNumber: 1, symbol: "Py", name: "Python", family: "Languages", isBrand: true, logoKey: "python", projects: ["Project360", "Edunet", "AI Analytics"], description: "Core language for backend scripting, AI algorithms, data manipulation, and automation." },
  { atomicNumber: 2, symbol: "Cp", name: "C++", family: "Languages", isBrand: true, logoKey: "cplusplus", projects: ["LeetCode", "Core Systems"], description: "High-performance systems programming, object-oriented design, and algorithmic problem solving." },
  { atomicNumber: 3, symbol: "Js", name: "JavaScript", family: "Languages", isBrand: true, logoKey: "javascript", projects: ["Project360", "SocialPilot AI", "Drivea", "Edunet"], description: "Modern ES6+ asynchronous web programming across client and server environments." },
  { atomicNumber: 4, symbol: "Ts", name: "TypeScript", family: "Languages", isBrand: true, logoKey: "typescript", projects: ["Portfolio"], description: "Strict static typing, interface contracts, and scalable full-stack application development." },

  // Frontend
  { atomicNumber: 5, symbol: "Re", name: "React.js", family: "Frontend", isBrand: true, logoKey: "react", projects: ["Project360", "SocialPilot AI", "Drivea", "Edunet"], description: "Component-driven user interfaces, hooks, state management, and real-time client reactivity." },
  { atomicNumber: 6, symbol: "Nx", name: "Next.js", family: "Frontend", isBrand: true, logoKey: "nextjs", projects: ["Portfolio"], description: "Production React framework with App Router, SSR, Server Components, and optimized rendering." },
  { atomicNumber: 7, symbol: "Tw", name: "Tailwind CSS", family: "Frontend", isBrand: true, logoKey: "tailwindcss", projects: ["Drivea", "Portfolio"], description: "Utility-first responsive design system, custom design tokens, and fluid layout typography." },
  { atomicNumber: 8, symbol: "Ht", name: "HTML5", family: "Frontend", isBrand: true, logoKey: "html5", projects: ["Project360", "SocialPilot AI", "Drivea"], description: "Semantic web architecture, accessible DOM hierarchy, and cross-browser markup." },
  { atomicNumber: 9, symbol: "Cs", name: "CSS3", family: "Frontend", isBrand: true, logoKey: "css3", projects: ["Project360", "SocialPilot AI", "Drivea"], description: "Modern CSS grid, flexbox, hardware-accelerated animations, and responsive viewports." },

  // Backend
  { atomicNumber: 10, symbol: "Fa", name: "FastAPI", family: "Backend", isBrand: true, logoKey: "fastapi", projects: ["Project360", "AI Services"], description: "Modern asynchronous Python web framework for high-throughput REST APIs and AI endpoints." },
  { atomicNumber: 11, symbol: "Fl", name: "Flask", family: "Backend", isBrand: true, logoKey: "flask", projects: ["Microservices"], description: "Lightweight WSGI Python framework for modular backend endpoints and prototyping." },
  { atomicNumber: 12, symbol: "Nd", name: "Node.js", family: "Backend", isBrand: true, logoKey: "nodejs", projects: ["SocialPilot AI", "Drivea"], description: "Event-driven asynchronous JavaScript runtime powering distributed backend services." },
  { atomicNumber: 13, symbol: "Ex", name: "Express.js", family: "Backend", isBrand: true, logoKey: "express", projects: ["SocialPilot AI", "Drivea"], description: "Minimalist server framework for RESTful routing, middleware pipelines, and error handling." },
  { atomicNumber: 14, symbol: "Ra", name: "REST APIs", family: "Backend", isBrand: false, logoKey: "api", projects: ["Project360", "SocialPilot AI", "Drivea", "Edunet"], description: "Standardized HTTP API design with status codes, payload contracts, and sub-500ms latency." },

  // Cloud & DevOps
  { atomicNumber: 15, symbol: "Ec", name: "AWS EC2", family: "Cloud & DevOps", isBrand: true, logoKey: "aws", projects: ["Cloud Deployments"], description: "Elastic compute cloud instances for hosting backend web services and background workers." },
  { atomicNumber: 16, symbol: "S3", name: "AWS S3", family: "Cloud & DevOps", isBrand: true, logoKey: "awss3", projects: ["Drivea"], description: "Scalable object storage utilizing presigned URLs for secure upload, download, and storage." },
  { atomicNumber: 17, symbol: "Im", name: "AWS IAM", family: "Cloud & DevOps", isBrand: true, logoKey: "aws", projects: ["Drivea"], description: "Identity and Access Management policies ensuring least-privilege security for cloud resources." },
  { atomicNumber: 18, symbol: "Lm", name: "AWS Lambda", family: "Cloud & DevOps", isBrand: true, logoKey: "aws", projects: ["Serverless Tasks"], description: "Event-driven serverless compute execution for asynchronous file and media pipelines." },
  { atomicNumber: 19, symbol: "Rd", name: "AWS RDS", family: "Cloud & DevOps", isBrand: true, logoKey: "aws", projects: ["Drivea"], description: "Managed relational database services configured for reliable PostgreSQL deployments." },
  { atomicNumber: 20, symbol: "Vp", name: "AWS VPC", family: "Cloud & DevOps", isBrand: true, logoKey: "aws", projects: ["Cloud Network"], description: "Isolated virtual private cloud networking with subnet segregation and secure gateways." },
  { atomicNumber: 21, symbol: "Gt", name: "Git", family: "Cloud & DevOps", isBrand: true, logoKey: "git", projects: ["All Projects"], description: "Distributed version control system for atomic commits, branching, and team collaboration." },
  { atomicNumber: 22, symbol: "Gh", name: "GitHub", family: "Cloud & DevOps", isBrand: true, logoKey: "github", projects: ["All Projects"], description: "Remote repository hosting, code reviews, issue tracking, and automated CI/CD workflows." },
  { atomicNumber: 23, symbol: "Vc", name: "Vercel", family: "Cloud & DevOps", isBrand: true, logoKey: "vercel", projects: ["Project360", "Edunet", "Portfolio"], description: "Global edge deployment platform providing automated builds and preview environments." },

  // Databases
  { atomicNumber: 24, symbol: "Mg", name: "MongoDB", family: "Databases", isBrand: true, logoKey: "mongodb", projects: ["SocialPilot AI", "Edunet"], description: "NoSQL document database with indexing, aggregation pipelines, and flexible document models." },
  { atomicNumber: 25, symbol: "Sq", name: "SQL", family: "Databases", isBrand: false, logoKey: "sql", projects: ["Project360", "Drivea", "Database Labs"], description: "Structured query language for relational data integrity, joins, transactions, and indexing." },
  { atomicNumber: 26, symbol: "Pg", name: "PostgreSQL", family: "Databases", isBrand: true, logoKey: "postgresql", projects: ["Project360", "Drivea"], description: "Robust ACID-compliant relational database engine supporting complex schema relationships." },
  { atomicNumber: 27, symbol: "My", name: "MySQL", family: "Databases", isBrand: true, logoKey: "mysql", projects: ["Relational Systems"], description: "High-performance relational database management system with transaction isolation." },

  // AI & ML
  { atomicNumber: 28, symbol: "Pd", name: "Pandas", family: "AI & ML", isBrand: true, logoKey: "pandas", projects: ["Data Analytics"], description: "High-performance data structures and dataframe manipulation tools for Python." },
  { atomicNumber: 29, symbol: "Np", name: "NumPy", family: "AI & ML", isBrand: true, logoKey: "numpy", projects: ["Video Pipeline", "Data Science"], description: "Vectorized numerical computing, multidimensional arrays, and mathematical transformations." },
  { atomicNumber: 30, symbol: "Lc", name: "LangChain", family: "AI & ML", isBrand: true, logoKey: "langchain", projects: ["Agentic AI"], description: "Framework for composable LLM application chains, retrieval pipelines, and agent reasoning." },
  { atomicNumber: 31, symbol: "Cd", name: "ChromaDB", family: "AI & ML", isBrand: true, logoKey: "chromadb", projects: ["RAG Systems"], description: "Open-source embedding database for vector similarity search and context retrieval." },
  { atomicNumber: 32, symbol: "Ll", name: "LLMs", family: "AI & ML", isBrand: false, logoKey: "ai", projects: ["SocialPilot AI", "Edunet"], description: "Large Language Models prompting, structured schema outputs, and task generation." },
  { atomicNumber: 33, symbol: "Rg", name: "RAG", family: "AI & ML", isBrand: false, logoKey: "rag", projects: ["Knowledge Retrieval"], description: "Retrieval-Augmented Generation grounding model responses on external domain corpora." },
  { atomicNumber: 34, symbol: "Ga", name: "GenAI", family: "AI & ML", isBrand: false, logoKey: "genai", projects: ["SocialPilot AI", "Edunet"], description: "Generative AI implementations using Gemini API and Leonardo AI for automated content." },
  { atomicNumber: 35, symbol: "Aa", name: "Agentic AI", family: "AI & ML", isBrand: false, logoKey: "agentic", projects: ["Oracle Certification"], description: "Autonomous multi-step reasoning agents that execute tools and evaluate execution goals." },

  // Concepts
  { atomicNumber: 36, symbol: "Jw", name: "JWT Auth", family: "Concepts", isBrand: false, logoKey: "jwt", projects: ["Project360", "SocialPilot AI", "Drivea", "Edunet"], description: "JSON Web Token stateless authentication with secure HTTP-only cookies and protected routes." },
  { atomicNumber: 37, symbol: "Op", name: "OOP", family: "Concepts", isBrand: false, logoKey: "oop", projects: ["Project360", "Drivea"], description: "Object-Oriented Programming paradigms: encapsulation, inheritance, polymorphism, and modularity." },
  { atomicNumber: 38, symbol: "Db", name: "DBMS", family: "Concepts", isBrand: false, logoKey: "dbms", projects: ["Project360", "Drivea"], description: "Database Management Systems: ACID transactions, indexing, normalization, and concurrency." },
  { atomicNumber: 39, symbol: "Os", name: "Operating Systems", family: "Concepts", isBrand: false, logoKey: "os", projects: ["Systems Foundations"], description: "Process scheduling, thread concurrency, memory management, and file system primitives." },
  { atomicNumber: 40, symbol: "Sd", name: "Software Design", family: "Concepts", isBrand: false, logoKey: "design", projects: ["All Projects"], description: "SOLID principles, modular decoupling, DRY patterns, and clean architecture standards." }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "project360",
    index: "01",
    title: "Project360",
    kicker: "Enterprise Software Engineering",
    description:
      "Full-stack enterprise project management system for project planning, resource allocation, task progress approval, financial management and real-time project insights through three-tier role-based access control.",
    features: [
      "100+ RESTful APIs on a 22-table PostgreSQL schema with FastAPI & SQLAlchemy",
      "Three-tier RBAC for General Managers, Project Managers and Team Members",
      "JWT authentication, Argon2id password hashing and secure refresh tokens",
      "Resource allocation, progress approval, budget tracking, personnel costing and automated risk analysis",
      "Interactive dashboards, dependency graphs and Gantt charts with Recharts & React Flow",
      "Automated backend, frontend and E2E testing with Pytest, Vitest and Playwright"
    ],
    tech: ["React.js", "Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "JWT", "Recharts", "React Flow"],
    supportingTech: ["Alembic", "Argon2id", "Pytest", "Vitest", "Playwright", "Vercel", "Render", "Neon PostgreSQL", "Mailjet API"],
    liveUrl: "https://project360-two.vercel.app/",
    sourceNote: "Source available on request"
  },
  {
    id: "drivea",
    index: "02",
    title: "Drivea",
    kicker: "Cloud Storage Platform",
    description:
      "Full-stack cloud file storage platform featuring AWS S3 presigned URLs, nested folders, and expiring token-based public share links.",
    features: [
      "AWS S3 integration with presigned URLs for secure upload & low-latency access",
      "Nested folder hierarchy, file movement, soft deletion, and instant restore",
      "Secure expiring public share links with cryptographic token validation",
      "Secure JWT authentication with HTTP-only cookies and protected REST APIs",
      "Ownership-based authorization ensuring zero cross-tenant access",
      "PostgreSQL relational schema ensuring consistent ACID file metadata"
    ],
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "AWS S3", "JWT", "REST APIs"],
    liveUrl: "https://drivea-full-stack-file-storage-platform-1.onrender.com/",
    githubUrl: "https://github.com/HemanthManubolu/Drivea-Full-Stack-File-Storage-Platform"
  },
  {
    id: "socialpilot-ai",
    index: "03",
    title: "SocialPilot AI",
    kicker: "AI-Powered Automation",
    description:
      "Full-stack social media automation platform supporting 5+ social platforms with scheduled publishing workflows and AI image generation.",
    features: [
      "Multi-platform integration supporting 5+ social networks in one dashboard",
      "Automated post scheduling and publishing workflows using Node-Cron",
      "Leonardo AI integration for AI-powered automated image generation",
      "Cloudinary storage pipeline optimizing 500+ uploaded media assets",
      "Responsive analytics dashboard for streamlined multi-account control",
      "Secure RESTful APIs for authentication, media handling, and scheduled jobs"
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Node-Cron", "Leonardo AI", "Cloudinary"],
    liveUrl: "https://social-media-automation-project-source-mdoi.onrender.com/",
    githubUrl: "https://github.com/HemanthManubolu/SocialPilot-AI"
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    index: "01",
    title: "MongoDB Associate Developer",
    issuer: "MONGODB",
    credentialDate: "Certified"
  },
  {
    index: "02",
    title: "Foundations Associate Agentic AI",
    issuer: "ORACLE",
    credentialDate: "Certified"
  }
];

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    year: "2022 — 2026",
    title: "B.Tech in Computer Science Engineering",
    place: "SRM University, Amaravathi, AP",
    type: "education",
    detail:
      "CGPA: 7.52/10. Rigorous coursework covering Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Distributed Software Design Principles.",
    tags: ["SRM University", "CGPA 7.52", "B.Tech CSE"]
  },
  {
    year: "Jun 2025 — Dec 2025",
    title: "AI FullStack Intern",
    place: "Edunet",
    type: "experience",
    detail:
      "Built and deployed an AI-powered thumbnail generation platform using the MERN Stack, integrating the Gemini API and Cloudinary. Designed 5 secure RESTful APIs with JWT authentication, achieving 100% protected endpoints and sub-500ms response times. Collaborated in an Agile team with Git and Postman testing.",
    tags: ["MERN Stack", "Gemini API", "Cloudinary", "JWT", "Agile", "Postman"],
    liveUrl: "https://ai-thumbnail-generator-client-xi.vercel.app/",
    githubUrl: "https://github.com/HemanthManubolu/AI-Thumbnail-Generator"
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: "01 / 06",
    logoKey: "leetcode",
    brandGlow: "rgba(255, 161, 22, 0.18)",
    label: "Problems Solved",
    caption: "LeetCode",
    detail: "116 Easy · 115 Medium · 5 Hard problems solved (Hemanth_2606)",
    value: 236,
    suffix: "+"
  },
  {
    index: "02 / 06",
    logoKey: "api",
    brandGlow: "rgba(13, 13, 13, 0.12)",
    label: "Protected Endpoints",
    caption: "Edunet AI FullStack",
    detail: "100% secured routes with JWT authentication & sub-500ms latency",
    value: 100,
    suffix: "%"
  },
  {
    index: "03 / 06",
    logoKey: "cloudinary",
    brandGlow: "rgba(52, 72, 197, 0.18)",
    label: "Media Uploads Scaled",
    caption: "SocialPilot AI",
    detail: "Cloudinary pipeline handling Leonardo AI media assets",
    value: 500,
    suffix: "+"
  },
  {
    index: "04 / 06",
    logoKey: "fastapi",
    brandGlow: "rgba(0, 150, 136, 0.18)",
    label: "RESTful API Architecture",
    caption: "Project360",
    detail: "API operations powering projects, allocations, approvals and workflows",
    value: 100,
    suffix: "+"
  },
  {
    index: "05 / 06",
    logoKey: "postgresql",
    brandGlow: "rgba(65, 105, 225, 0.18)",
    label: "Relational Database Design",
    caption: "Project360",
    detail: "Tables modelling employees, projects, finances and business workflows",
    value: 22
  },
  {
    index: "06 / 06",
    logoKey: "grad",
    brandGlow: "rgba(13, 13, 13, 0.12)",
    label: "Academic Score",
    caption: "SRM University",
    detail: "B.Tech Computer Science Engineering cumulative CGPA",
    value: 7.52,
    suffix: "/10",
    decimals: 2
  }
];
