import {
  ClipboardList,
  FileCheck2,
  FileSearch,
  KeyRound,
  ListChecks,
  MessagesSquare,
  Package,
  ShieldCheck,
  ShoppingCart,
  UserCheck,
  Warehouse,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ProjectCaseStudy, ProjectSummary } from "@/types";

export const pharmaChain: ProjectSummary = {
  slug: "pharmachain",
  name: "PharmaChain",
  eyebrow: "AI engineering case study",
  chip: "Flagship project",
  tone: "lavender",
  title: "PharmaChain — AI Clinical Supply Chain Copilot",
  description:
    "A full-stack clinical supply-chain copilot combining deterministic planning, grounded document retrieval and production-minded reliability controls.",
  features: [
    { icon: ShoppingCart, label: "Rule-based planner" },
    { icon: Package, label: "Inventory tools" },
    { icon: Warehouse, label: "Warehouse & shipment tools" },
    { icon: MessagesSquare, label: "Grounded copilot" },
    { icon: KeyRound, label: "JWT + refresh auth" },
    { icon: ShieldCheck, label: "Five-role RBAC" },
    { icon: ShoppingCart, label: "AI Procurement" },
    { icon: Package, label: "Inventory Intelligence" },
    { icon: Warehouse, label: "Warehouse Capacity" },
    { icon: MessagesSquare, label: "Executive Copilot" },
  ],
  tags: ["Python", "FastAPI", "React", "RAG"],
  dashboardId: "pharmachain",
  techStack: [
    "Python",
    "FastAPI",
    "PostgreSQL",
    "pgvector",
    "SQLAlchemy",
    "Pydantic",
    "Alembic",
    "OpenAI API",
    "Sentence Transformers",
    "React",
    "TypeScript",
    "Docker",
    "GitHub Actions",
    "OpenTelemetry",
    "Prometheus",
    "Grafana",
    "Amazon S3",
  ],
};

export const potential: ProjectSummary = {
  slug: "potential",
  name: "Potential",
  eyebrow: "AI engineering case study",
  chip: "Evidence-first AI",
  tone: "sage",
  title: "Potential — Evidence Intelligence for Fairer Hiring",
  description:
    "An AI-assisted interviewing workspace that helps people collect, review and report on evidence without scoring or making hiring decisions.",
  longDescription:
    "Structured outputs, validation and human evidence review keep the product focused on traceable evidence rather than automated judgement.",
  features: [],
  tags: ["React", "TypeScript", "Structured Outputs", "Human-in-the-loop"],
  dashboardId: "potential",
  techStack: [
    "React",
    "TypeScript",
    "TanStack Start",
    "TanStack Router",
    "TanStack Query",
    "Tailwind CSS",
    "Vite",
    "Prisma",
    "PostgreSQL",
    "Clerk",
    "OpenAI Responses API",
    "Structured Outputs",
    "Zod",
    "Zustand",
    "Vitest",
    "GitHub Actions",
  ],
  featured: true,
};

export const operationalAiHub: ProjectSummary = {
  slug: "operational-ai-hub",
  name: "Operational AI Hub",
  eyebrow: "AI workflow orchestration case study",
  chip: "Workflow operations",
  tone: "rose",
  title: "Operational AI Hub — AI Workflow Orchestration & Operations Platform",
  description:
    "A React and TypeScript platform for visualising, simulating and monitoring AI-enabled operational workflows with explicit human approval and failure states.",
  longDescription:
    "It is intentionally a local, deterministic simulation—not a live enterprise workflow engine—so its execution boundaries stay clear.",
  features: [
    { icon: Workflow, label: "Workflow visualisation" },
    { icon: UserCheck, label: "Human approval gate" },
    { icon: ShieldCheck, label: "Failure handling" },
    { icon: ClipboardList, label: "Run history & analytics" },
  ],
  tags: ["React", "TypeScript", "Workflow orchestration", "Human-in-the-loop"],
  dashboardId: "operational-ai-hub",
  techStack: [
    "React",
    "TypeScript",
    "TanStack Start",
    "TanStack Router",
    "Tailwind CSS",
    "Node.js test runner",
    "ESLint",
    "Vite",
  ],
};

export const potentialCapabilities: readonly { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: FileSearch,
    title: "Evidence extraction",
    desc: "Extracts structured, quoted evidence from interview responses.",
  },
  {
    icon: ListChecks,
    title: "Evidence gaps",
    desc: "Identifies competency evidence that still needs exploration.",
  },
  {
    icon: MessagesSquare,
    title: "Adaptive follow-ups",
    desc: "Creates targeted follow-up questions around genuine gaps.",
  },
  {
    icon: ClipboardList,
    title: "Role planning",
    desc: "Builds competency-focused interview plans from role context.",
  },
  {
    icon: FileCheck2,
    title: "Deterministic reports",
    desc: "Composes reports from reviewed evidence rather than an opaque summary.",
  },
  {
    icon: UserCheck,
    title: "Human evidence review",
    desc: "Reviewers can accept, edit, remove, restore and annotate evidence.",
  },
];

export const potentialPrinciples = [
  "Evidence over impressions — capture what was said, including exact quotes.",
  "Humans decide — Potential never scores, ranks or recommends candidates.",
  "Traceability — evidence links back to interview questions, responses and turns.",
  "Validation first — server-side AI calls use Structured Outputs and Zod schemas.",
] as const;

export const potentialResponsibleAI = [
  "Supports human judgement; it does not make hiring decisions.",
  "No automated candidate scoring or ranking.",
  "Exact quotes and interview-turn linkage make evidence inspectable.",
  "Human reviewers control the evidence used in reports.",
] as const;

export const potentialRoadmap = [
  "Connect remaining fixture-backed workspace and report views to the persistence layer.",
  "Extend collaborative review while preserving evidence traceability and human control.",
] as const;

export const potentialLessons = {
  paragraphs: [
    "Potential is designed around a simple boundary: AI can help organise evidence, but people remain responsible for judgement.",
    "That boundary shaped the architecture — structured outputs, validation, evidence traceability, human review and deterministic report composition all support an inspectable workflow.",
  ],
  quote: "Have we collected enough trustworthy evidence to fairly understand this candidate?",
  closing: "The product is deliberately evidence-first rather than decision-automating.",
} as const;

export const potentialGithubUrl = "https://github.com/VDhimar09/potential";
export const pharmaChainGithubUrl =
  "https://github.com/VDhimar09/PharmaChain-AI-Clinical-Supply-Chain-Copilot";
export const operationalAiHubGithubUrl = "https://github.com/VDhimar09/operational-ai-hub";
export const projects: readonly ProjectSummary[] = [
  potential,
  pharmaChain,
  operationalAiHub,
] as const;

export const pharmaChainCaseStudy: ProjectCaseStudy = {
  slug: "pharmachain",
  overview:
    "PharmaChain is an AI clinical supply-chain copilot. It pairs an explainable, rule-based planner with tool traces and validated document evidence so users can inspect how an answer or recommendation was assembled.",
  problem:
    "Inventory, warehouse, shipment and procurement work can be fragmented across operational systems. The product explores a copilot that brings those concerns together without treating a fluent model response as a source of truth.",
  research:
    "The architecture starts from a regulated-domain requirement: recommendations must be inspectable. That drove a deterministic planner, a named tool registry, visible traces, and server-side checks that reject fabricated or unmatched citations.",
  systemDesign:
    "React and TypeScript call a FastAPI API. PostgreSQL, SQLAlchemy, Pydantic and Alembic support the application data layer; pgvector supports retrieval. Documents are chunked and embedded using either OpenAI or local Sentence Transformers, with storage abstracted between local files and Amazon S3.",
  aiWorkflow:
    "Intent detection routes a request to a rule-based planner and registered inventory, warehouse, shipment or procurement tools. The copilot returns supporting evidence and tool traces. PDF ingestion, chunking and pgvector retrieval ground document answers; server-side citation validation prevents unmatched citations from being presented as evidence.",
  myRole:
    "I designed and built the project end-to-end: FastAPI services, the deterministic reasoning and tool layer, RAG pipeline, authentication and access control, and the React/TypeScript interface.",
  keyFeatures: [
    "Explainable reasoning engine with intent detection, planner and tool registry",
    "Tool traces and supporting evidence for inventory, warehouse, shipment and procurement queries",
    "PDF ingestion, chunking, embeddings and pgvector retrieval",
    "Switchable OpenAI and local Sentence Transformer embeddings",
    "JWT access/refresh authentication, bcrypt, five-role permission-based RBAC and audit logging",
    "Opt-in LangGraph workflow with typed state, nodes and procurement approval interrupt",
    "Read-only local MCP inventory server and a GitHub Copilot toolkit with reusable skills, instructions and agents",
    "Pytest suite, GitHub Actions, Docker validation and Docker Compose",
    "Privacy-aware OpenTelemetry, Prometheus and Grafana instrumentation",
  ],
  challenges: [
    "Making natural-language interaction useful while preserving a deterministic, inspectable operational core.",
    "Validating citations on the server so unsupported retrieval claims are not surfaced as evidence.",
    "Keeping document storage portable between local development and S3-backed environments.",
    "Modelling warehouse capacity and cold-chain constraints so the procurement engine can reason over them reliably.",
    "Implementing JWT authentication and role-based access control across procurement, inventory and executive views.",
  ],
  tradeoffs: [
    "The planner is rule-based rather than an LLM decision-maker, trading a broader free-form surface for explainability and auditability.",
    "Embedding providers are switchable so local Sentence Transformers remain available alongside OpenAI embeddings.",
  ],
  lessonsLearned: [
    "Grounded AI needs controls around the model, retrieval and the presentation of evidence.",
    "Observability, tests and access controls are part of the product architecture, not deployment afterthoughts.",
    "A natural-language interface is only as trustworthy as the deterministic reasoning and data beneath it; the copilot's value comes from what it can inspect, not the chat UI alone.",
  ],
  futureImprovements: [
    "Continue extending the tool and evidence surface without weakening citation validation.",
    "Evolve the opt-in LangGraph path with durable checkpointing before positioning it as the primary workflow API.",
    "Evolve deployment and operational monitoring from the existing Docker and telemetry foundations.",
  ],
};

export const potentialCaseStudy: ProjectCaseStudy = {
  slug: "potential",
  overview:
    "Potential is evidence intelligence for fairer hiring: an AI-assisted interview workspace that helps people gather, inspect and report on evidence while preserving human judgement.",
  problem:
    "Interviews can drift toward impressions and incomplete notes. Potential helps an interviewer see what evidence exists, what is missing and which question could usefully follow — without making a decision about a candidate.",
  research:
    "The product is deliberately bounded around evidence, not automated judgement. Exact quotes and linkage to interview question, response and turn are treated as product requirements, enabling people to review what supports a report.",
  systemDesign:
    "Potential is a single TanStack Start application using React and server-side functions for OpenAI Responses API calls, rather than a separate backend service. Structured Outputs and Zod validate AI responses. Clerk provides sign-in and sign-up flows; server-side session verification and a Prisma/PostgreSQL user model establish an identity and persistence foundation. Zustand manages client-side workspace state, while some workspace and report views remain fixture-backed.",
  aiWorkflow:
    "Responses move through four implemented capabilities: evidence extraction, evidence-gap analysis, adaptive follow-up questions and role/competency planning. Outputs are validated, reviewed by a human, then used in deterministic report composition — never in a hire/reject or candidate-score decision.",
  myRole:
    "I designed and built Potential end-to-end, including the evidence-first product boundaries, interview workspace, server-side AI workflow and reporting experience.",
  keyFeatures: [
    "OpenAI Responses API Structured Outputs validated with Zod",
    "Server-side calls with injected fake OpenAI clients for deterministic tests",
    "Vitest suite, GitHub Actions and gated real-model evaluations",
    "Exact-quote evidence traceability across interview question, response and turn",
    "Human evidence review: accept, edit, remove, restore and add notes",
    "Deterministic report composition",
    "Clerk sign-in/sign-up flows, protected routes and server-side session verification",
    "Prisma/PostgreSQL user, workspace, role, candidate and interview persistence foundations",
    "React interview workspace and Zustand state management; selected views still use fixtures",
  ],
  challenges: [
    "Confining AI output to a schema while keeping follow-up questions useful and contextual.",
    "Keeping evidence review human-controlled while preserving traceability through edits.",
    "Testing AI workflows deterministically without turning ordinary CI into a real-model dependency.",
  ],
  tradeoffs: [
    "Potential favours inspectable evidence collection over automated scoring, ranking or recommendations.",
    "Authentication and persistence foundations are implemented, but selected workspace and report surfaces remain fixture-backed rather than implying a fully integrated multi-user product.",
  ],
  lessonsLearned: [
    "Human-in-the-loop design has to be present in data flows and UI controls, not only product copy.",
    "Structured outputs, validation and deterministic tests make AI features easier to reason about.",
  ],
  futureImprovements: [...potentialRoadmap],
};

export const operationalAiHubCaseStudy: ProjectCaseStudy = {
  slug: "operational-ai-hub",
  overview:
    "Operational AI Hub is an AI Workflow Orchestration & Operations Platform that explores how AI-enabled work can be made visible, predictable and human-governed through a modern operations interface.",
  problem:
    "Operational AI needs more than a decision: teams need to see where a workflow is, pause it for approval and understand when execution has failed.",
  research:
    "The project treats deterministic behaviour, explicit approval and failure visibility as product requirements. It deliberately models those concerns locally instead of implying a connection to live enterprise systems.",
  systemDesign:
    "React and TypeScript provide a TanStack Start application with file-based routing. A local workflow-simulation module validates workflow structure, advances typed run and step states, records events and calculates run analytics; the UI renders those states as workflow, approval and history views.",
  aiWorkflow:
    "A sample workflow progresses through trigger, analysis, risk assessment, human approval and resolution. Simulation pauses at the approval gate. Approval continues downstream steps; rejection records the decision and prevents their execution. Injected failures and invalid failure-step identifiers resolve to visible failed runs rather than false success.",
  myRole:
    "I designed and built the workflow visualisation, deterministic simulation and human-oversight flows, including the validation and automated checks around their state transitions.",
  keyFeatures: [
    "Workflow visualisation and a sample workflow-builder interface",
    "Deterministic local execution with step status and session-level run history",
    "Explicit human approval and rejection gates",
    "Failure injection and invalid failure-step handling",
    "Event history and calculated workflow analytics",
    "Automated Node.js tests for completion, approval, rejection, failure and analytics scenarios",
    "ESLint and production-build validation",
  ],
  challenges: [
    "Representing an operational lifecycle clearly without disguising a local simulation as a live workflow engine.",
    "Ensuring rejected approval halts downstream execution and failure paths never look complete.",
    "Keeping run history and analytics consistent with the underlying event stream.",
  ],
  tradeoffs: [
    "The platform simulates a fixed local workflow; it does not execute real operational actions or integrate enterprise systems.",
    "Run history is session-level rather than durable, multi-user workflow persistence.",
  ],
  lessonsLearned: [
    "Human approval is most useful when it is a first-class execution state, not a retrospective audit note.",
    "Reliable workflow UX depends on making failure and waiting states as visible as completion.",
  ],
  futureImprovements: [
    "Add durable workflow history, step-level failure explanations and reliability metrics.",
    "Introduce configurable workflows and external-system integrations only with appropriate security and approval controls.",
  ],
};
