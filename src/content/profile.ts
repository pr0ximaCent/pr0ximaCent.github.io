export const profile = {
    name: "Sabik Aftahee",
    firstName: "Sabik",
    /** Used for the page description and the share image. */
    lede: "I work on the reliability of AI in high-stakes domains, from cancer imaging to legal question answering. Next, I want to study how biological learning can make AI more reliable.",
    seeking: "Looking for a PhD position in NeuroAI or healthcare AI",
    email: "sabikaftahee.official@gmail.com",
    /** Files in /public. Each one is linked only if it exists at build time. */
    cvFile: "Sabik_Aftahee_CV.pdf",
    photoFile: "photo.jpg",
    links: [
        { label: "Google Scholar", href: "https://scholar.google.com/citations?user=O97Up08AAAAJ&hl=en" },
        { label: "GitHub", href: "https://github.com/pr0ximaCent" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/sabik-aftahee-2017a617b/" },
        { label: "ResearchGate", href: "https://www.researchgate.net/profile/Sabik-Aftahee" },
    ],
    /** The identity column beside the About text. */
    now: [
        { role: "AI Engineer", org: "SysModeler", href: "https://sysmodeler.ai" },
        { role: "Research Assistant", org: "Deakin University", note: "with Dr. Akbar Husnoo" },
        { role: "B.Sc. in CSE", org: "CUET", note: "CGPA 3.71 / 4.00" },
    ],
};

/** A paragraph of the About text: plain strings with optional inline links. */
export type Prose = (string | { text: string; href: string })[];

// Plain-language account of the research, in the user's own framing (from the research statement and CV).
// The closing line with the CV link is added by the component, since the CV may not exist yet.
export const about: Prose[] = [
    [
        "I'm an AI engineer at ",
        { text: "SysModeler", href: "https://sysmodeler.ai" },
        " and a research assistant at ",
        { text: "Deakin University", href: "https://www.deakin.edu.au" },
        "'s School of IT, where I work with Dr. Akbar Husnoo. I studied Computer Science and Engineering at ",
        { text: "CUET", href: "https://www.cuet.ac.bd" },
        " in Bangladesh.",
    ],
    [
        "My interests are trustworthy AI, medical imaging and neuroscience. One question connects them: when can we rely on an AI system whose mistakes carry real costs?",
    ],
    [
        "Today's models score well on benchmarks, yet they still fail in ways that matter. A language model can answer a legal question fluently and still be wrong. An image classifier can reach the right diagnosis without using the evidence a doctor would look at. A report generator can describe findings the X-ray doesn't show. Most of my work so far catches failures like these: I measure reliability against human experts, test whether a model's explanations reflect real evidence, and ground what models generate in their input.",
    ],
    [
        "I also put this into production. At SysModeler, engineers upload aerospace and automotive specifications and get back SysML v2 requirements models that compile; the extraction pipeline I built cut hallucinated requirements from about 86% to under 5%.",
    ],
    [
        "These methods help, but they work from the outside, patching a system after it is built. For my PhD I want to study learning itself, starting with how a brain works out which earlier activity deserves credit when feedback arrives late, and what that can teach us about building more reliable AI.",
    ],
];

/** One entry of evidence inside a chapter: a paper (by publication id) or other work. */
export type ChapterEntry =
    | { pubId: string; role?: string; summary: string }
    | {
          id: string;
          title: string;
          /** Label in the research path at the top; defaults to the title. */
          short?: string;
          meta?: string;
          href?: string;
          summary: string;
      };

export type Chapter = {
    id: string;
    verb: string;
    question: string;
    /** Shown under the step in the research path at the top of the page. */
    body: string;
    entries: ChapterEntry[];
    /** The step that hasn't happened yet: the PhD. */
    next?: boolean;
};

export const research = {
    question:
        "How can we build intelligent systems that stay reliable when conditions are uncertain and the stakes are high?",
};

// The page is organized as the research argument: each step of the path becomes a chapter holding its evidence.
export const chapters: Chapter[] = [
    {
        id: "measure",
        verb: "Measure",
        question: "Does the model hold up?",
        body: "Reliability of LLMs on real Bangladeshi legal questions, scored by automated metrics, LLM judges and licensed lawyers.",
        entries: [
            {
                pubId: "legal-llm",
                role: "First author",
                summary:
                    "Do LLMs answer real legal questions reliably in a low-resource language? We curated questions from Bangladeshi legal forums and compared automated metrics, LLM-as-judge scores and ratings from licensed lawyers, testing the differences with ANOVA and Tukey's HSD. I drafted most of the manuscript.",
            },
        ],
    },
    {
        id: "explain",
        verb: "Explain",
        question: "Can a model be accurate without using the evidence we expect?",
        body: "Explainable vision transformers for cancer and brain-tumor imaging, and a framework for deciding when an explanation can be trusted.",
        entries: [
            {
                pubId: "onco-xai",
                summary:
                    "A review and evaluation framework for deciding when an explanation from an oncology model can be trusted, covering manipulation, demographic bias, adversarial robustness and clinical validity. It organizes 132 candidate metrics into 3 dimensions, 12 categories and 36 criteria. Done with Deakin University.",
            },
            {
                pubId: "mravit-xai",
                summary:
                    "A vision transformer with multi-resolution attention and cross-scale feature refinement for lung and colon cancer classification, with explainability analysis of what drives its predictions.",
            },
            {
                pubId: "fakd-xai",
                summary:
                    "Feature-aligned knowledge distillation transfers a large model's representations to a smaller, efficient one for brain-tumor classification, with explainability analysis.",
            },
        ],
    },
    {
        id: "ground",
        verb: "Ground",
        question: "Is every claim supported by the input?",
        body: "Checking retrieved clinical phrases against the X-ray before a radiology report is written, and keeping generated requirements faithful to their specification.",
        entries: [
            {
                pubId: "rerank-rrg",
                role: "First author",
                summary:
                    "Retrieval-augmented report generation picks clinical phrases before a language model writes the report. I added a reranking stage that re-scores those phrases against the image, and removed comparison statements a single X-ray cannot support. Compared with the same pipeline without reranking, phrase-level F1 rose by up to 71.8% and ROUGE-L by 15.1%, and reports with unsupported content fell from 66.7% to 38.0%. The trade-off: the reports also mention fewer of the real findings.",
            },
            {
                id: "sysmodeler",
                title: "Faithful requirement extraction, in production",
                short: "in production at SysModeler",
                meta: "AI Engineer, SysModeler, Inc. · Jul 2025 – present",
                href: "https://sysmodeler.ai",
                summary:
                    "Engineers upload an aerospace or automotive specification and get back a SysML v2 requirements model that compiles. The agentic extraction pipeline I built raised requirement coverage from about 13% to 96% and cut hallucinated requirements from about 86% to under 5%. Around it: a task-graph agent orchestrator with compile checks, a multi-provider LLM gateway with fallbacks and cost tracking, and retrieval grounding in the engineering documents.",
            },
        ],
    },
    {
        id: "learn",
        verb: "Learn",
        question: "How do brains assign credit when feedback arrives late?",
        body: "Neuromodulation and selective neural updating as computational models, compared with how artificial networks learn.",
        next: true,
        entries: [
            {
                id: "credit-assignment",
                title: "Biologically grounded learning and credit assignment",
                summary:
                    "How mechanisms such as neuromodulation and selective neural updating help biological systems learn from delayed feedback, and how these principles can be explored through computational models.",
            },
            {
                id: "learning-rules",
                title: "Learning in biological and artificial systems",
                summary:
                    "How biologically inspired learning rules compare with the ways artificial networks learn, and whether biological principles can make AI systems more adaptive and reliable.",
            },
        ],
    },
];

export const experience = {
    research: [
        {
            org: "Deakin University, School of IT",
            role: "Research Assistant (remote)",
            with: "Dr. Akbar Husnoo",
            period: "May 2026 – present",
            body: "Taxonomy and evaluation framework for trustworthy explainable AI in oncology.",
        },
        {
            org: "SocialMind Lab",
            role: "Research Assistant",
            period: "Feb 2025 – Dec 2025",
            body: "LLM reliability in low-resource legal domains. Ran evaluations with licensed lawyers and validated results statistically.",
        },
        {
            org: "CUET NLP Lab",
            role: "Research Apprentice",
            period: "Sep 2024 – Mar 2025",
            body: "Multilingual text classification for low-resource languages. Shared tasks at NAACL and ACL workshops.",
        },
    ],
    industry: [
        {
            org: "SysModeler, Inc.",
            role: "AI Engineer",
            period: "Jul 2025 – present",
            body: "Production LLM pipelines for model-based systems engineering.",
        },
        {
            org: "RoboFication LLC",
            role: "Junior Software Engineer",
            period: "Jul 2025 – Nov 2025",
            body: "Backend services in Node.js and FastAPI: authentication, REST APIs, Stripe payments, admin dashboards.",
        },
    ],
    education: [
        {
            org: "Chittagong University of Engineering and Technology (CUET)",
            role: "B.Sc. in Computer Science & Engineering",
            period: "2021 – 2025",
            body: "CGPA 3.71 / 4.00. Thesis on multimodal natural-disaster identification with transformers and multimodal fusion.",
        },
        {
            org: "Adamjee Cantonment College",
            role: "Higher Secondary Certificate (Science)",
            period: "",
            body: "GPA 5.00 / 5.00. Government scholarship.",
        },
        {
            org: "Shamsul Hoque Khan School & College",
            role: "Secondary School Certificate (Science)",
            period: "",
            body: "GPA 5.00 / 5.00. Government scholarship.",
        },
    ],
};

/** The short list on the home page; the full archive is on /honors. */
export const honors = [
    { title: "Top 10 Poster Presenter Award", event: "ICCIT 2026, for Rerank-RRG", year: "2026" },
    { title: "International Merit Award", event: "International Blockchain Olympiad (IBCOL)", year: "2023" },
    {
        title: "National Champion, 1st of 156 teams",
        event: "Climate Justice Solution, ActionAid × The Daily Star",
        year: "2024",
    },
    { title: "Global runner-up", event: "HackCSB Hackathon, for the Grey Matter research platform" },
    { title: "5th place in two tasks", event: "LT-EDI 2025 shared tasks", year: "2025" },
    { title: "7th (Tamil) and 12th (Malayalam)", event: "DravidianLangTech 2025 shared task", year: "2025" },
    { title: "Top 50, on-site national round", event: "NASA Space Apps Challenge", year: "2024" },
];
