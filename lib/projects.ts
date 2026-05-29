export type AccentColor = 'primary' | 'tertiary' | 'secondary'
export type VisualSlot = 'web-app' | 'ai-bot'
export type ProjectStatus = 'in-development'

export interface RoadmapPhase {
  phase: string
  description: string
  items: string[]
}

export interface Screenshot {
  src: string
  alt: string
  caption: string
}

export interface Project {
  id: string
  title: string
  company: string
  period: string
  role: string
  shortDescription: string
  overview: string[]
  challenge: string
  impact: string
  highlights: string[]
  tags: string[]
  accentColor: AccentColor
  imageSrc: string | null
  imageAlt: string
  imageRight: boolean
  visualSlot?: VisualSlot
  status?: ProjectStatus
  roadmap?: RoadmapPhase[]
  screenshots?: Screenshot[]
}

export const PROJECTS: Project[] = [
  {
    id: 'onte-ai',
    title: 'O.N.T.E – Personal AI Ecosystem',
    company: 'Personal Project',
    period: 'May 2026 – Present',
    role: 'Solo Developer',
    shortDescription:
      'A fully automated personal AI assistant connecting WhatsApp, Telegram, and Google Calendar with human-in-the-loop approval, anti-detection heuristics, and Redis-backed context memory.',
    overview: [
      'Built O.N.T.E (Operational Neural Thinking Engine) as a personal AI ecosystem running on WSL Ubuntu 24.04, integrating WhatsApp, Telegram, and Google Calendar into a single AI-powered pipeline — fully automated with human control as the override layer.',
      'Designed a multi-layered message processing architecture: deduplication at ingestion, debounce buffering per sender, a global FIFO queue with 5–15 second inter-sender jitter, and per-JID rate limiting — all coordinated so AI responses feel human-paced and natural.',
      'Implemented a human-in-the-loop approval flow via Telegram: when the AI detects scheduling intent embedded in WhatsApp messages, it routes parsed event details to the owner as an inline keyboard prompt (Confirm / Reject), then auto-inserts into Google Calendar on approval.',
      'Built a full Telegram command center with a layered security model — guardCommand, guardMessage, and guardCallback functions at every handler boundary. Unauthorized access attempts are silently dropped or met with popups, while the owner receives automatic notifications with chat ID, username, and timestamp.',
    ],
    challenge: 'Orchestrating multi-platform AI flows with human approval without sacrificing response naturalness',
    impact: 'Zero-intervention scheduling and messaging with human-in-the-loop control, running daily as a personal tool',
    highlights: [
      'Implemented Baileys-based WhatsApp bridge with auto-reconnect, session persistence, and markOnlineOnConnect: false',
      'Built debounce + global queue pipeline — sequential processing with realistic 5–15s inter-sender jitter',
      'Designed AI-based schedule extractor using OpenRouter to parse natural-language messages into structured event JSON',
      'Integrated Google Calendar API v3 with OAuth2 for automatic event creation post-approval',
      'Implemented Redis context memory per contact — 10-message rolling window, 24h TTL, separate 7-day owner context for Telegram',
      'Built whitelist v2 with name aliases, live disk reads (no restart needed), and natural-language management via AI',
      'Designed dual system prompt architecture — limited WA persona vs. full-capability Telegram AI with no topic restrictions',
      'Security hardened Telegram command center: per-handler guards, silent drops, and owner notifications with metadata',
    ],
    tags: ['Node.js', 'Baileys', 'OpenRouter', 'Redis', 'Telegram Bot API', 'Google Calendar API', 'WhatsApp'],
    accentColor: 'primary',
    imageSrc: null,
    imageAlt: '',
    imageRight: true,
    visualSlot: 'ai-bot',
    status: 'in-development',
    roadmap: [
      {
        phase: 'Phase 1 — Agentic Action Layer',
        description:
          'Transitioning O.N.T.E from a conversational system to an action-capable agent — able to execute real tasks directly from natural language, not just respond to them.',
        items: [
          'Structured intent-to-action pipeline replacing pattern-based detection',
          'Real-time context awareness before responding to time-sensitive queries',
          'Mid-conversation capture and routing to persistent storage',
          'Unified automation gateway bridging all downstream integrations',
        ],
      },
      {
        phase: 'Phase 2 — Workflow Automation Integration',
        description:
          'Extending O.N.T.E\'s reach into real-world task execution — composing communications, generating documents, and orchestrating multi-step workflows from a single message.',
        items: [
          'Natural language to outbound communication — compose and send on behalf of the owner',
          'Cloud document and structured note generation on demand',
          'File handling with instant shareable link delivery back to chat',
          'Automated daily intelligence briefings delivered proactively each morning',
          'Event-driven follow-up reminders tied to calendar entries',
        ],
      },
      {
        phase: 'Phase 3 — Persistent Memory Layer',
        description:
          'Moving beyond session-scoped context toward a long-term memory system — enabling O.N.T.E to retain preferences, relationship context, and behavioral patterns across all interactions.',
        items: [
          'Embedded persistent store with zero operational overhead',
          'Owner preference retention that compounds over time',
          'Contact and relationship graph with contextual metadata',
          'Behavioral pattern recognition across scheduling and communication habits',
          'In-conversation memory read and write accessible to the AI at inference time',
        ],
      },
      {
        phase: 'Phase 4 — Proactive Intelligence',
        description:
          'Shifting O.N.T.E from a reactive assistant to one that anticipates needs — surfacing the right information at the right moment without being prompted.',
        items: [
          'Automated morning briefings with a full day\'s context delivered at a consistent time',
          'Pre-event reminders with relevant details surfaced ahead of schedule',
          'Weekly schedule previews initiated without user request',
          'Passive monitoring for unattended communications with owner alerts',
        ],
      },
      {
        phase: 'Phase 5 — Multi-modal Input',
        description:
          'Expanding the input surface beyond text — enabling O.N.T.E to understand voice, images, and documents as naturally as written messages.',
        items: [
          'Voice input transcription and processing as a first-class interaction mode',
          'Visual content comprehension for images and rich media',
          'Structured data extraction from documents and receipts, routed to persistent storage',
        ],
      },
      {
        phase: 'Phase 6 — Development Environment Bridge',
        description:
          'Extending O.N.T.E into the software development workflow — enabling code-aware assistance and repository interaction through the same conversational interface.',
        items: [
          'Agent communication protocol research and architecture design',
          'Repository analysis and code review accessible through natural conversation',
          'Development task delegation with structured result summaries returned to chat',
        ],
      },
    ],
  },
  {
    id: 'textilindo-ai',
    title: 'AI Customer Service System',
    company: 'PT Textilindo',
    period: 'Dec 2025 – Present',
    role: 'AI Engineer & System Analyst (Contract)',
    shortDescription:
      'End-to-end AI customer service system combining a fine-tuned LLM, a dual-knowledge-base RAG pipeline, and a live ERP integration layer — designed so the model never fabricates pricing, stock, or product data.',
    overview: [
      'Designed and delivered a full AI-powered customer service pipeline for a textile manufacturer, replacing manual inquiry handling with a system capable of answering questions about products, availability, pricing, and company policy — all grounded in live business data.',
      'Fine-tuned Meta-Llama-3-8B-Instruct with 4-bit QLoRA to adapt the model exclusively to communication style and customer service tone. Business facts — product specs, pricing, stock — were deliberately kept out of model weights and handled at inference time through retrieval and live data lookups, preventing the model from hallucinating information it was never trained on.',
      'Architected a dual-knowledge-base RAG pipeline with two distinct corpora: one for operational and company information (addresses, policies, operating hours, shipping terms), and one for static product catalog data (fabric types, material characteristics, standard specifications). Both are indexed with TF-IDF vectorization and retrieved via cosine similarity at inference time, with top-k results injected directly into the generation context.',
      'Built an n8n-based automation layer as a read-only ERP proxy. Incoming requests are validated, routed by action type, and forwarded to the live ERP system. Product search supports both exact-match and fuzzy fallback to maximize recall, while a dedicated response sanitizer strips all internal fields — supplier references, cost margins, internal IDs — before the data is passed to the language model. This ensures the model only ever sees customer-safe, normalized product information.',
      'Implemented a three-phase conversation state machine — Discovery, Awaiting Color Selection, and Detail — enabling coherent multi-turn product inquiry flows. Semantic intent parsing is performed in a single LLM call that simultaneously extracts intent category, product reference, and color preference, avoiding the latency cost of a separate classification model. The orchestration layer decides whether to invoke the RAG retriever, the ERP proxy, or both, based on intent and current conversation phase.',
    ],
    challenge: 'Grounding a generative model in volatile, real-time business data without hallucination',
    impact: 'A fully automated CS pipeline where every price, stock figure, and product variant is sourced live — the model cannot fabricate what it does not know',
    highlights: [
      'Fine-tuned Meta-Llama-3-8B-Instruct with 4-bit QLoRA — style and tone adaptation only, no business facts baked into weights',
      'Built dual-corpus RAG pipeline: one knowledge base for operational facts, one for static product catalog — both indexed with TF-IDF and retrieved via cosine similarity',
      'Designed n8n automation layer as a read-only ERP proxy with structured action routing and input validation',
      'Implemented exact-match → fuzzy fallback search strategy to maximize product retrieval recall without false positives',
      'Built a data sanitizer stage that strips internal fields from ERP responses before they reach the language model — preventing accidental data exposure',
      'Normalized multi-variant product responses (color codes, stock quantities, pricing tiers) into a flat structure consumable by the generation prompt',
      'Designed a three-phase conversation state machine (Discovery → Color Selection → Detail) for coherent multi-turn product inquiry flows',
      'Semantic intent parsing in a single LLM call — extracts intent, product reference, and color preference simultaneously',
      'Anti-hallucination guarantee: live data fields (price, stock) are always sourced from the ERP layer; the model is instructed to decline rather than fabricate',
      'Led end-to-end stakeholder requirements gathering, system design, validation, and delivery as sole AI engineer',
    ],
    tags: ['Python', 'LLaMA 3', 'QLoRA', 'PEFT', 'RAG', 'TF-IDF', 'n8n', 'State Machine', 'ERP Integration', 'REST API'],
    accentColor: 'primary',
    screenshots: [
      {
        src: '/screenshots/n8n-textilindo.png',
        alt: 'n8n automation workflow for ERP proxy layer in the Textilindo AI Customer Service System',
        caption: 'Automation workflow acting as a read-only ERP proxy — handling input validation, action routing, exact-to-fuzzy product search fallback, response normalization, and unified error formatting before data reaches the language model.',
      },
    ],
    imageSrc: '/screenshots/cover-image-textil-csai.png',
    imageAlt: 'System architecture diagram for an AI customer service system with RAG and ERP integration',
    imageRight: false,
  },
  {
    id: 'surya-toto-calibration',
    title: 'Calibration Management System',
    company: 'PT Surya Toto Indonesia',
    period: 'Aug 2024 – Dec 2024',
    role: 'Intern Full Stack Developer',
    shortDescription:
      'Web-based calibration tracking system for production equipment with RBAC, automated reminders, and an immutable audit trail for compliance.',
    overview: [
      'Developed a web-based calibration management system for production equipment, working directly with QA and Maintenance teams throughout the full development lifecycle.',
      'The existing process was entirely manual — technicians tracked calibration schedules on spreadsheets with no automated reminders, no audit trail, and no centralized visibility across the facility.',
      'Built a responsive full-stack application using Rust on the backend and vanilla JavaScript on the frontend, with MongoDB as the data store for flexible equipment and calibration record schemas.',
      'Implemented role-based access control (RBAC) so only authorized personnel could create or update calibration records, with an immutable audit log capturing every state change — a critical requirement for ISO compliance audits.',
    ],
    challenge: 'Manual calibration tracking with no audit trail or compliance readiness',
    impact: 'Reduced manual input, improved traceability and compliance readiness for QA & Maintenance',
    highlights: [
      'Built full-stack calibration tracking system using Rust (backend) and JavaScript (frontend)',
      'Implemented RBAC with role-separated access for QA, Maintenance, and Admin roles',
      'Developed automated email reminders triggered before calibration due dates',
      'Created immutable audit logging capturing every record state transition',
      'Built responsive real-time dashboard for calibration status monitoring across the facility',
      'Collaborated directly with QA and Maintenance stakeholders throughout the project',
    ],
    tags: ['Rust', 'MongoDB', 'HTML', 'CSS', 'JavaScript'],
    accentColor: 'tertiary',
    imageSrc: '/screenshots/cover-image-toto.png',
    imageAlt: 'Dashboard interface for calibration management and compliance tracking',
    imageRight: true,
  },
  {
    id: 'ecsconstruksi-webapps',
    title: 'Internal Web App Suite',
    company: 'PT Ecsconstruksi',
    period: 'Mar 2025 – Sep 2025',
    role: 'Freelance Full Stack Developer',
    shortDescription:
      'End-to-end internal web applications for a construction company, delivered as sole developer with rapid stakeholder-aligned delivery.',
    overview: [
      'Led end-to-end development of scalable internal web applications for a construction company, serving as the sole developer responsible for architecture, implementation, and delivery.',
      'Worked directly with multiple stakeholders across departments to gather requirements, define workflows, and iterate rapidly on functionality — balancing delivery speed with long-term maintainability.',
      'Built responsive, production-ready systems using HTML, CSS, JavaScript, and Tailwind CSS for the frontend with MySQL for structured relational data management.',
      'Delivered all systems on time with full stakeholder sign-off, with post-deployment support through the end of the engagement.',
    ],
    challenge: 'Rapid delivery with cross-functional stakeholder alignment across departments',
    impact: 'Responsive, production-ready systems delivered on time with zero post-launch rework',
    highlights: [
      'Sole developer responsible for full-stack architecture, implementation, and delivery',
      'Conducted requirements gathering and iterative design reviews with multi-department stakeholders',
      'Built responsive UI with Tailwind CSS ensuring consistent cross-device experience',
      'Designed and implemented MySQL schemas optimized for each department\'s operational workflows',
      'Managed project timeline independently — delivered on schedule with full sign-off',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'MySQL'],
    accentColor: 'secondary',
    imageSrc: null,
    imageAlt: '',
    imageRight: false,
    visualSlot: 'web-app',
  },
]

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id)
}
