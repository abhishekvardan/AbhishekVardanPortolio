export interface Project {
    id: number;
    title: string;
    subtitle: string;
    overview: string;
    whatItDoes: string[];
    features: string[];
    techStack: string[];
    impact: string[];
    color: string;
    image: string;
    githubUrl?: string; // Kept for backward compatibility
    demoUrl?: string;
    screenshots?: string[];

    // Deep Dive Fields (Optional)
    problemStatement?: string;
    solution?: string;
    userRoles?: { role: string; benefits: string }[];
    architecture?: { name: string; description: string }[];
    coreModules?: { title: string; purpose: string; features: string[] }[];
    githubLinks?: { label: string; url: string }[]; // Support for multiple repos
}

export const projects: Project[] = [
    {
        id: 1,
        title: "AgriConnect",
        subtitle: "AI-Powered Agricultural Intelligence & Operations Platform",
        overview: "AgriConnect is a full-scale digital agriculture ecosystem designed to solve real-world problems faced by farmers, agribusinesses, and agricultural stakeholders. The platform combines AI, data, and multi-role web & mobile applications to improve crop quality assessment, market access, financial management, and operational efficiency in agriculture.",
        problemStatement: "Agriculture faces multiple systemic issues: Farmers lack real-time insights about crop quality and pricing, suffer from heavy dependency on manual inspections and middlemen, have poor access to markets and tenders, and struggle with fragmented tools for finance and logistics. Additionally, limited digital adoption due to language barriers hinders progress.",
        solution: "AgriConnect digitizes and intelligently connects all these fragmented processes into one ecosystem. It consists of 3 web platforms and 1 mobile application, each built for a specific user role, all connected through shared services and data.",
        whatItDoes: [
            "Provides AI-based crop and quality analysis.",
            "Delivers agriculture-related news and advisories.",
            "Includes a client portal for stakeholders.",
            "Integrates voice-based AI agents for accessibility."
        ],
        features: [
            "AI-powered image grading",
            "Voice-enabled assistant",
            "Role-based Client Portal",
            "Real-time news aggregation"
        ],
        techStack: ["Flutter", "Node.js", "FastAPI", "Python", "React", "AI Models"],
        impact: [
            "Reduces dependency on intermediaries",
            "Improves farmer income visibility",
            "Enhances trust via quality transparency",
            "Increases accessibility via voice & mobile-first design"
        ],
        color: "#16a34a", // Green-600
        image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=80&w=2070&auto=format&fit=crop",
        screenshots: [
            "https://images.unsplash.com/photo-1625246333195-bf40444db568?auto=format&fit=crop&q=80&w=1600",
            "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?auto=format&fit=crop&q=80&w=1600"
        ],
        userRoles: [
            { role: "Farmers", benefits: "Crop management, selling produce, finance tracking." },
            { role: "Agribusiness Clients", benefits: "Quality analysis, procurement insights." },
            { role: "Support & Operations", benefits: "Onboarding, issue resolution." },
            { role: "Stakeholders", benefits: "Analytics and ecosystem reporting." }
        ],
        coreModules: [
            {
                title: "1. AgriConnect AI Website (Intelligence)",
                purpose: "Public-facing intelligence layer.",
                features: ["AI-based crop quality analysis", "Voice-enabled AI assistant", "Real-time agriculture news"]
            },
            {
                title: "2. Client Portal (Business)",
                purpose: "For agribusinesses and enterprise clients.",
                features: ["Monitor crop quality reports", "Procurement data analytics", "Role-based access controls"]
            },
            {
                title: "3. Support Portal (Operations)",
                purpose: "Internal system for platform operations.",
                features: ["User onboarding management", "Issue tracking (Tickets)", "Platform health monitoring"]
            },
            {
                title: "4. Mobile App (Farmers)",
                purpose: "Farmer-first mobile experience for daily operations.",
                features: ["Upload crop/yield data", "Manage tenders and buyers", "Offline-friendly design"]
            }
        ],
        githubLinks: [
            { label: "AI Website", url: "https://github.com/your-username/agriconnect-ai" },
            { label: "Client Portal", url: "https://github.com/your-username/agriconnect-client-portal" },
            { label: "Support Portal", url: "https://github.com/your-username/agriconnect-support" },
            { label: "Mobile App", url: "https://github.com/your-username/agriconnect-mobile" }
        ]
    },
    {
        id: 2,
        title: "AI-Driven Geopolitical News",
        subtitle: "Automated Contextual Narratives",
        overview: "A news platform that automatically generates, analyzes, and presents geopolitical stories using AI, helping users understand global events with context rather than raw headlines.",
        whatItDoes: [
            "Fetches and processes geopolitical news from APIs.",
            "Uses AI to generate summarized and contextual stories.",
            "Presents stories through a clean, card-based UI."
        ],
        features: [
            "AI-generated geopolitical narratives",
            "Structured story models (region, actors, impact)",
            "Debug and transparency view for AI outputs"
        ],
        techStack: ["Flutter", "News APIs", "Gemini", "LLMs"],
        impact: [
            "Converts complex global events into understandable insights",
            "Reduces information overload",
            "Enhances awareness with minimal user effort"
        ],
        color: "#dc2626", // Red-600
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" // Global Network/Earth
    },
    {
        id: 3,
        title: "AI with Finance",
        subtitle: "Intelligent Personal Finance Assistant",
        overview: "AI with Finance is a privacy-focused personal finance application that helps users understand, plan, and optimize their finances using AI-driven insights.",
        whatItDoes: [
            "Analyzes transaction history (1–12 months).",
            "Categorizes expenses automatically.",
            "Generates monthly budgets and forecasts.",
            "Provides financial advice tailored to income patterns."
        ],
        features: [
            "On-device ML for transaction categorization",
            "Budget planning using rules like 50/30/20",
            "Expense smoothing and anomaly detection",
            "Emergency fund and debt planning",
            "Visual charts and insights"
        ],
        techStack: ["Flutter", "TensorFlow Lite", "MERN Stack"],
        impact: [
            "Empowers middle-class and low-income users",
            "Improves financial discipline",
            "Preserves user privacy with on-device AI"
        ],
        color: "#2563eb", // Blue-600
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Intelligent Budget Planner",
        subtitle: "Advanced AI Module",
        overview: "An advanced budgeting engine built as a core intelligence layer for financial planning applications.",
        whatItDoes: [
            "Predicts income and expenses using historical trends.",
            "Dynamically allocates budget categories.",
            "Adjusts plans monthly using feedback loops."
        ],
        features: [
            "Weighted trend-based income prediction",
            "Category caps and benchmarks",
            "Multi-month forecasting",
            "Fallback ML pipeline for long-term users"
        ],
        techStack: ["Python-based analytics", "ML pipelines", "Finance App Integration"],
        impact: [
            "Produces realistic, adaptive budgets",
            "Handles irregular incomes",
            "Improves long-term financial stability"
        ],
        color: "#7c3aed", // Violet-600
        image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 6,
        title: "Vidhi",
        subtitle: "Legal Question Answering Chatbot",
        overview: "Vidhi is a legal AI chatbot designed to answer user queries strictly based on legal texts and documents.",
        whatItDoes: [
            "Responds to legal questions using document-grounded answers.",
            "Avoids hallucinations by restricting responses to source text."
        ],
        features: [
            "GGUF-based local LLM",
            "Controlled prompt templates",
            "Legal-domain optimization"
        ],
        techStack: ["LLaMA / TinyLLaMA", "ctransformers", "Node.js"],
        impact: [
            "Improves access to legal information",
            "Ensures trustworthy responses",
            "Suitable for compliance-driven environments"
        ],
        color: "#c026d3", // Fuchsia-600
        image: "/assets/legal.jpg" // Scales of Justice/High Court
    },
    {
        id: 7,
        title: "LeetTrack",
        subtitle: "Smart Coding Practice Tracker",
        overview: "A productivity-focused app that helps developers track and organize coding practice efficiently.",
        whatItDoes: [
            "Tracks coding questions by topic and difficulty.",
            "Automatically imports questions from raw text.",
            "Helps users stay consistent with DSA practice."
        ],
        features: [
            "Regex-based auto-import",
            "Topic-wise progress tracking",
            "Goal-oriented practice"
        ],
        techStack: ["Flutter", "Local storage", "Backend Sync"],
        impact: [
            "Improves coding consistency",
            "Helps users prepare for interviews",
            "Reduces manual tracking effort"
        ],
        color: "#0d9488", // Teal-600
        image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 8,
        title: "Centralized Delivery Tracking",
        subtitle: "Unified Tracking Platform (Concept)",
        overview: "A unified tracking platform that aggregates deliveries from multiple services into one dashboard.",
        whatItDoes: [
            "Integrates Amazon, Flipkart, Swiggy, etc.",
            "Provides real-time status updates.",
            "Uses AI to predict delays and notify users."
        ],
        features: [
            "API integrations",
            "Real-time status analysis",
            "Unified Dashboard"
        ],
        techStack: ["MERN stack", "API integrations", "AI-based status analysis"],
        impact: [
            "Eliminates app switching",
            "Improves delivery visibility",
            "Enhances user convenience"
        ],
        color: "#ca8a04", // Yellow-600
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 9,
        title: "TradeMate",
        subtitle: "Cross-Platform Trading Platform",
        overview: "TradeMate is a cross-platform mobile application designed as a comprehensive trading platform. It combines a robust Flutter frontend with a scalable Node.js backend, featuring real-time authentication, database management, and advanced state handling for a seamless trading experience.",
        whatItDoes: [
            "Manages and executes trades across multiple platforms (Mobile, Web, Desktop).",
            "Provides real-time stock charts and financial data visualization.",
            "Securely authenticates users via Supabase."
        ],
        features: [
            "Riverpod for advanced state management",
            "GoRouter for efficient navigation",
            "Geolocation services for local features",
            "Polished animations and image picking"
        ],
        techStack: ["Flutter", "Node.js", "Supabase", "Riverpod", "GoRouter"],
        impact: [
            "Delivers a polished, professional user experience",
            "Ensures cross-platform accessibility",
            "Provides secure and scalable trading Infrastructure"
        ],
        color: "#2563eb", // Blue-600
        image: "/assets/barterSystem.jpg" // Modern Trading App Dashboard
    },
    {
        id: 10,
        title: "Curiosity Rover",
        subtitle: "Interactive AI Learning Experience",
        overview: "An AI-powered educational app providing an interactive learning experience. An AI 'teacher' generates and delivers daily questions and guided prompts through a chat-style UI to engage learners.",
        whatItDoes: [
            "Generates daily questions using an AI teacher service.",
            "Delivers guided prompts via a chat interface.",
            "Captures and tracks learner interactions and progress."
        ],
        features: [
            "AI-powered Question Generator",
            "Chat-style UI with Typing Indicators",
            "Learning Analytics Dashboard",
            "Cross-platform support (Mobile, Desktop, Web)"
        ],
        techStack: ["Flutter", "Dart", "AI Services", "Analytics"],
        impact: [
            "Promotes daily engagement through interactive learning",
            "Adapts to user progress with AI-driven content",
            "Separates concerns with a modular architecture"
        ],
        color: "#7c3aed", // Violet-600
        //image: "/assets/curiosity.jpg" // Space/Planet Surface
        image: "https://media.istockphoto.com/id/642298540/photo/man-looking-at-the-stars.jpg?s=612x612&w=0&k=20&c=CzAXAAk3SlM1vBIOF5btvc6BxPh-bfvQxouxuYfc1cU=" // Space/Planet Surface
    },
    {
        id: 11,
        title: "MindMate",
        subtitle: "Personal AI Life Coach & Wellness Companion",
        overview: "A professional-grade, cross-platform app acting as a comprehensive wellness and productivity companion. It syncs habits, moods, and goals with real-world data to deliver personalized mental health recommendations.",
        whatItDoes: [
            "Syncs user habits, moods, and goals.",
            "Delivers personalized recommendations for growth.",
            "Analyzes emotions using an AI-powered chat."
        ],
        features: [
            "Mood Tracking with Animated Meter",
            "AI Chat with 4 Personas (Mentor, Buddy, Guru, Coach)",
            "Gamified Life Board with XP and Streaks",
            "Reality Sync Insights"
        ],
        techStack: ["Flutter", "Riverpod", "Hive", "Firebase", "Lottie"],
        impact: [
            "Bridges wellness (Headspace) and productivity (Notion)",
            "Provides empathetic, personalized mental support",
            "Seamlessly scales with modular architecture"
        ],
        color: "#059669", // Emerald-600
        image: "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?q=80&w=2000&auto=format&fit=crop" // Meditation/Wellness (Alternative: more generic)
    },
    {
        id: 13,
        title: "Time Capsule Chat",
        subtitle: "Playful Digital Time Capsules",
        overview: "A playful, child-friendly mobile application that lets users create, send, and open digital time capsules with personalized messages, creative letters, and animated reveals.",
        whatItDoes: [
            "Allows creation of digital time capsules for friends.",
            "Features a 'Letter Builder' for creative messages.",
            "Reveals capsules with animated special effects."
        ],
        features: [
            "Time Capsule Creation Flow",
            "Greeting Card Creator & Whiteboard",
            "Rich Multimedia (Images, Audio, Confetti)",
            "Local Peer-to-Peer Connectivity"
        ],
        techStack: ["Flutter", "Confetti", "Audioplayers", "Nearby Connections"],
        impact: [
            "Encourages creativity and connection among kids",
            "Provides a delightful, animated user experience",
            "Facilitates fun digital memory exchange"
        ],
        color: "#ea580c", // Orange-600
        image: "/assets/timeCapsule.jpg" // Vintage Letters/Memories (Locally Downloaded)
    }
];
