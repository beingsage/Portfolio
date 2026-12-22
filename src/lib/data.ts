import {
  PersonalInfo,
  Skill,
  SkillCategory,
  Project,
  ExperienceItem,
  Certification,
  NavLink,
} from "@/types/portfolio";
import { DESCRIPTION, NAME, NICKNAME, ROLE, SOCIAL_LINKS } from "@/lib/site";

// Portfolio data is sourced from Sujal Srivastava's resume.

export const personal: PersonalInfo = {
  name: NAME,
  nickname: NICKNAME,
  role: ROLE,
  badge: "AI ENGINEERING · AGENTIC SYSTEMS · RELIABLE AI",
  heroLine1: "Agentic systems.",
  heroLine2: "Reliable AI.",
  subtitle: "Building agentic systems and reliable AI across MLOps, LLMOps, AIOps, cloud LLMs, inference stacks, data engineering, and AI engineering.",
  ctaExplore: {
    label: "Explore My Work",
    targetId: "about",
  },
  email: "sujal.leadarchitect@gmail.com",
  github: SOCIAL_LINKS.github,
  linkedin: SOCIAL_LINKS.linkedin,
  hashnode: SOCIAL_LINKS.hashnode,
  leetcode: SOCIAL_LINKS.leetcode,
  githubUsername: "beingsage",
  location: "Noida, India",
};

export const skills: Skill[] = [
  ..."MLflow,MLOps,LLMOps,AIOps,LangSmith,LangChain,LlamaIndex,LangGraph,Langfuse,PyTorch,Hugging Face Transformers,vLLM,LiteLLM,Cloud LLMs,Inference Stack,Model Serving,Model Quantization,Reliable AI,Ragas,DeepEval,Promptfoo,MCP,AI Agents,AI Guardrails,PEFT,LoRA,QLoRA,RAG,Pinecone,Qdrant".split(",").map((name) => ({ name, category: "AI / ML" as const })),
  ..."FastAPI,REST APIs,GraphQL,PostgreSQL,Redis,Kafka,RabbitMQ,OAuth,JWT,SQLAlchemy,Pydantic,Asyncio,Webhooks,Rate Limiting,Microservices".split(",").map((name) => ({ name, category: "Backend Engineering" as const })),
  ..."IAM,EC2,S3,RDS,Lambda,ECS,EKS,API Gateway,SQS,SNS,CloudFront,Route 53,CloudWatch".split(",").map((name) => ({ name, category: "Cloud Services" as const })),
  ..."AWS SageMaker,GCP Vertex AI,Bedrock,Model Garden,SageMaker Endpoints,Vertex AI Pipelines,Hugging Face Hub,Cloud Run,Lambda@Edge,AutoML,Feature Store (SageMaker/Vertex)".split(",").map((name) => ({ name, category: "Cloud ML Platforms" as const })),
  ..."Databricks,Python,SQL,Apache Kafka,Spark,PySpark,Airflow,dbt,Debezium,PostgreSQL,Snowflake,Delta Lake,Iceberg,Parquet,S3,OpenLineage,Pandas".split(",").map((name) => ({ name, category: "Data Engineering" as const })),
  ..."Docker,Linux,Kubernetes,Terraform,Jenkins,Argo CD,Prometheus,Grafana,OpenTelemetry".split(",").map((name) => ({ name, category: "DevOps" as const })),
];

export const skillCategories: SkillCategory[] = ["AI / ML", "Backend Engineering", "Cloud Services", "Cloud ML Platforms", "Data Engineering", "DevOps"];

export const projects: Project[] = [
  {
    id: 1,
    title: "OneAI",
    subtitle: "Self-Healing Multi-Cloud Data and AI Platform Operated by Agents",
    description: "Building a multi-cloud agentic remediation platform using LangGraph and MCP, integrating AWS, GCP and Azure to orchestrate failure detection, diagnosis and automated remediation workflows.",
    period: "Nov 2026 — Present",
    tech: ["LangGraph", "MCP", "AWS", "GCP", "Azure"],
    metrics: [],
    github: "https://github.com/beingsage/one_ai",
    live: null,
    image: "/project-previews/oneai.svg",
    demoVideo: "/project-previews/oneai-demo.mp4",
    featured: true,
    size: "large",
    tag: "In progress",
    color: "#d9ff5c",
  },
  {
    id: 2,
    title: "Kendra",
    subtitle: "World-Model Agent with Spiking Episodic Memory",
    description: "Built an agent memory service (FastAPI + MCP) that stores SQL, graph and text events and answers multi-hop questions by replay-driven inference. Evaluating against vector RAG and GraphRAG.",
    period: "Sep 2026 — Nov 2026",
    tech: ["FastAPI", "MCP", "NeuroRAG"],
    metrics: [],
    github: "https://github.com/beingsage/NEURO_RAG",
    live: null,
    image: "/project-previews/kendra.svg",
    demoVideo: "/project-previews/kendra-demo.mp4",
    featured: true,
    size: "medium",
    tag: "Agent Memory",
    color: "#b8deff",
  },
  {
    id: 3,
    title: "Codex",
    subtitle: "AI-Powered Practice Platform for Real-World Engineering Problems",
    description: "Built a LeetCode-style platform with 100+ real-world engineering problems, auto-graded in sandboxed containers with under 2 s median feedback.",
    period: "Aug 2023 — Apr 2024",
    tech: ["Sandboxed containers", "Auto-grading", "Engineering problems"],
    metrics: [
      { value: "100+", label: "engineering problems", icon: "cpu" },
      { value: "<2 s", label: "median feedback", icon: "zap" },
    ],
    github: "https://github.com/beingsage/AI-PRATICE",
    live: null,
    image: "/project-previews/codex.svg",
    demoVideo: "/project-previews/codex-demo.mp4",
    featured: true,
    size: "medium",
    tag: "Practice Platform",
    color: "#22c55e",
  },
];

export const experience: ExperienceItem[] = [
  {
    title: "Software Engineer Intern",
    company: "Enaidel",
    period: "Oct 2025 — Dec 2025",
    description: "Developed a comprehensive RBAC admin panel to manage user permissions. Assisted in the development of opinion trading algorithms and backend API routes with efficient Redis caching.",
    tech: ["RBAC", "Redis", "Backend APIs"],
    type: "work",
  },
  {
    title: "Frontend Intern",
    company: "Blueplanet Solutions",
    period: "Apr 2024 — Jul 2024",
    description: "Designed and developed static marketing websites along with a full attendance management database system. Guided offline and online teams in implementing the CJN pilot project.",
    tech: ["Frontend", "Database", "Team guidance"],
    type: "work",
  },
];

export const training = {
  title: "Backend Development Training",
  company: "Nullclass Ed-Tech",
  description: "End-to-end backend development and microservices architecture training.",
};

export const research = {
  paper: {
    title: "NeuroRAG: Polychronous Multimodal Spiking Memory",
    status: "Preprint",
    period: "Jul 2026 — Oct 2026",
    paperUrl: "https://www.synapseopenresearch.com/papers/neurorag-polychronous-multimodal-episodic-memory-5913e42e",
    codeUrl: "https://github.com/beingsage/NEURO_RAG",
    description: "Episodic memory and multimodal binding using spiking neural dynamics, recurrent attractor networks, and polychronous spike timing.",
    results: [
      { value: "1,000", label: "image-text episodes stored" },
      { value: "~90%", label: "recall from 30%-corrupted cues" },
      { value: "~5×", label: "fewer synaptic operations than a dense Hopfield baseline" },
    ],
  },
  poster: {
    title: "Leveraging AI for Enhanced Internet-Based Cognitive Behavioral Therapy: A Framework for Personalized Digital Mental Healthcare",
    venue: "Government Institute of Medical Sciences (GIMS’25)",
  },
  internship: {
    company: "Suvidha Foundation",
    description: "Developed explainable neural summarizers for patient-centric medical reports.",
  },
};

export const certifications: Certification[] = [
  {
    name: "NCA-GENL: Generative AI LLMs, Associate",
    issuer: "NVIDIA",
    year: "Expected Dec 2026",
    icon: "nvidia",
    color: "#76b900",
    credentialUrl: "",
  },
  {
    name: "AIP-C01: AWS Certified Generative AI Developer, Professional",
    issuer: "AWS",
    year: "Expected Dec 2026",
    icon: "aws",
    color: "#ff9900",
    credentialUrl: "",
  },
  {
    name: "SAA-C03: AWS Certified Solutions Architect, Associate",
    issuer: "AWS",
    year: "Expected Dec 2026",
    icon: "aws",
    color: "#ff9900",
    credentialUrl: "",
  },
  {
    name: "MLA-C02: AWS Certified Machine Learning Engineer, Associate",
    issuer: "AWS",
    year: "Expected Nov 2026",
    icon: "aws",
    color: "#ff9900",
    credentialUrl: "",
  },
  {
    name: "DP-700: Fabric Data Engineer, Associate",
    issuer: "Microsoft",
    year: "Expected Nov 2026",
    icon: "microsoft",
    color: "#00a4ef",
    credentialUrl: "",
  },
];

export const education = [
  { degree: "Bachelor of Technology, Computer Science and Engineering", institution: "Amity University, Delhi", period: "Aug 2023 — Aug 2027" },
  { degree: "Higher Secondary Certificate (PCM)", institution: "Playway English School, Uttar Pradesh", period: "Apr 2020 — Apr 2022" },
];

export const courses = [
  { name: "Practical High Performance Computing (CS55)", provider: "IIT Kanpur", period: "May 2025" },
  { name: "Competitive Programming (CS36)", provider: "IIT Gandhinagar", period: "Apr 2024" },
  { name: "Python for Data Science", provider: "IIT Madras", period: "Jan 2024" },
  { name: "Full Stack Developer Bootcamp (0 to 1)", provider: "GeeksforGeeks", period: "Dec 2023" },
];

export const highlights = {
  hackathons: ["Winner — Cyber-Cup, Techno-Venza", "Finalist — Shield 1.0, Hackdata ’25, Technocrats, Economic Times AI ’26"],
  openSource: "Contributed to the Keploy open-source repository during Winter of Code 5.0.",
  problemSolving: "Solved 200+ problems across LeetCode and CodeForces.",
};

export const resumeMedia = [
  { filename: "ISC CLASS 12 CERTIFICATE.jpeg", group: "Education" },
  { filename: "Screenshot_20250417-000517.png", group: "Achievements" },
  { filename: "Hack2skill-Certificate (1).png", group: "Hackathons" },
  { filename: "LIC HINDUSTAN OLYMPIAD 2017.jpeg", group: "Achievements" },
  { filename: "Screenshot_20260109-001228.Brave.png", group: "Achievements" },
  { filename: "Screenshot_20250330-235824.png", group: "Achievements" },
  { filename: "IMG-20230727-WA0010.jpg", group: "Education" },
  { filename: "Screenshot from 2026-01-31 23-10-37.png", group: "Achievements" },
  { filename: "Screenshot_20250204-221539.png", group: "NPTEL" },
  { filename: "Screenshot_20250417-000526.png", group: "Internships" },
  { filename: "Screenshot_20260128-171859.Brave.png", group: "Hackathons" },
  { filename: "Screenshot_20251228-190933.Brave.png", group: "Hackathons" },
  { filename: "Screenshot_20250304-144519.png", group: "Research" },
  { filename: "Screenshot_20250330-235650.png", group: "Hackathons" },
  { filename: "Screenshot_20251127-010646.Brave.png", group: "Hackathons" },
  { filename: "d902bbfe-7f52-42ab-9128-bb8cc1317d45.png", group: "Hackathons" },
  { filename: "Screenshot_20260128-034113.Brave.png", group: "Hackathons" },
  { filename: "Screenshot_20251228-191037.Brave.png", group: "Hackathons" },
  { filename: "Screenshot_20251224-014853.Photos.png", group: "Hackathons" },
  { filename: "Screenshot_20240930-182709.png", group: "Great Learning" },
  { filename: "Screenshot_20240920-180327.png", group: "Great Learning" },
  { filename: "Screenshot_20241005-181132.png", group: "Great Learning" },
  { filename: "Screenshot_20240925-181116.png", group: "Great Learning" },
  { filename: "Screenshot_20241006-182300.png", group: "Great Learning" },
  { filename: "Screenshot_20241001-182710.png", group: "Great Learning" },
  { filename: "Screenshot_20241007-181011.png", group: "Great Learning" },
  { filename: "Screenshot_20241009-182930.png", group: "Great Learning" },
  { filename: "Screenshot_20240923-182445.png", group: "Great Learning" },
  { filename: "Screenshot_20240919-181938.png", group: "Great Learning" },
  { filename: "Screenshot_20240929-200452.png", group: "Great Learning" },
  { filename: "Screenshot_20240918-180712.png", group: "Great Learning" },
];

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Beyond", href: "#beyond-the-code" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Resources", href: "#gallery" },
  { label: "Research", href: "#research" },
  { label: "Education", href: "#education" },
  { label: "Credentials", href: "#credentials" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "My map", href: "#map" },
  { label: "Activity", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export const defaultPortfolioContent = {
  personal,
  skills,
  skillCategories,
  projects,
  experience,
  training,
  research,
  certifications,
  education,
  courses,
  highlights,
  resumeMedia: resumeMedia.map((proof) => ({
    ...proof,
    url: `/resume-media/${encodeURIComponent(proof.filename)}`,
  })),
  navLinks,
  media: {
    heroSlides: [
      "/whatsapp-media/WhatsApp%20Image%202026-12-19%20at%201.59.10%20PM.jpeg",
      "/whatsapp-media/WhatsApp%20Image%202026-12-19%20at%202.00.14%20PM.jpeg",
      "/whatsapp-media/WhatsApp%20Image%202026-12-19%20at%202.00.53%20PM.jpeg",
      "/whatsapp-media/WhatsApp%20Image%202026-12-19%20at%202.01.35%20PM.jpeg",
      "/whatsapp-media/WhatsApp%20Image%202026-12-19%20at%202.03.41%20PM.jpeg",
      "/whatsapp-media/WhatsApp%20Image%202026-12-19%20at%202.04.24%20PM.jpeg",
      "/whatsapp-media/WhatsApp%20Image%202026-12-19%20at%202.04.54%20PM.jpeg",
      "/whatsapp-media/WhatsApp%20Image%202026-12-19%20at%202.06.37%20PM.jpeg",
    ],
    aboutPortraitVideo: "/whatsapp-media/WhatsApp%20Video%202026-12-19%20at%202.05.35%20PM.mp4",
    aboutPortrait: "/images/sujal-portrait.jpg",
    dashboardVideo: "/whatsapp-media/WhatsApp%20Video%202026-12-19%20at%202.05.35%20PM.mp4",
    dashboardPortrait: "/images/sujal-portrait.jpg",
    profileImage: "/images/sujal-portrait.jpg",
    logo: "/madara-logo.jpg",
    devPassImage: "/devpass-cat.png",
    mascotImage: "/astronaut.png",
    aboutDecoration: "/images/spiderweb-corner.png",
    resumePdf: "/Sujal_Srivastava_Resume.pdf",
    contactBackground: "/images/parchment-horizontal.webp",
    researchPoster: "/research/gims-research.pdf",
    researchPosterThumbnail: "/research/gims-research-thumbnail.png",
  },
  copy: {
    siteDescription: DESCRIPTION,
    aboutTitle: "ABOUT",
    aboutSubtitle: "ME",
    aboutExpertiseHeading: "Core Expertise",
    aboutExpertise: [
      "Agent-operated multi-cloud platforms",
      "Agent memory and replay-driven inference",
      "Applied AI and backend engineering",
      "Reliable cloud and data systems",
    ],
    beyondTitle: "Systems in Motion",
    beyondSubtitle: "Agentic systems · Memory · Cloud reliability",
    researchHeading: "Memory, learning, and applied AI.",
    researchEyebrow: "Research",
    credentialsEyebrow: "Credential archive",
    credentialsHeading: "Credentials.",
    researchPosterHeading: "Research Poster",
    researchInternshipHeading: "Research Internship",
    educationHeading: "Education.",
    educationEyebrow: "Academic record · 03",
    skillsHeading: "Skills.",
    skillsSubtitle: "Tools and systems I use to build reliable AI.",
    skillGroupLabels: [
      "AI Engineering",
      "Backend Engineering · Cloud Services",
      "Cloud ML Platforms · Data Engineering · DevOps",
    ],
    projectsHeading: "Projects.",
    projectsSubtitle: "Selected work across applied AI and engineering.",
    projectGalleryLink: "Browse project gallery",
    experienceHeading: "Experience.",
    experienceHeadingStart: "Where I've",
    experienceHeadingAccent: "Evolved",
    experienceDescription: "A curated chronicle of engineering milestones, from production deep learning systems and high-scale full-stack applications to national podium finishes.",
    footerContactLink: "Contact form",
    contactModalHeading: "Let’s Connect.",
    contactModalDescription: "Tell me about an opportunity, a project, or a question.",
    endorsementInitials: ["A", "M", "R", "S"],
  },
};

export type PortfolioContent = typeof defaultPortfolioContent;
