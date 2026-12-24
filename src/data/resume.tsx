import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Anish Kalbhor",
  initials: "AK",
  url: "https://anishvkalbhor.me",
  location: "Bengaluru, India",
  locationLink: "https://www.google.com/maps/place/bengaluru",
  description:
    "Backend Engineer based in Bengaluru, India working on portfolio management systems in fintech, with a focus on APIs, databases, and applied AI.",
  summary:
    "**Backend Engineer** at **Aris Investing** and an **Information Technology** graduate with a strong track record in **hackathons**. I work on **query performance**, **APIs**, and **serverless infrastructure** using **Node.js, MySQL, and AWS**, and build **AI-powered applications** with **FastAPI, Next.js, and TypeScript**. I enjoy solving real-world problems through careful **system design and practical AI implementation.**",
  avatarUrl: "/me.jpg",
  skills: [
    "TypeScript",
    "JavaScript",
    "Python",
    "SQL",
    "Node.js",
    "FastAPI",
    "REST APIs",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "AWS",
    "Serverless Framework",
    "Docker",
    "CI/CD",
    "Next.js",
    "React",
    "RAG",
    "LLMs",
    "Vector Search",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "anishkalbhor2020@gmail.com",
    tel: "+91-9325359422",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/anishvkalbhor",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/anishvkalbhor",
        icon: Icons.linkedin,

        navbar: true,
      },
      Email: {
        name: "Send Email",
        url: "mailto:anishkalbhor2020@gmail.com",
        icon: Icons.email,

        navbar: true,
      },
      X: {
        name: "X.com",
        url: "https://x.com/KalbhorAni14950",
        icon: Icons.x,

        navbar: true,
      },
      Resume: {
        name: "Resume",
        url: "https://anishvkalbhor-resume.vercel.app",
        icon: NotebookIcon,
        navbar: true,
      }
    },
  },

  work: [
    {
      company: "Aris Investing LLC",
      href: "https://arisinvesting.com/",
      badges: [],
      location: "Bengaluru, India",
      title: "Backend Engineer",
      logoUrl: "/arisinvestinglogo.png",
      start: "Jun 2026",
      end: "Present",
      description:
        "Cut portfolio holdings query time from 25s to 9s at production scale (330+ accounts, ~325K taxlot rows) through EXPLAIN ANALYZE profiling and query restructuring. Built a bulk trade validation API that simulates CSV BUY/SELL batches with netting, multi-lot cascade, and AUTO/LIFO/FIFO/HIFO allocation. Consolidated per-function IAM policies into a shared, least-privilege Lambda role, reducing the stack's resource count by ~50%.",
    },
    {
      company: "Lumovate Intelligence",
      href: "https://www.lumovateintelligence.com/",
      badges: [],
      location: "Remote",
      title: "Software Engineering Intern",
      logoUrl: "/lumovate.png",
      start: "May 2025",
      end: "Aug 2025",
      description:
        "Built Mingle, a full-stack social application with Next.js, TypeScript, Node.js, and MongoDB, shipping real-time chat over WebSockets and a matchmaking flow from schema design to production. Designed a resumable multi-step onboarding and authentication flow with Clerk, increasing user engagement by 20%. Engineered REST APIs with Express.js and Mongoose, with indexing for read-heavy queries and location-aware matching.",
    },
  ],
  education: [
    {
      school: "St. Francis Institute of Technology",
      href: "https://www.sfit.ac.in/",
      degree: "B.E in Information Technology (CGPA: 8.52)",
      logoUrl: "/sfit.png",
      start: "2022",
      end: "2026",
    },
  ],
  projects: [
    {
      title: "Quickserve",
      href: "https://github.com/anishvkalbhor/QuickServe",
      dates: "June 2025 - Present",
      active: false,
      description:
        "A multilingual, voice-first ordering system for quick-service restaurants. It runs a real-time ASR → NLU → RAG → LLM pipeline over WebSockets with sub-second response latency. Fine-tuning Whisper-Large-v2 with LoRA reduced word error rate from 26.34% to 12.39%.",
      technologies: [
        "Python",
        "FastAPI",
        "Next.js",
        "Typescript",
        "MongoDB",
        "WebSockets",
        "Whisper",
        "LoRA",
        "Rasa NLU",
        "RAG",
        "LLMs",
        "TTS & STT"
      ],
      links: [
        {
          type: "Website",
          href: "https://quickserve-mu.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/anishvkalbhor/QuickServe",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Quickserve_Banner.png",
      video:
        "https://res.cloudinary.com/duycyjk2n/video/upload/v1777788841/oljabazi0k1nrct3wul5.mp4",
    },
    {
      title: "Victor",
      href: "https://github.com/inception-js-org/Victor/tree/anish",
      dates: "December 2025",
      active: false,
      description:
        "A production-ready Retrieval-Augmented Generation (RAG) system built with LangChain, featuring intelligent document processing, semantic search, and conversational AI capabilities. The system integrates Google Drive synchronization, web scraping, and multi-modal document processing with enterprise-grade authentication and monitoring.",
      technologies: [
        "Next.js",
        "Typescript",
        "MongoDB",
        "Python",
        "FastAPI",
        "LangChain",
        "Vector Search",
        "RAG Pipeline",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/inception-js-org/Victor/tree/anish",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Victor_Banner.png",
      video: "https://res.cloudinary.com/duycyjk2n/video/upload/v1777734309/dhc2y7wwrpzw6dbn1eez.mp4",
    },
    {
      title: "PCOS Detect",
      href: "https://github.com/anishvkalbhor/PCOS",
      dates: "January 2026 - Present",
      active: false,
      description:
        "A multimodal AI diagnostic system that fuses tabular risk inference and ultrasound classification into a unified PCOS risk score, reaching 81.38% overall accuracy (86% ROC-AUC and recall on ultrasound screening). Includes Grad-CAM explainability and per-user risk tracking.",
      technologies: [
        "Next.js",
        "Typescript",
        "SQLite",
        "Python",
        "FastAPI",
        "PyTorch",
        "CatBoost",
        "EfficientNet-B0",
        "JWT Authentication",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/anishvkalbhor/PCOS",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/PCOS_Detect_Banner.png",
      video: "https://res.cloudinary.com/duycyjk2n/video/upload/v1777790149/pmq41rw1bo7qsj60qaay.mp4",
    },
    {
      title: "Devpress",
      href: "https://anishvkalbhor-devpress.vercel.app",
      dates: "November 2025",
      active: false,
      description:
        "DevPress is a modern, full-stack blogging application built to demonstrate a clean, type-safe, and scalable architecture. It allows users to create, read, edit, and delete blog posts, manage categories, upload images, and search for content - all through a seamless and responsive interface.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Monorepo Architecture",
        "tRPC",
        "Drizzle ORM",
        "Tiptap Editor",
        "Zod Validation",
      ],
      links: [
        {
          type: "Website",
          href: "https://anishvkalbhor-devpress.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/anishvkalbhor/fullstack_blogging_application",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://res.cloudinary.com/duycyjk2n/video/upload/v1777738552/ijvzwwed1ooyxfrlijqd.mp4",
    },
    {
      title: "Attendix",
      href: "https://github.com/inception-js-org/HackCrypt",
      dates: "January 2026",
      active: false,
      description:
        "ATTENDIX is an AI-powered smart attendance and biometric identity verification system built as part of the HackCrypt 2026 Hackathon. It combines facial recognition and fingerprint verification to provide a secure, contactless, and efficient way to verify student and faculty presence in educational institutions.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Clerk Authentication",
        "Drizzle ORM",
        "Python",
        "FastAPI",
        "OpenCV",
        "Pinecone",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/inception-js-org/HackCrypt",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://res.cloudinary.com/duycyjk2n/video/upload/v1777791229/y7dxdeik9h0smzrs0qh0.mp4",
    },
  ],
  hackathons: [
    {
      title: "Prakalp (2nd Prize) - Quickserve",
      dates: "April 2026",
      location: "Mumbai, India",
      description:
        "Presented Quickserve at Prakalp, an inter-college competition organized by the Computer Department of St. Francis Institute of Technology, and secured 2nd prize among 50+ teams for our AI-powered voice-first ordering system for restaurant workflows.",
      image:
        "/sfit.png",
      links: [
        {
          title: "Certificate",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://drive.google.com/file/d/1L8qSXMlSdZ4-Q03e1YIj5a2wMITjAfvC/view?usp=sharing",
        },
      ],
    },
    {
      title: "Colloquium (3rd Prize) - Quickserve",
      dates: "March 2026",
      location: "Mumbai, India",
      description:
        "Presented Quickserve at Colloquium, a college-level competition organized by the Information Technology Department of St. Francis Institute of Technology, and secured 3rd prize among 100+ teams for our AI-powered voice-first ordering system for restaurant workflows.",
      image:
        "/sfit.png",
      links: [
        {
          title: "Certificate",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://drive.google.com/file/d/1RCSuDBi0NVT0PwKf3gVY4LttDFKKM5SP/view?usp=drive_link",
        },
      ],
    },
    {
      title: "Hackrypt - Cosmic Cypher (3rd Runner up)",
      dates: "January 2026",
      location: "Mumbai, India",
      description:
        "Developed a modern, AI-powered biometric attendance and identity verification platform built for educational institutions combining facial recognition with fingerprint verification to provide a secure, contactless, and efficient way to verify student and faculty presence.",
      image:
        "/Hackrypt.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [
        {
          title: "LinkedIn",
          icon: <Icons.linkedin className="h-4 w-4" />,
          href: "https://www.linkedin.com/posts/anishvkalbhor_trcac-devclub-hackrypt-ugcPost-7418559526729232384-U475",
        },
      ],
    },
    {
      title: "Crakathon (IIT Bombay) - (3rd Runner up)",
      dates: "January 2026",
      location: "Mumbai, India",
      description:
        "Developed an object detection model to identify and classify road damage using the RDD2022 dataset. The approach leveraged YOLO-based architectures, explored suitable backbones and domain-specific data augmentations, and incorporated ensembling strategies to improve performance.",
      icon: "public",
      image:
        "/Crakathon.png",
      links: [
        {
          title: "Certificate",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://drive.google.com/file/d/1kbYchXxDNNFLCebwU_xH4d3wvpeqq_WH/view?usp=drive_link",
        },
      ],
    },
    {
      title: "Smart India Hackathon (Finalists) - Victor",
      dates: "December 2025",
      location: "Rourkela, India",
      description:
        "Developed a production-ready Retrieval-Augmented Generation (RAG) system for Ministry of Education, India, performing efficient RAG over a large corpus of educational documents",
      image:
        "/SIH_logo.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [
        {
          title: "Github",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/inception-js-org/Victor/tree/anish",
        },
      ],
    },
  ],
} as const;