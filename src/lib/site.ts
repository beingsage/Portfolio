// Central Site Configuration & SEO Metadata Source of Truth
// All canonical metadata, URLs, social links, and structured data reference this file.

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "";

export const NAME = "Sujal Srivastava" as const;
export const NICKNAME = "Sujal" as const;
export const ROLE = "Applied AI Engineer" as const;

// Under 160 characters, plain, specific, zero buzzwords
export const DESCRIPTION =
  "Applied AI engineer building agentic systems and reliable AI across MLOps, LLMOps, AIOps, cloud LLMs, inference stacks, and data engineering in Noida, India." as const;

export const SOCIAL_LINKS = {
  github: "https://github.com/beingsage",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/micharl-sem-843a79274/",
  instagram: "",
  huggingface: "",
  peerlist: "",
  twitter: "",
  kaggle: "",
  devto: "",
  hashnode: process.env.NEXT_PUBLIC_HASHNODE_URL || "https://hashnode.com/@sujal-beingsage",
  leetcode: "https://leetcode.com/u/srisrisujal809070/",
  wikidata: "",
  orcid: "",
  bluesky: "",
  docker: "",
} as const;

export interface SiteProject {
  title: string;
  description: string;
  github: string;
  live?: string;
  tag: string;
}

export const SITE_PROJECTS: readonly SiteProject[] = [
  {
    title: "OneAI",
    description:
      "Building a multi-cloud agentic remediation platform using LangGraph and MCP across AWS, GCP, and Azure.",
    github: "",
    tag: "Agentic platform",
  },
  {
    title: "Kendra",
    description:
      "An agent memory service for SQL, graph, and text events with replay-driven inference and multi-hop question answering.",
    github: "https://github.com/beingsage/NEURO_RAG",
    tag: "Agent memory",
  },
  {
    title: "Codex",
    description:
      "A practice platform with 100+ real-world engineering problems, sandboxed auto-grading, and under 2-second median feedback.",
    github: "",
    tag: "Engineering practice",
  },
] as const;

// Core technologies explicitly showcased across projects on the site (used for knowsAbout in JSON-LD)
export const SITE_TECHNOLOGIES: readonly string[] = [
  "Agentic AI",
  "MLOps",
  "LLMOps",
  "AIOps",
  "Cloud LLMs",
  "Inference Systems",
  "Reliable AI",
  "AI Engineering",
  "Data Engineering",
  "Agent Memory",
  "Cloud Reliability",
  "Python",
  "LangGraph",
  "MCP",
  "NeuroRAG",
  "FastAPI",
  "AWS",
  "GCP",
  "Azure",
  "Kubernetes",
  "Terraform",
  "PostgreSQL",
  "Redis",
  "Docker",
] as const;

export const BOOKING_URL = "https://cal.com/sujal-lead-architect-6uybyn/30min";
