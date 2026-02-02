
export const SITE = {
  name: "Tharun Reddy",
  role: "Senior Software Developer",
  tagline: "Building scalable, high‑performance applications across web and cloud.",
  location: "Phoenix, AZ",
  email: "ktharunreddy2@gmail.com",
  github: "https://github.com/tharunk-dev",
  linkedin: "https://www.linkedin.com/in/tharunk98/", // placeholder as requested
  resumeUrl: "/Tharun Reddy K_ Senior Software Developer.docx",
};

export const SKILLS = [
  "Java", "Spring Boot", "Spring Security", "REST APIs", "Microservices Architecture", "SQL", "NoSQL",
  "Apache Kafka", "Docker", "Kubernetes", "Jenkins", "CI/CD Pipelines",
  "Angular", "AngularJS", "JavaScript", "TypeScript",
  "AWS (EC2, Lambda, ECR)", "MongoDB", "MySQL", "Oracle", "RabbitMQ"
];

export type Project = {
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  link?: string;
  repo?: string;
  image?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "E‑Commerce Web Application (MERN)",
    description: "Full‑stack e‑commerce platform with secure auth and real‑time payments.",
    highlights: [
      "JWT‑based auth, role‑based access",
      "Stripe integration for payments",
      "AWS deploy: EC2, S3, CloudFront; CI/CD via GitHub Actions; 99.9% uptime",
    ],
    tags: ["Node.js", "Express", "React", "MongoDB", "Stripe", "AWS"],
    repo: "https://github.com/tharunkothinti", // replace per‑project later
  },
  {
    title: "Real‑Time Chat Application",
    description: "WebSocket chat with groups, DMs, and presence.",
    highlights: [
      "Socket.IO with Redis Pub/Sub to scale to 10k+ concurrent users",
      "End‑to‑end encryption & presence tracking",
      "Horizontal scaling ready",
    ],
    tags: ["Node.js", "Socket.IO", "Redis", "React"],
    repo: "https://github.com/tharunkothinti",
  },
  {
    title: "Cloud‑Based Task Scheduler",
    description: "Distributed scheduler with microservices and messaging.",
    highlights: [
      "Spring Boot microservices with RabbitMQ",
      "Optimized thread pools and caching (‑40% execution time)",
      "Docker + Kubernetes autoscaling on GCP",
    ],
    tags: ["Java", "Spring Boot", "RabbitMQ", "Docker", "Kubernetes", "GCP"],
    repo: "https://github.com/tharunkothinti",
  },
  {
    title: "Online Code Compiler Platform",
    description: "Multi‑language code runner in secure Docker sandboxes.",
    highlights: [
      "Supports Java, Python, C++ via REST APIs",
      "Isolated execution with per‑job containers",
      "RBAC for admins, moderators, and users",
    ],
    tags: ["Docker", "Node.js", "REST", "RBAC"],
    repo: "https://github.com/tharunkothinti",
  },
  {
    title: "Ad‑Fraud Detection (TalkingData)",
    description: "ML pipeline on imbalanced fraud data with robust modeling.",
    highlights: [
      "Feature engineering (temporal & frequency), target encoding",
      "Compared LR/DT/RF/XGBoost/ANN; F1 0.94 (XGBoost); 100% precision (RF)",
      "Adversarial training to resist manipulated inputs",
    ],
    tags: ["Python", "XGBoost", "ML", "Data Engineering"],
    repo: "https://github.com/tharunkothinti",
  },
];

export const EXPERIENCE = [
  {
    role: "Senior Software Developer",
    company: "Zscaler",
    period: "SEP 2022 – Present",
  },
  {
    role: "Software Developmenr",
    company: "Verisk",
    period: "Dec 2020 – Aug 2022",
  },
  {
    role: "Software Develoer",
    company: "Avhana Health",
    period: "Dec 2018 – Nov 2020",
  },
  {
    
    role: "Associate Software Developer",
    company: "Iprism Technologies ",
    period: "May 2016 – Nov 2018",
  },
];

export const EDUCATION = [
  {
    degree: "M.S. in Computer Science",
    school: "Northern Arizona University, Flagstaff, AZ",
    note: "GPA 3.80",
  },
];

