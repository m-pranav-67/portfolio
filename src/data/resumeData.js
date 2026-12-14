export const personalInfo = {
  name: "Pranav M",
  initials: "PM",
  title: "B.Tech CSBS Student • Full-Stack, AI/ML & DevOps",
  tagline: "Building scalable web platforms, AI/RAG systems, and automated DevOps workflows.",
  summary:
    "Computer Science and Business Systems undergraduate at Sri Eshwar College of Engineering (CGPA 8.64). Hands-on experience in MERN Stack, FastAPI, AI/RAG pipelines, computer vision, and containerization with Docker and Kubernetes.",
  email: "pranavm132@gmail.com",
  phone: "9042651099",
  github: "https://github.com/m-pranav-67",
  linkedin: "https://www.linkedin.com/in/mpranav67",
  resumePath: "/resume/Pranav_resume.pdf",
  location: "Coimbatore, Tamil Nadu, India",
};

export const education = [
  {
    degree: "B.Tech in Computer Science and Business Systems",
    institution: "Sri Eshwar College of Engineering",
    period: "2025 – 2029",
    score: "CGPA: 8.64 (upto 2nd semester)",
  },
  {
    degree: "HSC (Higher Secondary Certificate)",
    institution: "Veveaham Matric Higher Secondary School",
    period: "2024 – 2025",
    score: "94.83%",
  },
  {
    degree: "SSLC (Secondary School Leaving Certificate)",
    institution: "Vidya Nethrra Matric Higher Secondary School",
    period: "2022 – 2023",
    score: "91.4%",
  },
];

export const traineeships = [
  {
    role: "MERN Stack Trainee",
    organization: "Maiyyam",
    year: "2026",
    description:
      "Completed hands-on training in MERN Stack development, building full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Developed REST APIs and implemented frontend-backend integration.",
  },
  {
    role: "Artificial Intelligence Trainee",
    organization: "Maiyyam",
    year: "2025",
    description:
      "Completed hands-on training in Artificial Intelligence using Python, focusing on machine learning fundamentals, data preprocessing, model development, and AI-based problem solving.",
  },
];

export const projects = [
  {
    name: "QualiPilot",
    year: "2026",
    category: "AI & DevOps",
    tagline: "AI-Assisted Software Quality & Test Automation Platform",
    description:
      "Designed a platform that runs software tests automatically using background workers, and tracks test progress in real time to improve software quality.",
    features: [
      "Automated test execution via background workers",
      "Real-time test progress tracking",
      "Message-queue orchestration with RabbitMQ",
      "Containerized deployment with Docker",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React.js",
      "PostgreSQL",
      "SQLAlchemy",
      "RabbitMQ",
      "Docker",
    ],
    github: "https://github.com/m-pranav-67",
  },
  {
    name: "AstraQ",
    year: "2026",
    category: "Quantum & Cybersecurity",
    tagline: "Post-Quantum Cryptography Readiness & Migration Planner",
    description:
      "Created a platform that checks how ready a system is for post-quantum cryptography and plans its migration based on dependencies, with risk analysis and PQC benchmarking.",
    features: [
      "System PQC readiness assessment",
      "Dependency-based migration planning",
      "Risk analysis & PQC benchmarking",
      "Graph-based dependency mapping with NetworkX",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React.js",
      "Material UI",
      "PostgreSQL",
      "SQLAlchemy",
      "NetworkX",
      "Open Quantum Safe (liboqs)",
    ],
    github: "https://github.com/m-pranav-67",
  },
  {
    name: "IntelliGuard",
    year: "2026",
    category: "AI & RAG",
    tagline: "Evidence-Based AI Regulatory Compliance Assistant",
    description:
      "Engineered an AI compliance assistant that uses LLMs and RAG to give clear, evidence-based regulatory guidance and explain its recommendations.",
    features: [
      "Retrieval-Augmented Generation (RAG) pipeline",
      "Evidence-based regulatory guidance",
      "Explainable AI recommendations",
      "Vector search powered by ChromaDB",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React.js",
      "LangGraph",
      "LangChain",
      "ChromaDB",
      "RAG",
      "REST APIs",
    ],
    github: "https://github.com/m-pranav-67",
  },
  {
    name: "Sangam",
    year: "2026",
    category: "Full-Stack",
    tagline: "Community Management & Auction Platform",
    description:
      "Programmed a community management platform with role-based access, auction management, and automatic financial calculations.",
    features: [
      "Role-based access control (RBAC)",
      "Live auction management",
      "Automated financial calculations",
      "JWT-secured REST APIs",
    ],
    technologies: [
      "React.js",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Tailwind CSS",
      "JWT Authentication",
      "Python",
    ],
    github: "https://github.com/m-pranav-67",
  },
  {
    name: "Driver Drowsiness Detection System",
    year: "2025",
    category: "Computer Vision & ML",
    tagline: "Real-Time Driver Monitoring & Safety Alert System",
    description:
      "Implemented a real-time driver monitoring system that uses computer vision to spot drowsiness from facial landmarks and trigger safety alerts.",
    features: [
      "Real-time facial landmark detection",
      "Eye-aspect-ratio drowsiness analysis",
      "Instant safety alert triggers",
      "Django web interface with MongoDB",
    ],
    technologies: [
      "Python",
      "Django",
      "OpenCV",
      "Dlib",
      "NumPy",
      "SciPy",
      "Machine Learning",
      "MongoDB",
    ],
    github: "https://github.com/m-pranav-67",
  },
];

export const skillCategories = [
  {
    title: "Programming & Core",
    chips: ["Python", "C++", "Java", "Bash", "DSA", "DBMS", "OOPs"],
  },
  {
    title: "Web Technologies",
    chips: ["JavaScript", "React", "Node.js", "Express.js", "FastAPI", "Django", "Socket.io", "REST API"],
  },
  {
    title: "AI & Machine Learning",
    chips: ["LLMs", "RAG", "LangGraph", "LangChain", "PyTorch", "LightGBM", "OpenCV", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    title: "Databases",
    chips: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Supabase", "SQLite"],
  },
  {
    title: "DevOps & Cloud",
    chips: ["Linux (Ubuntu)", "Docker", "Kubernetes", "Git", "GitHub"],
  },
  {
    title: "Tools & Design",
    chips: ["VS Code", "Jupyter Notebook", "Collab", "Figma", "Canva", "Blender"],
  },
];

export const certifications = [
  { title: "German A1", issuer: "Goethe", year: "2026" },
  { title: "MERN Stack", issuer: "Maiyyam", year: "2026" },
  { title: "Artificial Intelligence", issuer: "Maiyyam", year: "2026" },
  { title: "Python – Joy of Computing", issuer: "NPTEL", year: "2025" },
  { title: "German - 1", issuer: "NPTEL", year: "2025" },
  { title: "C - Arrays and Pointers", issuer: "Infosys", year: "2025" },
];

export const achievements = [
  {
    title: "Top 3 Experienced Delegates",
    event: "SNS'I MUN",
    year: "2026",
    description: "Ranked among the Top 3 experienced delegates in an international Model United Nations conference.",
  },
  {
    title: "Honourable Mention",
    event: "K'MUN (Kumaraguru MUN)",
    year: "2026",
    description: "Won the Honourable Mention award for diplomacy and committee leadership.",
  },
  {
    title: "Top 7 Performing Teams",
    event: "SELF-E Hackathon",
    year: "2025",
    description: "Ranked among the Top 7 performing teams for innovative problem-solving.",
  },
  {
    title: "Final Round Qualifier",
    event: "MUN x Hackathon",
    year: "2025",
    description: "Advanced to the final round among multiple competing teams.",
  },
];

export const codingProfiles = [
  {
    platform: "LeetCode",
    stats: "Solved 50+ problems • Max Rating: 1,644",
    url: "https://leetcode.com",
  },
  {
    platform: "CodeChef",
    stats: "Solved 100+ problems",
    url: "https://www.codechef.com",
  },
  {
    platform: "SkillRack",
    stats: "Solved 710+ problems • 290+ Bronzes • Certificates",
    url: "https://www.skillrack.com",
  },
];
