// data/projects.ts
export interface Project {
    id: string;
    title: string;
    description: string; // short version
    longDescription?: string; // full details
    image: string;
    tags: string[];
  }
  
  export const projects: Project[] = [
    {
      id: "adaptive-reconciliation",
      title: "Adaptive Insurance Reconciliation & Analytics System",
      description: "Adaptive Reconciliation System. for reinsurance document processing and fraud detection.",
      longDescription: `
  As an Senior AI engineer, I developed a federated AI-driven reconciliation engine for reinsurance. ATHAS integrates the Multi-Modal Treaty & Bordereaux Ingestion Layer (MTBIL), the Adaptive Bordereaux Classification Engine (ABCE), and the Hierarchical Treaty-Concordance Verification System (HTCVS). Together, these modules harmonize treaty contracts, load canonical premium & claims data into BigQuery via the BFRL loader, and detect fraud using AI-powered analytics..
      `,
      image: "/mh_adaptive_bordereaux.png",
      tags: [
        "LLMs",
       "Python","FastAPI","BigQuery","AI/ML","Fraud Analytics","OCR","ETL Pipelines","Reinsurance",
        "APIs",
        "Analytics Engineering",
        "Data Analysis",
        "Agile"
      ],
    },
    {
      id: "snapshot-ai",
      title: "Snapshot AI - Enterprise Document Intelligence Platform",
      description:
        "Enterprise-grade Document AI system enabling natural language question answering, semantic search, research assistance, and performance tracking across large volumes of documents.",
      longDescription: `
Architected and deployed Snapshot AI, an enterprise Document Intelligence platform adopted by organisations for large-scale document analysis and research. The system empowers users to ask natural language questions over unstructured documents, perform Google-style semantic search, and track research performance in real time. Built on a custom LLM framework with LangGraph and LangChain integration, Snapshot abstracts away complexity while ensuring scalability, security, and developer-friendly embedding via a reusable web component (<snapshot-interface />). Designed for enterprise adoption, it reduces manual research effort, accelerates knowledge discovery, and provides measurable performance insights across business units.
      `,
      image: "/ca_snapshot.png",
      tags: ["Python","RAG", "LangGraph", "LangChain", "LLMOps", "System Design",],
    },
    {
      id: "audracle",
      title: "Audracle | Real-Time AI Audio Recognition Engine",
      description:
        "Real-time AI Audio Recognition Engine for real-time audio recognition delivering real-time radio airplay recognition with deep learning, neural networks, and a dedicated ML inference manager for seamless decision-making.",
      longDescription: `
  Developed Audracle, the central intelligence engine of RadioAdSpread’s ecosystem. Audracle combines advanced deep learning, neural networks, and expert systems to analyze and recognize FM radio airplay with unmatched accuracy. At its core, the Audracle Artificial Intelligence Engine processes raw audio data in real time, converting diverse inputs into high-fidelity, lossless representations for analysis. Complementing this, the Audracle Machine Learning Inference Manager orchestrates inference execution, wrangling data streams and enabling low-latency predictions and seamless distribution across the ecosystem. By unifying training, inference, and distribution into a cohesive pipeline, Audracle delivers precision audio intelligence, reduces manual monitoring, and drives real-time ad verification and insights for broadcasters and advertisers.
      `,
      image: "/project-iot.png",
      tags: ["Python","Golang",
  "Deep Learning",
  "Neural Networks",
  "Machine Learning",
  "Audio Processing",
  "Real-Time AI",
  "Inference Engine",
  "Expert Systems",
  "Data Processing",
  "Data Distribution",
  "AdTech",
  "AI Systems Design"],
    },
    {
      id: "clive-ai",
      title: "Clive AI – Cross-App Conversational Assistant",
      description:
        "An AI-powered personal assistant that integrates with users’ favorite apps, consolidating them into a single interface and enabling speech-driven interactions for tasks like ride-hailing, payments, social media, and calendar management.",
      longDescription: `
  Led the AI design and development of Clive AI, a cross-application assistant designed to unify users’ digital lives by consolidating multiple apps into a single, speech-driven interface. Instead of opening individual apps, users simply say commands like “Hi Clive! Order me an Uber” or “Send ₦10,000 to @johndoe_ on Twitter,” and Clive executes the request via its Clive Integration Module (CIM). The CIM acts as a persistent routing layer, translating structured commands from the AI conversational system into API calls to partner services (Uber, Twitter, Instagram, Google, Microsoft, etc.), and returning actionable responses. Beyond execution, Clive personalizes digital experiences — surfacing positive tweets on demand, fetching IG reels, consolidating calendar data for wellbeing reminders, and adapting to user context over time. Built on strong software foundations and human-centric design, Clive AI demonstrates how AI can drive tangible personal impact by merging NLP, API integrations, and adaptive personalization into a seamless assistant experience.
      `,
      image: "/cliveai.jpeg",
      tags: [
        "Python",
  "Golang",
  "AI Assistants",
  "Conversational AI",
  "Deep Learning",
  "Neural Networks",
  "Machine Learning",
  "Prompt Engineering",
  "Speech Recognition",
  "API Integrations",
  "Social Media APIs",
  "Productivity AI",
  "System Design",
  "Personalization",
  "Human-Centric AI"
      ],
    }
  ];
  