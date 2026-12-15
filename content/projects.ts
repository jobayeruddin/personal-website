import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "photon-compliance",
    name: "BD-DocLock - A compliance management platform",
    category: "SaaS ∙ Mobile App",
    published: true,
    featured: true,
    isClientWork: null,
    permissionConfirmed: false,
    status: "completed",
    summary: "Compliance automation platform for regulated industries.",
    role: "Full-stack lead",
    teamContext: "2 engineers, 1 designer, 1 PM",
    stack: ["React Native", "JavaScript", "Laravel", "MySQL", "PHP"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/photon-compliance/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "Regulated businesses need a reliable way to manage compliance documentation, track requirements, and coordinate internal processes. Disconnected workflows make it difficult to maintain visibility and accountability.",
      audience: "Organizations operating in regulated industries, including compliance teams and the employees responsible for maintaining documentation and meeting regulatory requirements.",
      myRole: "Worked as Full-stack Lead in a team of 2 engineers, 1 designer, and 1 PM. Contributed across application development, technical implementation, and coordination of full-stack delivery.",
      built: "Contributed to a compliance management platform with a React Native mobile application and a Laravel backend, supported by a MySQL database.",
      tradeoff: "Worked within an established Laravel and MySQL backend architecture while using React Native for the mobile experience, balancing development needs across the application layers.",
      result: "Completed the platform's development. The project brought compliance management workflows into a dedicated software platform.",
      next: "Add more detail around the actual compliance workflows, document lifecycle, user permissions, and integrations. Include measurable adoption or operational outcomes if available."
    }
  },
  {
    slug: "erp-pos-inventory",
    name: "Custom ERP System",
    category: "B2B ∙ Web App",
    published: true,
    featured: true,
    isClientWork: null,
    permissionConfirmed: false,
    status: "completed",
    summary: "End-to-end Accounts and Inventory Management System for SMEs and RMG businesses. Will add HRM to it soon.",
    role: "Full-stack engineer",
    teamContext: "3 engineers, 1 designer",
    stack: ["React", "Next.js", "Laravel", "MySQL"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/erp-pos-inventory/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "SMEs and RMG businesses often manage accounting and inventory through disconnected tools and manual processes, making it harder to maintain accurate operational and financial records.",
      audience: "Small and medium-sized businesses and ready-made garment (RMG) businesses that need centralized accounts and inventory management.",
      myRole: "Worked as a Full-stack Engineer in a team of 3 engineers and 1 designer, contributing to frontend and backend development.",
      built: "An end-to-end ERP system covering accounts and inventory management, using React, Next.js, Laravel, and MySQL.",
      tradeoff: "Focused the initial scope on accounting and inventory workflows rather than expanding into every ERP function at once. This keeps the core operational modules focused while leaving room for additional modules.",
      result: "Completed the initial accounts and inventory management system. The platform is designed to support business operations through a centralized system.",
      next: "Extend the platform with Human Resource Management (HRM), connecting employee and workforce operations with the existing ERP modules."
    }
  },
  {
    slug: "khelboo-staff-panel",
    name: "KHELBOO Staff Panel",
    category: "Marketplace · Web App",
    published: false,
    featured: false,
    isClientWork: false,
    permissionConfirmed: false,
    status: "completed",
    summary:
      "An internal web panel built from scratch to support KHELBOO's staff-side operations.",
    role: "Product Development & Frontend Engineer",
    teamContext: "Core team member",
    stack: ["Next.js", "JavaScript"],
    visual: null,
    placeholderSrc: "null",
    links: {
      demo: null,
      repo: null,
    },
    caseStudy: {
      problem:
        "KHELBOO needed an internal web interface for its staff to interact with and manage the platform's operations.",
      audience:
        "KHELBOO's internal staff and operations team.",
      myRole:
        "Owned the frontend development and contributed to product discussions, feature planning, and translating operational requirements into interface functionality.",
      built: [
        "Designed and developed the staff panel frontend from scratch.",
        "Implemented the interface using Next.js and JavaScript.",
        "Contributed to decisions about feature behavior and how the system should serve its intended users.",
      ],
      tradeoff:
        "Built the panel as a dedicated frontend application rather than extending an existing system or codebase.",
      result:
        "Delivered a staff-facing web application built from scratch for the KHELBOO ecosystem.",
      next:
        "Document the individual staff workflows, implemented modules, and key interface decisions.",
    },
  },

  {
    slug: "khelboo-seller-panel",
    name: "KHELBOO Seller Panel",
    category: "Marketplace · Web App",
    published: false,
    featured: false,
    isClientWork: false,
    permissionConfirmed: false,
    status: "completed",
    summary:
      "A seller-facing web dashboard developed from scratch for the KHELBOO marketplace.",
    role: "Product Development & Frontend Engineer",
    teamContext: "Core team member",
    stack: ["Next.js", "JavaScript"],
    visual: null,
    placeholderSrc: "null",
    links: {
      demo: null,
      repo: null,
    },
    caseStudy: {
      problem:
        "The marketplace needed a dedicated web interface for sellers to interact with the platform.",
      audience:
        "Sellers using the KHELBOO marketplace.",
      myRole:
        "Owned frontend implementation and contributed to product decisions, feature discussions, and translating seller requirements into system functionality.",
      built: [
        "Developed the seller panel frontend entirely from scratch.",
        "Used Next.js and JavaScript as the development foundation.",
        "Worked through feature requirements and interface behavior from the seller's perspective.",
      ],
      tradeoff:
        "Developed a dedicated seller-facing application rather than adapting an existing dashboard or codebase.",
      result:
        "Delivered a standalone seller panel as part of the KHELBOO product ecosystem.",
      next:
        "Add specific seller workflows, modules, and screenshots to make the case study more concrete.",
    },
  },

  {
    slug: "khelboo-user-app",
    name: "KHELBOO User App",
    category: "Marketplace · Mobile App",
    published: false,
    featured: true,
    isClientWork: false,
    permissionConfirmed: false,
    status: "completed",
    summary:
      "A React Native mobile application built from scratch for users of the KHELBOO marketplace.",
    role: "Product Development & Mobile Engineer",
    teamContext: "Core team member",
    stack: ["React Native", "JavaScript"],
    visual: null,
    placeholderSrc: null,
    links: {
      demo: null,
      repo: null,
    },
    caseStudy: {
      problem:
        "KHELBOO needed a dedicated mobile application to provide users with access to its marketplace experience.",
      audience:
        "Customers and users of the KHELBOO platform.",
      myRole:
        "Personally handled the mobile frontend development from the initial implementation through Android release builds. Also contributed to product feature discussions and user-focused decisions.",
      built: [
        "Built the mobile application from scratch using React Native.",
        "Implemented application features and interface functionality.",
        "Integrated notification functionality.",
        "Handled the Android build process and generated APK/AAB release artifacts.",
      ],
      tradeoff:
        "Used React Native to develop the mobile application within the existing JavaScript development ecosystem.",
      result:
        "Delivered a complete React Native application and handled its Android release build preparation.",
      next:
        "Document the main user journeys, specific features, notification behavior, and published release details.",
    },
  },

  {
    slug: "khelboo-seller-app",
    name: "KHELBOO Seller App",
    category: "Marketplace · Mobile App",
    published: false,
    featured: true,
    isClientWork: false,
    permissionConfirmed: false,
    status: "completed",
    summary:
      "A dedicated React Native mobile application built from scratch for KHELBOO sellers.",
    role: "Product Development & Mobile Engineer",
    teamContext: "Core team member",
    stack: ["React Native", "JavaScript"],
    visual: null,
    placeholderSrc: null,
    links: {
      demo: null,
      repo: null,
    },
    caseStudy: {
      problem:
        "Sellers needed a dedicated mobile interface to interact with the KHELBOO platform.",
      audience:
        "Sellers and merchants using KHELBOO.",
      myRole:
        "Personally owned the mobile frontend implementation, from building the application to preparing Android release artifacts. Also contributed to seller-focused product decisions.",
      built: [
        "Developed the seller mobile application from scratch using React Native.",
        "Implemented application features and interface functionality.",
        "Integrated notification functionality.",
        "Generated Android APK/AAB release builds.",
      ],
      tradeoff:
        "Built a dedicated seller mobile experience rather than relying exclusively on the seller web panel.",
      result:
        "Delivered a standalone React Native seller application with Android release builds prepared.",
      next:
        "Document the seller workflows, individual features, and notification use cases.",
    },
  },

  {
    slug: "oodaktar-doctor-panel",
    name: "Oodaktar Doctor Panel",
    category: "HealthTech · Web App",
    published: false,
    featured: true,
    isClientWork: false,
    permissionConfirmed: false,
    status: "archived",
    summary:
      "A doctor-facing web application developed as part of the Oodaktar healthcare platform.",
    role: "Frontend Lead & Product Development",
    teamContext: "Led frontend development and mentored 1 frontend developer.",
    stack: [],
    visual: null,
    placeholderSrc: null,
    links: {
      demo: null,
      repo: null,
    },
    caseStudy: {
      problem:
        "Oodaktar needed a dedicated doctor-facing interface as part of its healthcare platform.",
      audience:
        "Doctors and healthcare professionals using Oodaktar.",
      myRole:
        "Led frontend development, personally contributed to implementation, and guided another frontend developer. Also worked on translating customer requirements into useful product functionality.",
      built: [
        "Developed and led frontend implementation for the doctor panel.",
        "Coordinated frontend development with another developer.",
        "Translated user and customer requirements into interface and feature requirements.",
        "Contributed to product decisions based on the needs of doctors and the intended users.",
      ],
      tradeoff:
        "Balanced implementation decisions with product requirements, considering both development needs and the practical usefulness of features to doctors.",
      result:
        "Contributed to the development of Oodaktar's doctor-facing application while leading its frontend work.",
      next:
        "Add the exact technology stack, implemented doctor workflows, and examples of product decisions.",
    },
  },

  {
    slug: "oodaktar-assistant-app",
    name: "Oodaktar Assistant App",
    category: "HealthTech · Mobile App",
    published: false,
    featured: true,
    isClientWork: false,
    permissionConfirmed: false,
    status: "archived",
    summary:
      "A mobile application developed for the assistant-facing workflows within the Oodaktar healthcare platform.",
    role: "Frontend Lead & Mobile Developer",
    teamContext: "Led frontend development and mentored 1 frontend developer.",
    stack: [],
    visual: null,
    placeholderSrc: null,
    links: {
      demo: null,
      repo: null,
    },
    caseStudy: {
      problem:
        "The Oodaktar platform required a dedicated mobile experience for its assistant-side users.",
      audience:
        "Assistants and support personnel working within the Oodaktar platform.",
      myRole:
        "Led and personally contributed to the mobile frontend implementation. Also mentored a frontend developer, including helping them learn React Native.",
      built: [
        "Developed the assistant mobile application's frontend.",
        "Led frontend implementation and coordinated development work.",
        "Mentored another frontend developer in React Native.",
        "Translated product and customer requirements into application functionality.",
      ],
      tradeoff:
        "Considered the practical needs of assistant-side users when making frontend and feature implementation decisions.",
      result:
        "Contributed to the assistant mobile application and led the frontend development effort.",
      next:
        "Add the confirmed mobile framework, specific assistant workflows, and screenshots.",
    },
  },

  {
    slug: "oodaktar-user-app",
    name: "Oodaktar User App",
    category: "HealthTech · Mobile App",
    published: false,
    featured: true,
    isClientWork: false,
    permissionConfirmed: false,
    status: "archived",
    summary:
      "A user-facing mobile application developed as part of the Oodaktar healthcare platform.",
    role: "Frontend Lead & Mobile Developer",
    teamContext: "Led frontend development and mentored 1 frontend developer.",
    stack: [],
    visual: null,
    placeholderSrc: null,
    links: {
      demo: null,
      repo: null,
    },
    caseStudy: {
      problem:
        "Oodaktar needed a dedicated mobile application for users interacting with its healthcare services.",
      audience:
        "Users and customers of the Oodaktar platform.",
      myRole:
        "Personally developed and led the frontend implementation, while contributing to product decisions and translating customer requirements into useful application functionality.",
      built: [
        "Developed the user mobile application's frontend.",
        "Led frontend implementation across the application.",
        "Worked through customer requirements and translated them into system functionality.",
        "Evaluated features from the user's perspective when making product decisions.",
      ],
      tradeoff:
        "Focused on making product functionality practical for users while balancing customer requirements and implementation considerations.",
      result:
        "Contributed to the development of Oodaktar's user-facing mobile application and its overall product experience.",
      next:
        "Add the confirmed technology stack, core user journeys, and specific features implemented.",
    },
  },
  {
    slug: "meal-logging",
    name: "Meal recognition and logging application",
    category: "HealthTech ∙ Mobile App",
    published: true,
    featured: true,
    isClientWork: null,
    permissionConfirmed: false,
    status: "active",
    summary: "AI-powered meal tracking with photo recognition.",
    role: "Full-stack lead & AI integration",
    teamContext: "2 engineers, 1 ML engineer, 1 designer",
    stack: ["React Native", "Expo", "Next.js", "JavaScript"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/meal-logging/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "Traditional food tracking requires users to manually identify meals and enter nutritional information, making consistent meal logging time-consuming.",
      audience: "People who want to monitor their eating habits and maintain a record of their meals without relying entirely on manual food entry.",
      myRole: "Worked as Full-stack Lead and handled AI integration in a team of 2 engineers, 1 ML engineer, and 1 designer.",
      built: "An AI-powered meal tracking application with camera-based meal recognition and logging, using React Native, Expo, Next.js, and JavaScript.",
      tradeoff: "Combined mobile-first meal capture with AI-assisted recognition rather than relying exclusively on manual food logging. AI recognition and application logic were handled as distinct parts of the system.",
      result: "Developed an AI-powered meal recognition and logging application. The project is still active.",
      next: "Improve recognition reliability, meal-editing workflows, nutritional information, and the overall logging experience."
    }
  },
  {
    slug: "ai-employee-management",
    name: "Contentify - AI Employee Management and Audit System",
    category: "HRTech ∙ Web App",
    published: true,
    featured: true,
    isClientWork: null,
    permissionConfirmed: false,
    status: "active",
    summary: "AI-powered employee management with AI access controls and auditing.",
    role: "Full-stack engineer",
    teamContext: "2 engineers, 1 PM",
    stack: ["Next.js", "JavaScript", "MySQL", "Sequelize", "OpenAI"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/ai-employee-management/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "Organizations need better visibility into how employees interact with AI tools, particularly when access to AI capabilities and responsible usage need to be managed and audited.",
      audience: "Organizations, administrators, and teams that need to manage employee access to AI systems and monitor AI usage.",
      myRole: "Worked as a Full-stack Engineer in a team of 2 engineers and 1 PM, contributing to the development of the application.",
      built: "An AI-powered employee management and auditing platform using Next.js, JavaScript, MySQL, Sequelize, and OpenAI integration.",
      tradeoff: "Combined traditional employee management capabilities with AI access controls and auditing, keeping employee operations and AI governance within one application.",
      result: "Developed an AI-powered employee management and audit system. The project is currently active.",
      next: "Expand auditing capabilities, improve access-control management, and develop more comprehensive reporting and monitoring workflows."
    }
  },
  {
    slug: "joshko-property-management-dashboard",
    name: "Joshco - Property Management Dashboard",
    category: "PropTech ∙ SaaS ∙ Web App",
    published: true,
    featured: false,
    isClientWork: false,
    permissionConfirmed: false,
    status: "completed",
    summary:
      "A web-based dashboard for multi-tenant rental management and tenant-screening operations.",
    role: "Frontend Developer",
    teamContext: "Employer project at Oservo",
    stack: ["JavaScript", "Custom Framework"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/joshko-dashboard/800/800",
    links: {
      demo: null,
      repo: null,
    },
    caseStudy: {
      problem:
        "Property management businesses need software to handle rental operations and tenant-screening workflows across multiple tenants.",
      audience:
        "Property managers, landlords, and rental management businesses.",
      myRole:
        "Worked as a Frontend Developer at Oservo, contributing to the web-based dashboard for Joshko.",
      built:
        "Contributed to the frontend of a multi-tenant property and tenant-management platform, working within the company's existing custom framework.",
      tradeoff:
        "Adapted to the employer's existing framework and application structure instead of introducing a separate frontend stack.",
      result:
        "Contributed to the development of Joshko's web-based property management experience.",
      next:
        "Add the specific dashboard modules, screens, and workflows I personally implemented.",
    },
  },

  {
    slug: "joshko-property-management-mobile",
    name: "Joshco - Property Management Mobile App",
    category: "PropTech ∙ SaaS ∙ Mobile App",
    published: true,
    featured: false,
    isClientWork: false,
    permissionConfirmed: false,
    status: "completed",
    summary:
      "A React Native mobile application for the Joshko property and tenant-management platform. My first React Native project, learned and picked up in a single night to meet the project's requirements.",
    role: "Frontend Developer",
    teamContext: "Employer project at Oservo",
    stack: ["React Native", "JavaScript", "Custom Framework"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/joshko-mobile/800/800",
    links: {
      demo: null,
      repo: null,
    },
    caseStudy: {
      problem:
        "The Joshko platform also needed a mobile experience to support its property and tenant-management workflows.",
      audience:
        "Property managers and users involved in rental and tenant-management operations.",
      myRole:
        "Contributed to the mobile application's frontend as a Frontend Developer at Oservo.",
      built:
        "Worked on the React Native mobile application using JavaScript and the company's custom framework.",
      tradeoff:
        "This was my first React Native project. With the project requiring me to work in a technology I hadn't used before, I learned the framework in a single night and started applying it to the project.",
      result:
        "Got up to speed with React Native under a tight project requirement and contributed to the development of the mobile application.",
      next:
        "Add the exact mobile screens, features, and workflows I implemented.",
    },
  },
  {
    slug: "addgpt",
    name: "AddGPT - Chat History Extension",
    category: "Developer Tool ∙ Chrome Extension",
    published: true,
    featured: false,
    isClientWork: false,
    permissionConfirmed: true,
    status: "completed",
    summary: "A Chrome extension concept for bringing previous ChatGPT conversations together in one window.",
    role: "Creator & Developer",
    teamContext: "Independent project",
    stack: ["JavaScript", "React", "Chrome Extension APIs"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/addgpt/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "Navigating and revisiting previous ChatGPT conversations across separate chat sessions can interrupt workflows and make conversation history difficult to work with.",
      audience: "Frequent ChatGPT users, developers, and people who rely on AI conversations for ongoing work.",
      myRole: "Identified the problem, developed the product concept, and built the browser extension.",
      built: "A Chrome extension designed to bring previous user and assistant messages into a unified window.",
      tradeoff: "Focused on improving access to existing conversation history rather than creating another standalone AI chat interface.",
      result: "Developed a solution around a workflow that later received a similar native feature in ChatGPT, validating the underlying product problem.",
      next: "Explore richer conversation navigation, organization, search, and contextual access."
    }
  },
  {
    slug: "rag-voice-assistant",
    name: "RAG Voice Assistant",
    category: "AI ∙ Automation",
    published: true,
    featured: false,
    isClientWork: false,
    permissionConfirmed: true,
    status: "completed",
    summary: "A retrieval-augmented voice assistant built using self-hosted automation and database infrastructure.",
    role: "System Designer & Developer",
    teamContext: "Independent project",
    stack: ["n8n", "Supabase", "Docker", "Portainer", "VPS"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/rag-voice-assistant/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "A useful voice assistant needs to retrieve relevant information from a knowledge source rather than relying entirely on a language model's general knowledge.",
      audience: "Users who need conversational access to information stored in a knowledge base.",
      myRole: "Designed and implemented the RAG voice-assistant workflow and handled the self-hosted infrastructure.",
      built: "A retrieval-augmented voice assistant using n8n for workflow orchestration and Supabase as the self-hosted database infrastructure.",
      tradeoff: "Chose self-hosted infrastructure to maintain control over the automation and database environment, accepting responsibility for deployment and maintenance.",
      result: "Built a working RAG voice-assistant system and gained hands-on experience with Docker-based deployment, VPS management, and Portainer.",
      next: "Improve retrieval quality, conversational reliability, monitoring, and deployment maintainability."
    }
  },
  {
    slug: "oil-pump-management",
    name: "Oil Pump Management System",
    category: "CivicTech ∙ Web App",
    published: true,
    featured: false,
    isClientWork: false,
    permissionConfirmed: true,
    status: "active",
    summary: "A fuel distribution and inventory management platform designed around Bangladesh's fuel availability challenges.",
    role: "Backend & Database Architecture",
    teamContext: "2 contributors",
    stack: ["Next.js", "JavaScript", "MySQL", "Prisma", "Better Auth"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/oil-pump-management/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "Fuel shortages and long queues create difficulties for vehicle owners and fuel stations. There is a need for better visibility into fuel availability, distribution, and inventory.",
      audience: "Vehicle owners, fuel station operators, and system administrators in Bangladesh.",
      myRole: "Leading backend architecture, database design, and API planning while collaborating with another contributor.",
      built: "Developed the requirements, database architecture, ERD, and initial interface planning for a system covering vehicle registration, pump discovery, fuel requests, verification, distribution, and inventory tracking.",
      tradeoff: "Designed distinct inventory and fuel transaction workflows to maintain historical records and accountability rather than treating stock changes as simple quantity updates.",
      result: "Completed the initial requirements analysis and database design, with application development progressing.",
      next: "Complete the backend and frontend integration, fuel distribution workflows, and operational monitoring."
    }
  },
  {
    slug: "react-chrome-extension-builder",
    name: "React Chrome Extension Builder",
    category: "Developer Tool ∙ Open Source",
    published: true,
    featured: false,
    isClientWork: false,
    permissionConfirmed: true,
    status: "completed",
    summary: "An open-source project exploring a React-based workflow for building Chrome extensions.",
    role: "Creator & Developer",
    teamContext: "Independent project",
    stack: ["React", "JavaScript", "Chrome Extension APIs"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/react-extension-builder/800/800",
    links: {
      demo: null,
      repo: "https://github.com/jobayeruddin/React-Chrome-Extension-Builder"
    },
    caseStudy: {
      problem: "Building Chrome extensions with React requires additional configuration and integration between the React development workflow and Chrome's extension architecture.",
      audience: "React developers interested in building browser extensions.",
      myRole: "Identified the developer experience problem and built an open-source solution.",
      built: "A project intended to simplify the creation of Chrome extensions using React.",
      tradeoff: "Focused on making the existing React development workflow more accessible to extension development rather than requiring developers to work entirely with traditional extension interfaces.",
      result: "Published an open-source project demonstrating an approach to React-based Chrome extension development.",
      next: "Improve the setup experience, documentation, developer tooling, and compatibility with modern Chrome extension APIs."
    }
  },
  {
    slug: "autodash",
    name: "AutoDash - AI Facebook Page Management",
    category: "AI ∙ SaaS Dashboard",
    published: true,
    featured: true,
    isClientWork: false,
    permissionConfirmed: false,
    status: "active",
    summary: "A centralized control plane for configuring, managing, and monitoring AI-powered Facebook page automation.",
    role: "Full-stack Engineer",
    teamContext: "Internal product",
    stack: [
      "Next.js 16",
      "JavaScript",
      "React 19",
      "HeroUI v3",
      "Tailwind CSS v4",
      "SWR",
      "TanStack Table",
      "Facebook Graph API",
      "OpenAI",
      "n8n",
      "Qdrant"
    ],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/autodash/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "Managing AI-powered Facebook commerce automation requires coordinating multiple pages, AI configurations, agent workflows, prompt templates, product context, and vector embeddings. Without a centralized interface, these operations become difficult to configure and monitor.",
      audience: "Internal administrators and teams operating AI-powered Facebook commerce automation across multiple business pages.",
      myRole: "Developed the dashboard experience and integrated its frontend with a backend API responsible for Facebook Graph API operations, OpenAI integrations, n8n workflows, and Qdrant vector search.",
      built: "A single-tenant super-admin dashboard featuring a seven-step onboarding wizard, business and Facebook page management, configurable AI settings, toggleable comment, DM, and vision agents, prompt templates, ingested post contexts, embedding synchronization, operational health monitoring, and activity logs.",
      tradeoff: "Kept the frontend in pure JavaScript and used SWR for server-state management, with selective caching and revalidation behavior. Separated the dashboard from the underlying automation infrastructure through a dedicated backend API.",
      result: "Implemented real API-backed data flows across the major dashboard modules, replacing most mock datasets with live data hooks. Token-status visibility and the initial onboarding loading state retain limited fallback behavior.",
      next: "Complete token-status API support, remove remaining mock fallbacks, improve operational monitoring, and strengthen embedding synchronization and recovery workflows."
    }
  }

  // {
  //   slug: "document-extraction",
  //   name: "Document extraction product",
  //   category: "AI ∙ Web App",
  //   published: true,
  //   featured: true,
  //   isClientWork: null,
  //   permissionConfirmed: false,
  //   status: "completed",
  //   summary: "Automated document parsing and data extraction pipeline.",
  //   role: "Backend & AI engineer",
  //   teamContext: "1 ML engineer, 1 backend engineer",
  //   stack: ["Python", "FastAPI", "PostgreSQL", "Tesseract", "LayoutLM"],
  //   visual: null,
  //   placeholderSrc: "https://picsum.photos/seed/document-extraction/800/800",
  //   links: { demo: null, repo: null },
  //   caseStudy: {
  //     problem: "TODO:",
  //     audience: "TODO:",
  //     myRole: "TODO:",
  //     built: "TODO:",
  //     tradeoff: "TODO:",
  //     result: "TODO:",
  //     next: "TODO:",
  //   },
  // },
  // {
  //   slug: "startup-toolkit",
  //   name: "Startup product toolkit",
  //   category: "SaaS ∙ Web App",
  //   published: true,
  //   featured: true,
  //   isClientWork: null,
  //   permissionConfirmed: false,
  //   status: "completed",
  //   summary: "Component library and starter kit for early-stage founders.",
  //   role: "Full-stack lead",
  //   teamContext: "1 engineer, 1 designer",
  //   stack: ["Next.js", "TypeScript", "Tailwind", "Storybook"],
  //   visual: null,
  //   placeholderSrc: "https://picsum.photos/seed/startup-toolkit/800/800",
  //   links: { demo: null, repo: null },
  //   caseStudy: {
  //     problem: "TODO:",
  //     audience: "TODO:",
  //     myRole: "TODO:",
  //     built: "TODO:",
  //     tradeoff: "TODO:",
  //     result: "TODO:",
  //     next: "TODO:",
  //   },
  // },

];

export function getPublishedProjects(): Project[] {
  return projects.filter((p) => p.published);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.published && p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug && p.published);
}

export function getProjectsByCategory(): Record<string, Project[]> {
  return getPublishedProjects().reduce(
    (acc, project) => {
      if (!acc[project.category]) acc[project.category] = [];
      acc[project.category].push(project);

      return acc;
    },
    {} as Record<string, Project[]>,
  );
}
