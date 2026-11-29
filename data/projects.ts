import type { Project } from "@/types/content";

/** File extension of the screenshots in public/images/projects (named after each project id). */
const IMAGE_FILES: Readonly<Record<string, string>> = {
  "ai-workflow-automation-engine": "AIWorkflowAutomationEngine.png",
  "ed3c-double-seven": "3DGC.png",
  "private-knowledge-base-ai": "Advanced-Rag.png",
  "ai-eval-playground": "EvalPlayground.png",
  "ai-resume-builder": "AI-Resume Builder.webp",
  shopsmart: "Shopsmart.png",
  aurel: "Aurel.png",
  "form-01": "Form01.png",
};

const entries: Omit<Project, "image" | "categoryIds">[] = [
  {
    id: "ai-workflow-automation-engine",
    title: "AI Workflow Automation Engine",
    category: "AI Automation",
    overview: "Transforms natural language requests into executable workflows.",
    problem: "Manually selecting and configuring workflows for each request.",
    solution:
      "AI understands the user's intent, determines the suitable workflow and orchestrates its execution through n8n.",
    features: [
      "AI intent detection",
      "Workflow selection engine",
      "n8n workflow orchestration",
      "Document processing",
      "CSV analysis and reporting",
      "Execution monitoring and logs",
      "Analytics dashboard",
      "Webhook-based communication",
    ],
    architecture:
      "Event-driven architecture. A modular full-stack SaaS interface communicates via REST APIs and webhooks with a self-hosted n8n instance.",
    stack: [
      "Next.js (App Router)",
      "TypeScript",
      "Tailwind CSS",
      "Express.js",
      "Supabase (PostgreSQL/Storage)",
      "n8n",
      "Mistral AI",
      "Groq",
      "Docker",
    ],
    contribution:
      "Built the full-stack platform from UI to backend webhooks, integrated Mistral and Groq for intent parsing, and orchestrated the n8n pipelines.",
    liveUrl: "https://ai-automation-engine-eight.vercel.app/",
    videoUrl: "https://www.loom.com/share/38fa1871e948439cae7e500afaabe456",
  },
  {
    id: "ed3c-double-seven",
    title: "ED3C: Eternal Design (Double Seven)",
    category: "Full-Stack Web App / SaaS",
    overview:
      "A 3D customization SaaS for memorial design, such as gravestones and urns.",
    problem:
      "The business struggled with slow, manual design revisions, unpaid partial orders and confusing customer specifications.",
    solution:
      "A real-time, self-serve WebGL design platform for customers, with a Kanban order management system for admins.",
    features: [
      "Interactive 3D WebGL design tool (textures and elements)",
      "Kanban order management",
      "Real-time messaging hub",
      "Role-based access control",
      "Digital receipt validation for payments",
      "Recharts-powered analytics dashboard",
      "Template design manager",
    ],
    architecture:
      "A real-time 3D frontend connected to an Express API and a PostgreSQL database, with payment validation backed by Supabase storage.",
    stack: [
      "React.js",
      "Zustand",
      "Tailwind CSS",
      "React Three Fiber (Drei)",
      "Node.js",
      "Express.js",
      "Supabase (PostgreSQL, Auth, Storage)",
    ],
    contribution:
      "Built the entire end-to-end system: UI, 3D visualization, API and database. Migrated it from a Firebase (NoSQL) architecture to a relational PostgreSQL model.",
    challenges:
      "Enforced payment validation and moved from NoSQL to PostgreSQL so inventory, complex orders and users could be handled accurately.",
    liveUrl: "https://threedgc.onrender.com",
  },
  {
    id: "private-knowledge-base-ai",
    title: "Private Knowledge Base AI (Advanced RAG)",
    category: "AI Web App",
    overview:
      "Lets users upload PDFs and chat with their data through a RAG pipeline.",
    problem:
      "AI answers that hallucinate instead of relying on the user's own documents.",
    solution:
      "Answers are grounded in user-provided documents, with sources shown.",
    features: [
      "PDF upload and processing",
      "Real-time AI chat",
      "RAG pipeline",
      "Hybrid search (vector similarity and keyword)",
      "Source citations and highlighting",
      "Confidence scores",
    ],
    architecture:
      "A React frontend separated from an Express backend. Documents are chunked, embedded with Mistral AI and stored in a vector database for similarity search.",
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Express.js",
      "Supabase (PostgreSQL + pgvector)",
      "Mistral AI (embeddings and generation)",
    ],
    contribution:
      "Full-stack development: the pgvector database schema, the chunking and embedding pipeline, and the chat UI that displays citations.",
    liveUrl: "https://advanced-rag.vercel.app/dashboard",
  },
  {
    id: "ai-eval-playground",
    title: "AI Systems Evaluation Playground",
    category: "AI Web App",
    overview:
      "An evaluation platform for comparing LLM responses in real time. It explores AI system behavior, prompt effectiveness and model performance.",
    features: [
      "Multi-model concurrent execution",
      "Side-by-side comparison",
      "Latency tracking",
      "Token usage estimation",
      "Experiment saving",
      "Response ranking system",
    ],
    architecture:
      "A multi-model API orchestrator backend feeding a responsive SaaS UI.",
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Express.js",
      "Supabase (PostgreSQL)",
      "Mistral AI",
      "Groq",
    ],
    contribution:
      "Designed the evaluation metrics UI, integrated multiple LLM provider APIs concurrently and built the experiment storage schema.",
    liveUrl: "https://ai-eval-playground.vercel.app/",
  },
  {
    id: "ai-resume-builder",
    title: "AI-Resume Builder",
    category: "Web App",
    overview:
      "Streamlines resume creation by using LLMs to suggest relevant skills based on job titles.",
    features: [
      "AI-generated skill suggestions",
      "Customizable templates",
      "PDF export",
      "Save and load resumes",
    ],
    stack: [
      "React.js",
      "Tailwind CSS",
      "Express.js",
      "Mistral AI",
      "Firebase (Firestore, Auth)",
    ],
    liveUrl: "https://ai-rb-haee.onrender.com",
  },
  {
    id: "shopsmart",
    title: "E-Commerce (Shopsmart)",
    category: "Web App",
    overview: "A modern e-commerce platform that avoids heavy CMS tools.",
    features: [
      "API-based product catalog",
      "Add-to-cart and quantity management",
      "Secure checkout",
      "Order confirmation screens",
    ],
    stack: ["React.js", "Tailwind CSS", "Firebase (Auth/Tracking)", "Stripe API"],
    liveUrl: "https://e-commerce-gkjf.onrender.com",
  },
  {
    id: "aurel",
    title: "AUREL — Premium Automotive Concept",
    category: "Brand & Web Design",
    overview:
      "An editorial-style digital showcase for AUREL, a fictional premium performance automotive brand featuring its original Concept One vehicle.",
    problem:
      "Automotive design concepts need more than static product images to communicate their identity, proportions, materials, and performance vision.",
    solution:
      "Created an immersive automotive brand experience that presents Concept One through cinematic imagery, editorial typography, interactive storytelling, and carefully structured product sections.",
    features: [
      "Premium automotive brand identity",
      "Cinematic hero presentation",
      "Interactive vehicle design showcase",
      "Automotive silhouette and detailing sections",
      "Performance specifications presentation",
      "Multiple vehicle viewing angles",
      "Editorial image gallery",
      "Scroll-driven animations",
      "Responsive design",
    ],
    architecture:
      "A component-based frontend experience built around an editorial landing page, reusable content sections, and scroll-driven visual interactions.",
    stack: ["Next.js", "React", "TypeScript", "GSAP"],
    contribution:
      "Designed and developed the complete frontend experience, including the fictional automotive brand presentation, vehicle showcase, visual storytelling, responsive layouts, and motion interactions.",
    liveUrl: "https://aurel-liart.vercel.app/",
  },
  {
    id: "form-01",
    title: "FORM / 01 — Performance Sneaker Concept",
    category: "Brand & Web Design",
    overview:
      "An editorial product showcase for FORM / 01, a fictional performance footwear brand introducing its original Meridian sneaker in three distinct colorways.",
    problem:
      "Product presentations often rely on basic product galleries that fail to communicate the design philosophy, construction details, materials, and visual identity of a product.",
    solution:
      "Developed a premium digital product experience that presents the Meridian sneaker through cinematic visuals, detailed design breakdowns, material showcases, and interactive colorway exploration.",
    features: [
      "Original sneaker brand concept",
      "Cinematic product reveal",
      "Interactive sneaker showcase",
      "Silhouette and construction breakdown",
      "Material and component presentation",
      "Three product colorways: STONE, VOLT, and EARTH",
      "Product design specifications",
      "Interactive product navigation",
      "Responsive editorial layouts",
    ],
    architecture:
      "A component-based frontend product experience organized into visual storytelling sections, reusable product components, and interactive colorway presentations.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"],
    contribution:
      "Designed and developed the frontend product experience, including the fictional footwear brand presentation, sneaker showcase, material breakdowns, colorway sections, responsive layouts, and interactive navigation.",
    liveUrl: "https://form-01-psi.vercel.app/",
  },
];

/** Directory categories per project (ids from data/projectCategories.ts). The first is the main one. */
const CATEGORY_IDS: Readonly<Record<string, string[]>> = {
  "ai-workflow-automation-engine": ["ai", "fullstack"],
  "ed3c-double-seven": ["fullstack", "interactive3d"],
  "private-knowledge-base-ai": ["ai", "fullstack"],
  "ai-eval-playground": ["ai"],
  "ai-resume-builder": ["ai", "fullstack"],
  shopsmart: ["fullstack"],
  aurel: ["brand"],
  "form-01": ["brand"],
};

export const projects: Project[] = entries.map((entry) => {
  const file = IMAGE_FILES[entry.id];
  return {
    ...entry,
    categoryIds: CATEGORY_IDS[entry.id] ?? [],
    image: file ? encodeURI(`/projects/${file}`) : undefined,
  };
});