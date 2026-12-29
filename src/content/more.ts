import type { StaticImageData } from "next/image";

import docchat from "@/assets/projects/docchat.webp";
import eyeOfTheCosmos from "@/assets/projects/eye-of-the-cosmos.webp";
import finchain from "@/assets/projects/finchain.webp";
import greyMatter from "@/assets/projects/grey-matter.webp";
import imaco from "@/assets/projects/imaco.webp";
import optipulse from "@/assets/projects/optipulse.webp";
import symptoscan from "@/assets/projects/symptoscan.webp";
import voiceAgent from "@/assets/projects/voice-agent.webp";

// Content for the secondary pages (/projects, /activities, /honors), taken from the Google Site and reconciled with the
// latest CV. Where the two disagreed on dates or titles, the CV wins.

export type Link = { label: string; href: string };

export type Picture = { src: StaticImageData; alt: string };

export type Item = {
    title: string;
    /** Second line: organization, venue or team. */
    org?: string;
    period?: string;
    /** Outcome shown in the accent color, e.g. a placing. */
    badge?: string;
    body?: string;
    bullets?: string[];
    tags?: string[];
    links?: Link[];
    /** Shown on top of the card on /projects. Save it as 1120 x 630 WebP. */
    image?: Picture;
};

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;
const youtube = (id: string) => `https://www.youtube.com/watch?v=${id}`;

// ---------- /projects ----------

export const projects: Item[] = [
    {
        title: "Grey Matter",
        image: { src: greyMatter, alt: "Grey Matter home page: explore research and collaborations" },
        org: "HackCSB Hackathon, Coding Shikhbe Bangladesh",
        badge: "Global runner-up of 116 submissions",
        body: "Bangladesh's first unified research platform. Find researchers by university, department, h-index, i10-index, rank and publication history; discover and compare journals worldwide by region and subject; and follow beginner-friendly guidance from choosing a topic to publishing.",
        tags: ["Firebase", "Express.js"],
        links: [
            { label: "Devpost", href: "https://devpost.com/software/grey-matter" },
            { label: "Video", href: youtube("I9YNmsB8qlY") },
            { label: "Recommendation letter", href: drive("1C5-w_S5XG3dDs2cebFrkfKJCuAT8MlSe") },
        ],
    },
    {
        title: "Eye of the Cosmos",
        image: { src: eyeOfTheCosmos, alt: "Mission Architect, a telescope game inside the Eye of the Cosmos app" },
        org: "NASA Space Apps Challenge Bangladesh 2024, Team Artemis",
        badge: "Top 50, on-site national round",
        body: "An interactive app about the James Webb Space Telescope, built in a 36-hour hackathon. It pairs JWST discoveries with 3D visuals, storytelling and music, with educational games for all ages.",
        tags: ["Unity", "Blender"],
        links: [
            {
                label: "Project page",
                href: "https://www.spaceappschallenge.org/nasa-space-apps-2024/find-a-team/team-artemis3/?tab=project",
            },
            { label: "Video", href: youtube("nW0KtGdXqik") },
        ],
    },
    {
        title: "Ultra-Low-Latency AI Voice Agent",
        image: { src: voiceAgent, alt: "Microphone audio goes through WebSocket and Pipecat to the Gemini Live API, which replies and updates forms" },
        body: "A full-stack voice agent that streams microphone audio straight to the Gemini Live API through a Pipecat pipeline, skipping a separate transcription step. Sub-100 ms voice-to-voice latency, under 200 ms form responses, interruption-aware commands, and recovery from dropped connections.",
        tags: ["Gemini Live API", "Pipecat", "FastAPI", "WebSocket", "Next.js", "TypeScript"],
        links: [{ label: "Code", href: "https://github.com/pr0ximaCent/Ultra-Low-Latency-AI-Voice-Agent" }],
    },
    {
        title: "FinChain",
        image: { src: finchain, alt: "FinChain dashboard with total spending, categories and latest transactions" },
        org: "Chat-driven expense tracker",
        body: "Log expenses by typing naturally in English, Bangla or a mix of both. LangChain and Flan-T5 extract the details, Pinecone powers semantic search over spending, and REST APIs serve parsing and analytics.",
        tags: ["LangChain", "Flan-T5", "Groq", "FastAPI", "Next.js", "MongoDB", "Pinecone"],
        links: [{ label: "Code", href: "https://github.com/pr0ximaCent/Langchain-Chat-Driven-Expense-Tracker-" }],
    },
    {
        title: "DocChat",
        image: { src: docchat, alt: "PDFs and web pages go through LangChain to Groq or Gemini, which answers in conversation" },
        org: "Conversational assistant for documents and websites",
        body: "Ask questions about PDFs and web pages in conversation.",
        tags: ["LangChain", "Groq", "Gemini", "Streamlit"],
        links: [{ label: "Code", href: "https://github.com/pr0ximaCent/DocChat-LLM_Powered_Chatbot" }],
    },
    {
        title: "SymptoScan",
        image: { src: symptoscan, alt: "SymptoScan home page" },
        org: "AI symptom checker",
        body: "A health app that predicts 41 diseases from reported symptoms with a Hugging Face model, with health-education features that encourage preventive care.",
        tags: ["Hugging Face"],
        links: [{ label: "Live demo", href: "https://sympto-scan-website.vercel.app/" }],
    },
    {
        title: "Optipulse",
        image: { src: optipulse, alt: "Optipulse form for detecting anomalies in telecom data" },
        org: "Telecom enterprise analytics",
        body: "Regression and unsupervised learning for anomaly detection, customer segmentation and satisfaction analysis across latency, churn, packet loss, signal strength, streaming latency and watch time, with automated visualizations for business decisions.",
        tags: ["Machine learning", "Streamlit"],
        links: [{ label: "Live demo", href: "https://optipulse.streamlit.app/" }],
    },
    {
        title: "Imaco",
        image: { src: imaco, alt: "A photo goes through a VGG16 encoder and an LSTM decoder to become a caption" },
        org: "Image caption generator",
        body: "CNN-based image captioning with a VGG16 encoder and an LSTM decoder, trained on the MIMOSA dataset.",
        tags: ["VGG16", "LSTM", "Streamlit"],
        links: [
            { label: "Code", href: "https://github.com/pr0ximaCent/Imaco-Image_Caption-Generator" },
            { label: "Dataset", href: "https://github.com/shawlyahsan/Bengali-Aggression-Memes/tree/main/Dataset" },
        ],
    },
];

export const earlierResearch: Item[] = [
    {
        title: "Cross Border Blockchain Platform Powering Smart Contract-Based Remittances",
        org: "Sabik Aftahee, Tajreen Tabassum, Tanvirul Islam · IEEE CS BDC Symposium 2024, Vol. 3",
        period: "Nov 2024",
        links: [
            {
                label: "Paper page",
                href: "https://s24.ieeecsbdc.org/papers/65-cross-border-blockchain-platform-powering-smart-contract-based-remittances",
            },
            { label: "PDF", href: drive("1sLi2ga4UUEhmgaoAfpIHo7Qex58kWEI0") },
        ],
    },
    {
        title: "Illegal cross-border money transfer (“Hundi”) in developing Asian countries",
        org: "3 Minute Thesis, SciBlitz 1.0, IEEE CUET Student Branch",
        badge: "Finalist",
        links: [{ label: "Video", href: youtube("nMkiiX3JNnY") }],
    },
    {
        title: "Revolutionizing Remittances: A Decentralized Blockchain System for Secure & Efficient Smart Contract-Based Transactions Leveraging Machine Learning",
        org: "Whitepaper, International Blockchain Olympiad (IBCOL 2023), Team CUET Unanimous",
        period: "2023",
        badge: "International Merit Award",
        tags: ["Smart contracts", "DeFi", "Real-time AML", "Isolation forests", "Autoencoders", "KYC", "Biometrics"],
        links: [{ label: "PDF", href: drive("1tepoOVZetXzjFlRntDXHYelTEaGbDNz5") }],
    },
    {
        title: "B-Desh: Bangladesh's Nationwide Decentralized Blockchain Platform",
        org: "BCOLBD 2023, Team CUET Unanimous",
        period: "2023",
        badge: "National finalist",
        body: "Also selected for the pitching competition at IEEE Pro-Con 2023, one of the IEEE BDS co-located conferences.",
    },
    {
        title: "Decentralized identity for refugee identification and management",
        org: "Preprint",
        tags: ["Hyperledger Fabric", "Decentralized identity", "Smart contracts", "Aid distribution"],
        links: [{ label: "PDF", href: drive("1OAv6cLpk7EVkO1BJUrh6pjOF0G7a1NhZ") }],
    },
    {
        title: "T.U.L.I.P.: Tokenized User Logs & Identity Protection",
        org: "BCOLBD 2022, Team “Old Man & the T”",
        period: "2022",
        badge: "National finalist",
        body: "A blockchain platform that lets people monetize their own data.",
        tags: ["Hyperledger Indy", "RBFT", "Verinym wallet"],
        links: [{ label: "PDF", href: drive("1k9oj-t5S9f2YSdRCj7whdlv77s3-baAC") }],
    },
    {
        title: "Research Fair 2023 poster",
        links: [{ label: "PDF", href: drive("1zH8ribadGgc4r17g2XUBnn58LtQ1XqUm") }],
    },
    {
        title: "Academic poster on ensemble methods",
        links: [{ label: "PDF", href: drive("1s6ttKnIPLUR_TaXnqRU9oanFNPWUPPNj") }],
    },
];

// ---------- /activities ----------

export const leadership: Item[] = [
    {
        title: "Vice President",
        org: "Supply Chain & Business Alliance (SCBA), CUET",
        period: "Oct 2024 – Aug 2025",
        body: "A student-led organization that develops engineers with an entrepreneurial mindset and strengthens industry–academia connections.",
        bullets: [
            "Oversaw daily operations and strategic initiatives aligned with the organization's long-term goals.",
            "Led networking events, industry talks and professional development workshops.",
            "Coordinated collaborations with professionals and industry leaders.",
        ],
    },
    {
        title: "General Member → Treasurer → Organizing Secretary",
        org: "CUET Model United Nations Club",
        period: "Sep 2020 – Aug 2025",
        body: "Builds diplomacy, negotiation and global awareness through UN conference simulations.",
        bullets: [
            "Planned, coordinated and ran Model United Nations conferences.",
            "Managed event logistics, delegate affairs and stakeholder communication.",
        ],
    },
    {
        title: "General Member → Assistant Secretary (Event & IT) → Director of Corporate Affairs",
        org: "Hult Prize at CUET",
        period: "Nov 2021 – Feb 2025",
        body: "The CUET branch of the Hult Prize Foundation, promoting student-led social entrepreneurship in partnership with the Clinton Global Initiative.",
        bullets: [
            "Built partnerships with corporate sponsors and key stakeholders.",
            "Led corporate outreach for South Asia's largest student social-entrepreneurship competition.",
            "Organized large events aligned with the UN Sustainable Development Goals.",
            "Supported event logistics and helped manage IT systems and digital platforms for competitions.",
        ],
    },
    {
        title: "Volunteer",
        org: "Green Lead (climate-tech platform)",
        period: "Nov 2023 – Jul 2024",
        bullets: [
            "Built and deployed a carbon-footprint calculator, the platform's first technical product.",
            "Led technical operations for sustainability initiatives such as Unplastic Bangladesh.",
        ],
    },
];

export const training: Item[] = [
    {
        title: "Industrial Trainee (Team Lead)",
        org: "Robi Axiata PLC",
        period: "Dec 2024 – Jan 2025",
        bullets: [
            "Led a team building data-driven enterprise solutions, working with the SDLC, GitHub workflows and telecom systems.",
            "Applied regression and unsupervised learning to detect anomalies in network KPIs (latency, churn, packet loss, signal strength).",
            "Built analytics pipelines with automated visualization for business decisions.",
        ],
    },
];

export const teaching: Item[] = [
    {
        title: "Instructor",
        org: "Andromeda Space & Robotics Research Organization (ASRRO), CUET",
        body: "Organize and teach sessions on blockchain, Web 3.0, decentralized architecture, smart contracts, Solidity, zero-knowledge proofs and consensus mechanisms.",
        links: [{ label: "Video", href: youtube("MCDNY9f74Rs") }],
    },
    {
        title: "Tutor, ICT and programming",
        period: "Since 2020",
        body: "Tutored more than 30 students in ICT and core programming: grading tests, giving detailed feedback and tracking progress.",
    },
];

export const volunteering: Item[] = [
    {
        title: "Unplastic Bangladesh",
        org: "Key organizer, with Green Lead",
        period: "2024",
        body: "A campaign against plastic pollution: clean-up drives and awareness sessions with 20+ institutions, a 10-day national exhibition and social-media outreach. 1,000+ participants across 8 districts, 20,000+ people reached.",
        links: [
            { label: "Campaign", href: "https://greenleadglobal.org/unplastic/" },
            { label: "Impact report", href: drive("1C1W5-qtUlMYu9g_U10TatW5ZL1n0Ovha") },
        ],
    },
    {
        title: "Tree plantation at Demra Lake",
        org: "Alokito Foundation, with a local NGO",
        period: "Aug 2024",
        body: "Planted trees around the contaminated Demra Lake as part of an environmental restoration drive.",
        links: [
            {
                label: "News",
                href: "https://dailybdshomoy.com/2024/08/11/%E0%A6%86%E0%A6%B2%E0%A7%8B%E0%A6%95%E0%A6%BF%E0%A6%A4-%E0%A6%AB%E0%A6%BE%E0%A6%89%E0%A6%A8%E0%A7%8D%E0%A6%A1%E0%A7%87%E0%A6%B6%E0%A6%A8%E0%A7%87%E0%A6%B0-%E0%A6%89%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A7%8B/",
            },
        ],
    },
    { title: "Volunteer", org: "Alokito Foundation Youth Forum" },
    { title: "Program Coordinator", org: "Greater Dhaka Association of CUET" },
    { title: "Advisor", org: "Neutrino ACC Science Club" },
    { title: "Debate mentor (Bangla & English) and adjudicator", org: "CUET Debating Society, IDDC 2023" },
];

export const competitiveProgramming: Item[] = [
    { title: "500+ problems solved", org: "Across online judges" },
    { title: "Rank 2123", org: "Codeforces Round 948 (Div. 2)" },
    { title: "50-Day Badge", org: "LeetCode (pr0ximaCent)" },
];

export const certifications: Item[] = [
    {
        title: "Embark on DevOps",
        org: "Bangladesh Computer Council, ICT Division",
        period: "Sep 2024",
        body: "Credential ID EDGE-DSTS-104-1620-00012",
        links: [
            {
                label: "Certificate",
                href: "https://training.edge.gov.bd/storage/certificate/student-training/certificate_67f21a66d764a9.51383345.pdf",
            },
        ],
    },
    {
        title: "Supervised Machine Learning: Regression and Classification",
        org: "Coursera",
        tags: ["Linear regression", "Logistic regression", "Regularization", "Gradient descent"],
        links: [{ label: "Certificate", href: "https://coursera.org/share/073f98c8ca29c14fd302e9b483b814a4" }],
    },
    {
        title: "Blockchain and Smart Contract Development on Solidity",
        org: "3-day workshop, CUET Computer Club",
        period: "Dec 2022",
    },
];

// ---------- /honors ----------

export const honorsArchive: { heading: string; items: Item[] }[] = [
    {
        heading: "Research & competitions",
        items: [
            {
                title: "Top 10 Poster Presenter Award",
                org: "29th International Conference on Computer and Information Technology (ICCIT 2026), Cox's Bazar · Rerank-RRG",
                period: "2026",
                links: [{ label: "Poster (PDF)", href: "/rerank-rrg-poster.pdf" }],
            },
            {
                title: "International Merit Award, top 7 of 55+ global teams",
                org: "6th International Blockchain Olympiad (IBCOL 2023), Amsterdam · Team CUET Unanimous",
                period: "2023",
                links: [{ label: "University feature", href: "https://www.facebook.com/share/p/19p2XcdD6J/" }],
            },
            {
                title: "National Champion, 1st of 156 teams",
                org: "Climate Justice Idea Competition 2024 (Season 3), ActionAid × The Daily Star · Team Unanimous",
                period: "2024",
                body: "Raised BDT 50,000 for Eco Flow Concrete, a pervious concrete that recharges groundwater, reduces runoff and combats urban waterlogging.",
                links: [
                    {
                        label: "The Daily Star",
                        href: "https://www.thedailystar.net/supplements/climate-justice-idea-competition-2024/news/water-rights-3712536",
                    },
                    { label: "Supplement PDF", href: drive("14x1SDWccnDZ0Ekj73nVJ9WGVT11PaJ4j") },
                ],
            },
            {
                title: "Global Runner-up of 116 submissions",
                org: "HackCSB Hackathon, Coding Shikhbe Bangladesh",
                body: "For Grey Matter. Judged by engineering managers from Microsoft and Google, YC founders, US venture investors, and professionals from Cambridge, Meta and Netflix.",
                links: [{ label: "Devpost", href: "https://devpost.com/software/grey-matter" }],
            },
            {
                title: "5th place in two shared tasks",
                org: "LT-EDI 2025: caste and migration hate speech (Tamil); racial hoaxes (Hindi-English)",
                period: "2025",
            },
            {
                title: "7th (Tamil) and 12th (Malayalam)",
                org: "DravidianLangTech 2025: misogyny meme detection",
                period: "2025",
            },
            {
                title: "Second runner-up",
                org: "DU AI Challenge · Team The Vinci Club",
                body: "An 8-hour computer-vision challenge: detect 11 classes of traffic objects, including CNG auto-rickshaws, legunas and cycle rickshaws, in dense drone footage of Bangladeshi streets (33 objects per image on average). We ensembled YOLO v5l, v8l and v9c with non-maximum suppression and CLAHE preprocessing.",
            },
            {
                title: "Runner-up, research poster presentation",
                org: "Bangladesh Computer Council",
                links: [
                    {
                        label: "Post",
                        href: "https://www.linkedin.com/posts/sabik-aftahee_blockchain-web3-buetcsictfest-activity-7303709382645530624-ixey",
                    },
                ],
            },
            {
                title: "Top 50, on-site national round",
                org: "NASA Space Apps Challenge Bangladesh 2024 · Team Artemis",
                period: "2024",
                links: [{ label: "Letter", href: drive("1bJbpu31aFytrONjYLmOc7ECjrnixrVIK") }],
            },
            {
                title: "Finalist",
                org: "3 Minute Thesis, SciBlitz 1.0, IEEE CUET Student Branch",
                links: [{ label: "Video", href: youtube("nMkiiX3JNnY") }],
            },
            {
                title: "70% scholarship",
                org: "PTAK Global Supply Chain Case Competition 2023 (ISCEA)",
                period: "2023",
                links: [{ label: "Letter", href: drive("1PrRnbYgKYdeJwd7lahSP7IYSEvkxBd1T") }],
            },
            { title: "National finalist", org: "BCOLBD 2023, student category · B-Desh", period: "2023" },
            { title: "Selected to pitch", org: "IEEE Pro-Con 2023 · Team CUET Unanimous", period: "2023" },
            { title: "National finalist", org: "BCOLBD 2022, student category · T.U.L.I.P.", period: "2022" },
            { title: "Regional finalist", org: "bdapps National Hackathon 2022", period: "2022" },
        ],
    },
    {
        heading: "Leadership & recognition",
        items: [
            {
                title: "Special Mention Award",
                org: "Evolution International Model United Nations · Delegate of Chad, World Health Organization committee",
            },
            { title: "Best Contributor", org: "Tech Carnival 1.0, CUET Computer Club (host team)" },
            { title: "Government scholarship, twice", org: "HSC and SSC" },
        ],
    },
    {
        heading: "School & college",
        items: [
            {
                title: "Dhaka Divisional Round",
                org: "3rd National Space Carnival, representing Adamjee Cantonment College",
                period: "2018",
            },
            { title: "Volunteer", org: "ACC National Carnival, Adamjee Cantonment College", period: "2018" },
            {
                title: "Project selected for display",
                org: "2nd BAF Shaheen College Dhaka Science Fair",
                period: "2017",
            },
            {
                title: "Participant",
                org: "BDF-UIU National Debate Academy, United International University",
                period: "2017",
            },
            {
                title: "Participant",
                org: "Inter-School Debate Workshop, Shamsul Hoque Khan School & College",
                period: "2015",
            },
            {
                title: "4th place, junior group",
                org: "Inter Class Science Festival, Shamsul Hoque Khan School & College",
                period: "2014",
            },
            {
                title: "Participant, junior group",
                org: "Children Science Congress, representing Shamsul Hoque Khan School & College",
                period: "2014",
            },
            { title: "Participant", org: "Anime Art Contest, Triune Festival 1.0, Viquarunnisa Noon School" },
            { title: "Completed", org: "Music composition workshop “সুরস্বর”, Joyoddhoney" },
        ],
    },
    {
        heading: "Workshops & events",
        items: [
            {
                title: "Face the Case Competition",
                org: "IEEE CUET Student Branch with WIE, RAS and SPS",
                period: "2020",
            },
            {
                title: "Crack A Case online fundraising competition",
                org: "IEEE CUET Student Branch and CUET Debating Society",
                period: "2020",
            },
            { title: "Weekly Idea Contest", org: "Hult Prize at CUET", period: "2020" },
            { title: "“Talking Hult with Cuetians” webinar", org: "Hult Prize at CUET", period: "2020" },
            {
                title: "“Entrance in the World of Diplomacy” online course",
                org: "CUET Model United Nations Club",
                period: "2020",
            },
            { title: "“Level Up Your Skill” webinar", org: "IEEE CUET Student Branch" },
        ],
    },
];
