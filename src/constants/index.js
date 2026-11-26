export const navLinks = [
  { id: "about", title: "Profile" },
  { id: "projects", title: "Projects" },
  { id: "research", title: "Research" },
  { id: "experience", title: "Experience" },
  { id: "skills", title: "Skills" },
  { id: "credentials", title: "Credentials" },
  { id: "education", title: "Education" },
  { id: "highlights", title: "Highlights" },
  { id: "contact", title: "Contact" },
];

export const projects = [
  {
    name: "OneAI",
    subtitle: "Self-healing multi-cloud data and AI platform operated by agents",
    date: "Nov 2026 — Present",
    status: "In progress",
    description:
      "Building an agentic remediation platform with LangGraph and MCP across AWS, GCP, and Azure. It orchestrates failure detection, diagnosis, and automated remediation workflows.",
    tags: ["LangGraph", "MCP", "AWS", "GCP", "Azure"],
    visual: "cloud",
  },
  {
    name: "Kendra",
    subtitle: "World-model agent with spiking episodic memory",
    date: "Sep 2026 — Nov 2026",
    description:
      "Built a FastAPI and MCP memory service for SQL, graph, and text events. It answers multi-hop questions with replay-driven inference and is being evaluated against vector RAG and GraphRAG.",
    tags: ["FastAPI", "MCP", "NeuroRAG"],
    visual: "memory",
  },
  {
    name: "Codex",
    subtitle: "AI-powered practice platform for real-world engineering problems",
    date: "Aug 2023 — Apr 2024",
    description:
      "Built a LeetCode-style platform with 100+ real-world engineering problems, auto-graded in sandboxed containers with under 2 s median feedback.",
    tags: ["Sandboxed grading", "Engineering problems"],
    visual: "practice",
  },
];

export const experiences = [
  {
    title: "Software Engineer Intern",
    company: "Enaidel",
    date: "Oct 2025 — Dec 2025",
    points: [
      "Developed a role-based access control admin panel for managing user permissions.",
      "Contributed to opinion trading algorithms and backend API routes, with Redis caching.",
    ],
  },
  {
    title: "Frontend Intern",
    company: "Blueplanet Solutions",
    date: "Apr 2024 — Jul 2024",
    points: [
      "Designed static marketing websites and a full attendance management database system.",
      "Guided offline and online teams through implementation of the CJN pilot project.",
    ],
  },
];

export const training = {
  title: "Backend Development Training",
  company: "Nullclass Ed-Tech",
  description:
    "End-to-end backend development and microservices architecture training.",
};

export const research = {
  paper: {
    title: "NeuroRAG: Polychronous Multimodal Spiking Memory",
    status: "Preprint",
    date: "Jul 2026 — Oct 2026",
    description:
      "Explores episodic memory and multimodal binding using spiking neural dynamics, recurrent attractor networks, and polychronous spike timing.",
    results: [
      { value: "1,000", label: "image-text episodes stored" },
      { value: "~90%", label: "recall from 30%-corrupted cues" },
      { value: "~5×", label: "fewer synaptic operations than a dense Hopfield baseline" },
    ],
  },
  poster: {
    title:
      "Leveraging AI for Enhanced Internet-Based Cognitive Behavioral Therapy: A Framework for Personalized Digital Mental Healthcare",
    venue: "Government Institute of Medical Sciences (GIMS’25)",
    description:
      "A framework for personalized digital mental healthcare, presented as a research poster.",
    image: "/proofs/gims-icbt-poster.webp",
  },
  internship: {
    organization: "Suvidha Foundation",
    description:
      "Research internship developing explainable neural summarizers for patient-centric medical reports.",
  },
};

export const skillGroups = [
  {
    name: "AI Engineering",
    skills: [
      "MLflow", "LangSmith", "LangChain", "LlamaIndex", "LangGraph", "Langfuse",
      "PyTorch", "Hugging Face Transformers", "vLLM", "LiteLLM", "Model Serving",
      "Model Quantization", "Ragas", "DeepEval", "Promptfoo", "MCP", "AI Agents",
      "AI Guardrails", "PEFT", "LoRA", "QLoRA", "RAG", "Pinecone", "Qdrant",
    ],
  },
  {
    name: "Backend Engineering",
    skills: [
      "FastAPI", "REST APIs", "GraphQL", "PostgreSQL", "Redis", "Kafka",
      "RabbitMQ", "OAuth", "JWT", "SQLAlchemy", "Pydantic", "Asyncio", "Webhooks",
      "Rate Limiting", "Microservices",
    ],
  },
  {
    name: "Cloud Services",
    skills: [
      "IAM", "EC2", "S3", "RDS", "Lambda", "ECS", "EKS", "API Gateway", "SQS",
      "SNS", "CloudFront", "Route 53", "CloudWatch",
    ],
  },
  {
    name: "Cloud ML Platforms",
    skills: [
      "AWS SageMaker", "GCP Vertex AI", "Bedrock", "Model Garden", "SageMaker Endpoints",
      "Vertex AI Pipelines", "Hugging Face Hub", "Cloud Run", "Lambda@Edge", "AutoML",
      "Feature Store (SageMaker / Vertex)",
    ],
  },
  {
    name: "Data Engineering",
    skills: [
      "Databricks", "Python", "SQL", "Apache Kafka", "Spark", "PySpark", "Airflow",
      "dbt", "Debezium", "PostgreSQL", "Snowflake", "Delta Lake", "Iceberg", "Parquet",
      "S3", "OpenLineage", "Pandas",
    ],
  },
  {
    name: "DevOps",
    skills: [
      "Docker", "Linux", "Kubernetes", "Terraform", "Jenkins", "Argo CD",
      "Prometheus", "Grafana", "OpenTelemetry",
    ],
  },
];

export const plannedCertifications = [
  { name: "NCA-GENL: Generative AI LLMs, Associate", issuer: "NVIDIA", date: "Dec 2026" },
  { name: "AIP-C01: AWS Certified Generative AI Developer, Professional", issuer: "AWS", date: "Dec 2026" },
  { name: "SAA-C03: AWS Certified Solutions Architect, Associate", issuer: "AWS", date: "Dec 2026" },
  { name: "MLA-C02: AWS Certified Machine Learning Engineer, Associate", issuer: "AWS", date: "Nov 2026" },
  { name: "DP-700: Fabric Data Engineer, Associate", issuer: "Microsoft", date: "Nov 2026" },
];

export const courses = [
  { name: "Practical High Performance Computing (CS55)", provider: "IIT Kanpur", date: "May 2025" },
  { name: "Competitive Programming (CS36)", provider: "IIT Gandhinagar", date: "Apr 2024" },
  { name: "Python for Data Science", provider: "IIT Madras", date: "Jan 2024" },
  { name: "Full Stack Developer Bootcamp (0 to 1)", provider: "GeeksforGeeks", date: "Dec 2023" },
];

export const education = [
  {
    degree: "Bachelor of Technology, Computer Science and Engineering",
    institution: "Amity University, Delhi",
    date: "Aug 2023 — Aug 2027",
  },
  {
    degree: "Higher Secondary Certificate, PCM",
    institution: "Playway English School, Uttar Pradesh",
    date: "Apr 2020 — Apr 2022",
  },
];

export const highlights = {
  hackathons: [
    "Winner — Cyber-Cup, Techno-Venza",
    "Finalist — Shield 1.0, Hackdata ’25, Technocrats, Economic Times AI ’26",
  ],
  openSource:
    "Contributed to the Keploy open-source repository during Winter of Code 5.0.",
  problemSolving: "Solved 200+ data structures and algorithms problems across LeetCode and CodeForces.",
  proofs: [
    {
      title: "Economic Times AI Hackathon 2026",
      detail: "Semifinalist certificate",
      image: "/proofs/economic-times-ai-2026.webp",
      alt: "Economic Times AI Hackathon 2026 semifinalist certificate for Sujal Srivastava",
    },
    {
      title: "Hackdata ’25",
      detail: "Certificate of participation",
      image: "/proofs/hackdata-2025.webp",
      alt: "Hackdata ’25 certificate of participation for Sujal Srivastava",
    },
  ],
};

export const contact = {
  email: "sujal.leadarchitect@gmail.com",
  phone: "+91-8707793116",
  location: "Noida, India",
};
