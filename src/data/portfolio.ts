/* ============================================
   RAFIQUL ISLAM RAJ — DEVELOPER PORTFOLIO
   Portfolio Data Configuration
   ============================================ */

// ============================================
// 1. TYPE DEFINITIONS
// ============================================

export interface ProjectItem {
  id: string;
  slug: string;
  code: string;
  title: string;
  role: string;
  badge: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  architecture: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface StackLayer {
  layerNo: string;
  title: string;
  subtitle: string;
  tools: string[];
  usedIn: string;
}

export interface ProofItem {
  tag: string;
  title: string;
  detail: string;
  outcome: string;
}

export interface ServiceItem {
  code: string;
  title: string;
  description: string;
  proof: string;
}

export interface Chapter {
  id: string;
  num: string;
  label: string;
}

export interface PortfolioData {
  volume: string;
  name: string;
  shortName: string;
  location: string;
  availability: string;
  headlineTop: string;
  headlineItalic: string;
  subcopy: string;
  email: string;
  marqueeItems: string[];
  chapters: Chapter[];
  projects: ProjectItem[];
  stackLayers: StackLayer[];
  proofItems: ProofItem[];
  services: ServiceItem[];
}

// ============================================
// 2. MAIN PORTFOLIO DATA
// ============================================

export const PORTFOLIO_DATA: PortfolioData = {

  // ------------------------------------------
  // PERSONAL INFORMATION
  // ------------------------------------------

  volume: "VOL. 01",
  name: "RAFIQUL ISLAM RAJ",
  shortName: "RAJ",
  location: "GAZIPUR · DHAKA",

  availability: "OPEN FOR DEVELOPER ROLES & PROJECTS",

  // ------------------------------------------
  // HERO SECTION
  // ------------------------------------------

  headlineTop: "I BUILD EVERY LAYER",
  headlineItalic: "from idea to deployment.",

  subcopy:
    "Full-stack developer focused on MERN and Next.js, building modern web applications, scalable backend systems, AI-powered features, and thoughtful digital experiences.",

  email: "rafiqulislamraj58@gmail.com",

  // ------------------------------------------
  // TECHNOLOGY MARQUEE
  // ------------------------------------------

  marqueeItems: [
    "FULL-STACK DEVELOPMENT",
    "NEXT.JS",
    "REACT",
    "NODE.JS",
    "EXPRESS.JS",
    "MONGODB",
    "REST APIs",
    "BACKEND ENGINEERING",
    "GENERATIVE AI",
    "UI ENGINEERING",
  ],

  // ------------------------------------------
  // NAVIGATION
  // ------------------------------------------

  chapters: [
    { id: "opening", num: "01", label: "Introduction" },
    { id: "work", num: "02", label: "Selected Work" },
    { id: "stack", num: "03", label: "Tech Stack" },
    { id: "experience", num: "04", label: "Experience & Proof" },
    { id: "services", num: "05", label: "Services" },
    { id: "contact", num: "06", label: "Contact" },
  ],

  // ==========================================
  // 3. SELECTED PROJECTS (FULL-STACK)
  // ==========================================

  projects: [

    // PROJECT 01
    {
      id: "ecommerce-platform",
      slug: "ecommerce-platform",
      code: "ISSUE 01",

      title: "E-COMMERCE PLATFORM",
      role: "Full-Stack MERN Developer",
      badge: "FULL-STACK · COMMERCE & AUTH",

      summary:
        "A full-stack e-commerce web application featuring product management, secure API operations, protected routes, and access/refresh token authentication.",

      problem:
        "E-commerce applications require reliable product management, secure user sessions, validated input, and consistent communication between frontend and backend systems.",

      solution:
        "Developed a structured full-stack MERN application with protected CRUD operations, authentication middleware, password security, and organized database interactions.",

      highlights: [
        "Product creation, updating, deletion, and catalog management",
        "JWT access and refresh token authentication",
        "HTTP-only cookie-based refresh token handling",
        "Password hashing and protected API routes",
        "Structured backend validation and error handling",
      ],

      stack: [
        "React",
        "Next.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JWT",
        "bcrypt",
        "Tailwind CSS",
      ],

      architecture: [
        "Frontend & Admin Interface (React / Next.js + Tailwind)",
        "REST API Layer (Node.js + Express)",
        "Authentication Middleware (JWT)",
        "Access & Refresh Token Management",
        "Database Layer (MongoDB + Mongoose)",
      ],

      // Replace with your real live & repo URLs
      liveUrl: "https://moment-borka.vercel.app/",
     
    },

    // PROJECT 02
    {
      id: "it-center-platform",
      slug: "it-center-platform",
      code: "ISSUE 02",

      title: "IT-CENTER PLATFORM",
      role: "Full-Stack Web Developer",
      badge: "FULL-STACK · INSTITUTE PLATFORM",

      summary:
        "A full-stack digital platform for an IT training institute, designed to present courses, teachers, academic information, student resources, and institute updates through a dynamic web experience.",

      problem:
        "Educational institutes often depend on scattered social media posts and manual communication to share course information, notices, results, and student updates.",

      solution:
        "Developed a full-stack institute platform with dedicated information sections, course presentation, backend APIs, administrative content management, and direct WhatsApp communication.",

      highlights: [
        "Dedicated course and academic information sections",
        "Teacher profiles and institute information",
        "Results, notices, and student resources",
        "Full-stack backend API and administrative content management",
        "WhatsApp integration for direct communication",
        "Responsive frontend experience",
      ],

      stack: [
        "Next.js",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
      ],

      architecture: [
        "Institute Website & Landing Pages (Next.js / React)",
        "Course & Academic Information Modules",
        "Full-Stack Backend API (Node.js + Express)",
        "Administrative Dashboard & Database (MongoDB)",
        "WhatsApp Communication Integration",
      ],

      // Replace with your real live & repo URLs
      liveUrl: "https://webfrontend-opal.vercel.app/",
    
    },

    // PROJECT 03
    {
      id: "zen-z-nostalgia",
      slug: "zen-z-nostalgia",
      code: "ISSUE 03",

      title: "ZEN Z NOSTALGIA",
      role: "Full-Stack Developer & Deployment",
      badge: "FULL-STACK · DEPLOYED PROJECT",

      summary:
        "A full-stack nostalgia and memory-sharing platform where users can explore and preserve stories and media through an interactive web experience backed by APIs and cloud storage.",

      problem:
        "Personal memories and nostalgic content are often scattered across different platforms without a dedicated space for organizing and discovering them.",

      solution:
        "Built a full-stack memory-sharing application with user authentication, a structured backend API, media management, and independently deployed frontend and backend services.",

      highlights: [
        "User authentication and protected functionality",
        "Memory and story management",
        "Media upload and storage integration",
        "Independent frontend and backend deployment",
        "Scheduled background jobs and service monitoring",
        "Google Search Console integration",
      ],

      stack: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "ImageKit",
        "Vercel",
        "Render",
      ],

      architecture: [
        "Frontend Application (React + Vite)",
        "Backend REST API (Node.js + Express)",
        "Authentication & Authorization (JWT)",
        "Media Storage & Management (ImageKit)",
        "Database (MongoDB Atlas)",
        "Cloud Deployment (Vercel + Render)",
        "Scheduled Background Jobs",
      ],

      // Replace with your real live & repo URLs
      liveUrl: "https://gen-z-frontend-five.vercel.app/",
      
    },

    // PROJECT 04
    {
      id: "biggan-ghor",
      slug: "biggan-ghor",
      code: "ISSUE 04",

      title: "BIGGAN GHOR",
      role: "Full-Stack & Interactive Web Developer",
      badge: "FULL-STACK · SCIENCE & LEARNING",

      summary:
        "A full-stack science-focused digital learning platform designed to present educational concepts, resources, and interactive experiences backed by structured data and APIs.",

      problem:
        "Traditional educational interfaces can make complex scientific concepts difficult to explore when information is presented without visual structure or engaging interactions.",

      solution:
        "Built a full-stack learning platform with modular content sections, backend data/API support, responsive layouts, and interactive interface elements.",

      highlights: [
        "Concept-focused educational platform",
        "Full-stack content & resource structure",
        "Interactive visual presentation and motion",
        "Responsive desktop and mobile layouts",
        "Clean information hierarchy",
      ],

      stack: [
        "Next.js",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
        "Framer Motion",
      ],

      architecture: [
        "Frontend Learning Interface (Next.js + Framer Motion)",
        "Reusable UI Components",
        "Full-Stack API & Content Service (Node / Express)",
        "Database & Structured Educational Content (MongoDB)",
      ],

      // Replace with your real live & repo URLs
      liveUrl: "https://amr-boi.vercel.app/",
      
    },

  ],

  // ==========================================
  // 4. TECHNOLOGY STACK
  // ==========================================

  stackLayers: [

    {
      layerNo: "01",
      title: "FRONTEND ENGINEERING",

      subtitle:
        "Building responsive interfaces and interactive user experiences",

      tools: [
        "HTML5",
        "CSS3",
        "JavaScript ES6+",
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "Framer Motion",
        "GSAP",
      ],

      usedIn:
        "E-Commerce Platform · IT-Center Platform · Zen Z Nostalgia · Biggan Ghor",
    },

    {
      layerNo: "02",
      title: "BACKEND ENGINEERING",

      subtitle:
        "Designing APIs, application logic, and server-side systems",

      tools: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "WebSockets",
        "Zod",
      ],

      usedIn:
        "E-Commerce Platform · IT-Center Platform · Zen Z Nostalgia · Biggan Ghor",
    },

    {
      layerNo: "03",
      title: "DATABASE & SECURITY",

      subtitle:
        "Managing application data, authentication, and access control",

      tools: [
        "MongoDB",
        "MongoDB Atlas",
        "Mongoose",
        "JWT",
        "Access & Refresh Tokens",
        "bcrypt",
      ],

      usedIn:
        "E-Commerce Platform · IT-Center Platform · Zen Z Nostalgia · Biggan Ghor",
    },

    {
      layerNo: "04",
      title: "AI & AUTOMATION",

      subtitle:
        "Integrating language models and building intelligent workflows",

      tools: [
        "LLM APIs",
        "Groq API",
        "Gemini API",
        "LangChain",
        "LangGraph",
        "n8n",
        "Cron Jobs",
      ],

      usedIn:
        "Zen Z Nostalgia · AI Product Development · Automation Workflows",
    },

    {
      layerNo: "05",
      title: "DEVELOPMENT & DEPLOYMENT",

      subtitle:
        "Testing, version control, deployment, and production workflows",

      tools: [
        "Git",
        "GitHub",
        "Postman",
        "Vercel",
        "Render",
        "ImageKit",
        "VS Code",
      ],

      usedIn:
        "E-Commerce Platform · IT-Center Platform · Zen Z Nostalgia · Biggan Ghor",
    },

    {
      layerNo: "06",
      title: "DESIGN & VISUAL CRAFT",

      subtitle:
        "Combining visual design principles with frontend development",

      tools: [
        "UI Design",
        "Graphic Design",
        "Brand Identity",
        "Visual Communication",
        "Digital Assets",
      ],

      usedIn:
        "IT-Center Platform · Biggan Ghor · Digital Products · Client Projects",
    },

  ],

  // ==========================================
  // 5. EXPERIENCE & PROOF
  // ==========================================

  proofItems: [

    {
      tag: "PROJECT DEVELOPMENT",

      title: "Full-Stack Web Applications",

      detail:
        "Developed practical full-stack web applications—including E-Commerce Platform, IT-Center Platform, Zen Z Nostalgia, and Biggan Ghor—involving frontend engineering, REST API development, authentication, database integration, deployment, and interactive user experiences.",

      outcome:
        "Hands-on experience with complete full-stack web application development.",
    },

    {
      tag: "TEACHING EXPERIENCE",

      title: "Graphics Design Instructor",

      detail:
        "Worked as a graphics instructor under a three-month contract, gaining practical experience in explaining design concepts, communicating with learners, and sharing creative workflows.",

      outcome:
        "Three months of professional teaching experience.",
    },

    {
      tag: "VISUAL & BRAND DESIGN",

      title: "UI Assets & Digital Design",

      detail:
        "Applied graphic design knowledge to create digital visuals, brand assets, banners, and marketing creatives alongside frontend development.",

      outcome:
        "Combining engineering skills with visual communication.",
    },

    {
      tag: "CONTINUOUS LEARNING",

      title: "Backend & Generative AI Exploration",

      detail:
        "Continuously developing technical knowledge through practical coding, backend-focused projects, Java fundamentals, and experiments with Generative AI and LLM integrations.",

      outcome:
        "Consistent technical growth through project-based learning.",
    },

  ],

  // ==========================================
  // 6. SERVICES
  // ==========================================

  services: [

    {
      code: "01",
      title: "FULL-STACK WEB DEVELOPMENT",

      description:
        "Building modern web applications using the MERN stack and Next.js, combining responsive interfaces, backend APIs, authentication, and database integration.",

      proof:
        "Relevant Projects: E-Commerce Platform · IT-Center Platform · Zen Z Nostalgia · Biggan Ghor",
    },

    {
      code: "02",
      title: "BACKEND & API DEVELOPMENT",

      description:
        "Developing structured backend services with Node.js and Express.js, including REST APIs, authentication systems, database modeling, and secure application logic.",

      proof:
        "Relevant Projects: E-Commerce Platform · IT-Center Platform · Zen Z Nostalgia",
    },

    {
      code: "03",
      title: "AI INTEGRATION & AUTOMATION",

      description:
        "Integrating LLM APIs into web applications to build practical AI features, intelligent assistants, and automated workflows.",

      proof:
        "Relevant Work: Generative AI Experiments · AI Integrations",
    },

    {
      code: "04",
      title: "FRONTEND & UI ENGINEERING",

      description:
        "Creating responsive, polished interfaces with modern frontend technologies, reusable components, interactive animations, and thoughtful visual hierarchy.",

      proof:
        "Relevant Projects: Biggan Ghor · IT-Center Platform · Zen Z Nostalgia",
    },

    {
      code: "05",
      title: "RAPID MVP DEVELOPMENT",

      description:
        "Helping transform early-stage product ideas into functional web application prototypes through focused development, practical architecture, and iterative delivery.",

      proof:
        "Relevant Work: Independent Full-Stack Product Development",
    },

  ],

};