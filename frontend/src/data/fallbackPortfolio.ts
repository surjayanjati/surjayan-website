import { SiteContent } from "@/types/portfolio";

export const fallbackPortfolio: SiteContent = {
  profile: {
    name: "Surjayan Jati",
    title: "Software Developer",
    location: "",
    availability: "Available for product builds, platform work, and modern frontend refreshes.",
    greeting: "Hi, Surjayan Jati here.",
    summary:
      "Full-stack developer with 3+ years of experience building polished web and mobile products, dependable APIs, backend services, deployment services, and microservices for production teams.",
    links: [
      {
        label: "Phone",
        value: "8240765325",
        href: "tel:+918240765325"
      },
      {
        label: "Email",
        value: "surjojati@gmail.com",
        href: "mailto:surjojati@gmail.com"
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/surjayan-jati",
        href: "https://www.linkedin.com/in/surjayan-jati"
      },
      {
        label: "GitHub",
        value: "github.com/surjayanjati",
        href: "https://github.com/surjayanjati"
      }
    ],
    skillGroups: [
      {
        category: "Frontend Craft",
        items: ["React", "Next.js", "Redux", "Microfrontend"]
      },
      {
        category: "Backend Systems",
        items: [
          "Node.js",
          "Express.js",
          "REST APIs",
          "Microservices",
          "MongoDB",
          "SQL",
          "Azure Functions",
          "Serverless Architecture"
        ]
      },
      {
        category: "Cloud Work",
        items: [
          "Azure Deployment",
          "Azure Storage",
          "Azure queue",
          "ACA",
          "S3",
          "EC2",
          "Azure Service Bus",
          "Azure Pub Sub"
        ]
      },
      {
        category: "Tools",
        items: ["Firebase", "Redis", "Rabbitmq", "Docker", "Expo"]
      }
    ]
  },
  sections: {
    about: {
      index: "01",
      eyebrow: "About",
      title: "Building modern product experiences that stay clear for users and sturdy for teams.",
      description:
        "My work sits between product thinking, UI craft, and reliable backend execution.",
      bio: [
        "I enjoy taking an idea from rough product direction into interfaces, APIs, workflows, and production releases that feel considered end to end.",
        "That usually means combining React or React Native surfaces with Node.js services, cloud queues, storage pipelines, and practical AI-assisted features.",
        "I care about clean delivery, maintainable systems, and products that still feel calm and easy to use as they grow."
      ],
      themes: [
        {
          title: "Frontend Craft",
          items: ["React", "Next.js", "React Native", "Redux"]
        },
        {
          title: "Backend Systems",
          items: [
            "Node.js",
            "Express.js",
            "REST APIs",
            "Microservices",
            "MongoDB",
            "SQL",
            "Azure Functions",
            "Queues"
          ]
        },
        {
          title: "Cloud Delivery",
          items: ["Azure Deployment", "AWS Deployment", "Amazon S3", "Blob Storage", "CI/CD", "GitHub Actions"]
        },
        {
          title: "Shipping Work",
          items: ["Firebase", "RabbitMQ", "Play Store", "App Store"]
        }
      ]
    },
    experience: {
      index: "00",
      eyebrow: "Experience",
      title: "Roles I have taken.",
      description:
        "I’ve worked across frontend delivery, backend architecture, integrations, reporting, and release workflows.",
      guide: "The timeline below gives the quickest read on scope and impact."
    },
    projects: {
      index: "03",
      eyebrow: "Projects",
      title: "Production systems and features I have built or managed.",
      description:
        "These projects show the backend systems, APIs, and interfaces I owned or contributed to.",
      guide: "Open any project to see what I handled."
    },
    skills: {
      index: "05",
      eyebrow: "Skills",
      title: "A working stack shaped around shipping dependable products fast.",
      description:
        "Grouped by capability so teams can quickly see where I contribute across frontend, backend, cloud, and delivery.",
      guide: "Useful for matching product needs with implementation strength."
    },
    contact: {
      index: "04",
      eyebrow: "Contact",
      title: "A straightforward way to continue the conversation.",
      description:
        "Reach out to discuss building end-to-end systems—from clean database schemas and worker queues to performant, responsive interfaces designed for long-term production stability.",
      guide: "You can use the form or contact links below."
    }
  },
  experiences: [
    {
      id: "respage",
      role: "Sr. Software Engineer - (Respage Technologies)",
      company: "",
      location: "Jaipur, India",
      period: "March 2023 - Present",
      stack: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "React",
        "React Native",
        "MongoDB",
        "SQL",
        "Firebase",
        "Microservices",
        "Azure Functions",
        "Azure Deployment",
        "RabbitMQ"
      ],
      achievements: [
        "Worked closely with leadership on product planning, backend architecture, and delivery strategy.",
        "Engineered downstream conversion tracking pipelines integrating Meta Conversions API (CAPI), mapping trial conversions back to ad-attributions to optimize ad-targeting scopes, helping scale organizational revenue by up to 3x.",
        "Built APIs for campaigns, lead automation, payments, uploads, AI meal logging, and WhatsApp integrations.",
        "Shipped responsive web and mobile experiences with React, React Native, and Redux, implementing global state management and asynchronous store actions with Redux Thunk.",
        "Supported push notifications, release workflows, and production deployments across mobile stores.",
        "Built and maintained backend services and microservices for scalable production workflows.",
        "Designed and managed event-driven cloud architectures on Azure, leveraging Azure Functions, Blob Storage, and Queue Storage for serverless, asynchronous task execution.",
        "Implemented reliable message queue management and background processing pipelines using RabbitMQ and Azure Storage Queues to handle high-throughput workloads."
      ]
    },
    {
      id: "nomatic-techworks",
      role: "Software Engineer - (Nomatic Techworks)",
      company: "",
      location: "Jaipur, India",
      period: "March 2023 - May 2024",
      stack: [
        "React",
        "React Native",
        "Node.js",
        "Express.js",
        "MongoDB",
        "SQL",
        "Redux",
        "Firebase",
        "REST APIs",
        "Microservices"
      ],
      achievements: [
        "Built product features across web and mobile interfaces for the Reshape ecosystem and related internal tools.",
        "Delivered responsive React and React Native flows focused on onboarding, tracking, and daily user engagement.",
        "Worked with backend teams on API integration, data handling, microservices, and production-ready user journeys.",
        "Improved release quality through bug fixing, feature refinement, and close coordination with product stakeholders."
      ]
    }
  ],
  projects: [
    {
      id: "reshope-fitness",
      name: "Reshope Fitness Platform",
      category: "AI-Powered Fitness Product",
      period: "Featured Product Build",
      tagline: "A connected fitness product where AI-assisted meal logging, coaching workflows, and reporting had to feel dependable in production.",
      role: "Full-stack product development",
      collaboration: "Product, backend, web, and mobile delivery",
      status: "Live product ecosystem",
      summary:
        "Built backend and product features for a fitness platform focused on meal tracking, workout monitoring, AI-assisted coaching, and trainer-facing workflows.",
      highlights: [
        "Integrated OpenAI and Azure-backed AI capabilities into meal and coaching workflows.",
        "Supported both trainer and user experiences across web and mobile touchpoints.",
        "Connected reporting, structured data flows, and storage pipelines into the wider product system."
      ],
      outcomes: [
        "Helped make AI-assisted product features practical inside everyday coaching workflows.",
        "Supported a consistent product experience across trainer tools and end-user journeys.",
        "Kept reporting and storage flows dependable enough for recurring production use."
      ],
      stats: [
        { label: "Role", value: "Full-stack delivery" },
        { label: "Platform", value: "Web + mobile" },
        { label: "Focus", value: "AI, reporting, cloud workflows" }
      ],
      detailSections: [
        {
          title: "Product Context",
          content: [
            "The platform needed to connect user meal tracking, workout progress, trainer visibility, and AI-assisted guidance without turning the experience into a collection of disconnected tools.",
            "That meant treating the system as one product surface across UI, APIs, data flows, storage, and reporting rather than shipping features in isolation."
          ]
        },
        {
          title: "What I Built",
          content: [
            "I worked across backend services and product-facing features to support meal logging, reporting, structured workflows, and the cloud systems needed to keep those flows reliable.",
            "The implementation included LLM-assisted capabilities, storage-backed processing, and coordination between trainer-facing and user-facing product areas."
          ]
        },
        {
          title: "Why It Matters",
          content: [
            "The strongest part of this project was not a single feature. It was making advanced product behavior feel usable and maintainable for a real production environment.",
            "That required balancing product polish with practical backend decisions, especially around orchestration, data handling, and recurring reporting needs."
          ]
        }
      ],
      technology: [
        "Azure Functions",
        "React",
        "Redux",
        "MongoDB",
        "SQL",
        "Azure Storage Queues",
        "Azure Storage Account"
      ],
      links: [
        {
          kind: "playstore",
          label: "Play Store",
          value: "NutriHook on Play Store",
          href: "https://play.google.com/store/apps/details?id=com.nomadtech.nutrihook&hl=en_IN"
        },
        {
          kind: "web",
          label: "Web",
          value: "trainer.reshopapp.ai",
          href: "https://trainer.reshopapp.ai"
        }
      ],
      gallery: []
    },
    {
      id: "ai-reporting",
      name: "AI Weekly Reports Engine",
      category: "Internal Product System",
      period: "Operational Reporting Build",
      tagline: "A reporting workflow that turned recurring product data into visual, AI-assisted summaries and downloadable outputs.",
      role: "Backend workflow and reporting delivery",
      collaboration: "Automation, reporting, and product operations",
      status: "Production automation workflow",
      summary:
        "Designed AI-powered weekly reporting flows that packaged structured insights into readable summaries, charts, and downloadable PDFs for recurring business use.",
      highlights: [
        "Generated recurring report outputs for operational product use cases.",
        "Connected backend orchestration with PDF creation and cloud-backed storage.",
        "Focused on dependable delivery rather than one-off manual report generation."
      ],
      outcomes: [
        "Reduced the friction of producing repeatable report packages for internal teams.",
        "Made report outputs easier to read, share, and download.",
        "Created a stronger foundation for scaling recurring reporting without manual effort."
      ],
      stats: [
        { label: "System Type", value: "Automated reporting" },
        { label: "Outputs", value: "Charts + PDFs" },
        { label: "Core Need", value: "Reliable recurring delivery" }
      ],
      detailSections: [
        {
          title: "The Need",
          content: [
            "Teams needed recurring weekly reports that could summarize information clearly and consistently without relying on ad hoc manual preparation each time.",
            "The challenge was less about producing a document once and more about building a repeatable system that could keep running smoothly."
          ]
        },
        {
          title: "Delivery Approach",
          content: [
            "I designed flows that combined backend processing, generated summaries, visual report elements, and downloadable PDF output into one delivery path.",
            "The workflow also needed to play well with storage and orchestration so reports could be generated and distributed predictably."
          ]
        },
        {
          title: "End Result",
          content: [
            "The final system turned recurring reporting into a productized operation rather than a manual task, which made it easier for teams to trust and reuse the output.",
            "It also demonstrated how AI-assisted summaries can add value when they are wrapped inside a clear, repeatable reporting structure."
          ]
        }
      ],
      technology: [
        "Node.js",
        "Azure Functions",
        "PDF Generation",
        "Queues",
        "REST APIs"
      ],
      links: []
    },
    {
      id: "b2b-automation",
      name: "B2B Automation APIs",
      category: "Platform Engineering",
      period: "Scalable API Delivery",
      tagline: "A set of platform APIs supporting campaigns, leads, uploads, payments, and integrations across business workflows.",
      role: "API design and backend engineering",
      collaboration: "Business systems, integrations, and cloud readiness",
      status: "Production platform services",
      summary:
        "Developed scalable APIs for business flows including campaign workflows, lead automation, payment handling, uploads, and external integrations.",
      highlights: [
        "Built service layers supporting multiple product modules and operational workflows.",
        "Balanced maintainability, integration speed, and readiness for production growth.",
        "Worked across API design, storage choices, and deployment-oriented backend implementation."
      ],
      outcomes: [
        "Created reusable backend foundations for several business-critical flows.",
        "Improved how product modules shared backend capabilities instead of duplicating logic.",
        "Made the system easier to extend for future integrations and operational features."
      ],
      stats: [
        { label: "Scope", value: "Multi-module APIs" },
        { label: "Domain", value: "B2B workflow automation" },
        { label: "Stack", value: "Node, queues, storage" }
      ],
      detailSections: [
        {
          title: "Platform Challenge",
          content: [
            "Business workflows such as campaigns, leads, uploads, and payments often grow in different directions unless the backend is shaped deliberately.",
            "The goal here was to support those flows with APIs that stayed adaptable and maintainable instead of turning into a collection of narrow one-off endpoints."
          ]
        },
        {
          title: "System Design",
          content: [
            "I worked on service design, data handling, and backend implementation so the platform could support multiple modules while still being practical for ongoing delivery.",
            "That included integrating external systems, shaping data models, and supporting queue or storage-backed processing where needed."
          ]
        },
        {
          title: "Engineering Value",
          content: [
            "This project reflects the kind of backend work I enjoy most: making complex business operations feel structured, reusable, and ready for product growth.",
            "It also shows how I think beyond endpoint delivery into maintainability, platform coherence, and long-term extension points."
          ]
        }
      ],
      technology: [
        "Express.js",
        "MongoDB",
        "SQL",
        "WhatsApp Integration",
        "RabbitMQ",
        "Azure Blob Storage"
      ],
      links: []
    }
  ],
  planningShowcase: [
    {
      id: "planning-ai-reports",
      projectName: "Weekly Reports Engine",
      title: "Reshape AI weekly report generation and sending flow",
      description:
        "**What it's about:**\nAutomating the generation and timezone-aware dispatch of personalized fitness and nutrition reports for premium users on Sunday evenings.\n\n**What we changed:**\n• Replaced slow, manual weekly spreadsheet consolidation with a serverless Azure Functions flow.\n• Implemented timezone-aware cron triggers to ensure users receive reports on Sunday night relative to their local region.\n• Configured functions to pull raw weekly logs from MongoDB and push them to OpenAI API to formulate tailored wellness insights.\n• Added a chart generation service to compile visual trend graphics dynamically.\n• Saved generated files as secure JSON/PDF objects in Azure Blob Storage and dispatched them via SMTP mail servers.\n\n**How it improved:**\n• Fully automated the reporting workflow from start to finish, scaling easily to over 5,000 active premium users.\n• Handled transient API failures gracefully by placing tasks in Azure Storage Queues for automatic retries.",
      imageSrc: "https://daodlmhjfxasqlhhuyix.supabase.co/storage/v1/object/public/surjayan/projects/planning-ai-reports/1783960154088-weeklyreport-systemdesing-2.svg"
    },
    {
      id: "planning-1783965887920",
      projectName: "Background AI Meal Logging System Architecture",
      title: "Background AI Meal Logging System Architecture",
      description:
        "**What it's about:**\nTransitioning the AI meal analysis from a synchronous, poll-heavy API model to a reliable, event-driven background processing pipeline using queues and workers.\n\n**What we changed:**\n• Replaced frontend HTTP polling with an asynchronous, background worker processing queue powered by RabbitMQ.\n• Implemented the Outbox Pattern in the backend to guarantee reliable event dispatching even in the event of partial database failures.\n• Configured a pipeline where the frontend uploads images to Azure Blob Storage and dispatches a lightweight metadata payload containing image keys and user prompts.\n• Developed a dedicated meal analysis worker service that consumes messages, calls OpenAI multi-modal vision APIs to parse macro/micronutrients, and extracts ingredients lists.\n• Integrated Firebase Cloud Messaging (FCM) to trigger background push notifications, alerting the user immediately once their meal statistics are calculated and ready for logging.\n\n**How it improved:**\n• Eradicated API timeouts and reduced server CPU spikes by offloading computationally heavy image and AI operations to isolated background workers.\n• Improved mobile user experience: users can upload a meal photo, immediately close the app or navigate away, and receive a push notification when their metrics are ready.",
      imageSrc: "https://daodlmhjfxasqlhhuyix.supabase.co/storage/v1/object/public/surjayan/projects/planning-1783965887920/1783965908613-prcoessin-background-ai-meal-log.svg"
    },
    {
      id: "planning-notifications",
      projectName: "Notification Engine",
      title: "Scalable Notification Processing and Delivery Flow",
      description:
        "**What it's about:**\nDesigning a high-throughput, multi-tenant notification system to process and deliver push notifications to iOS and Android users via Firebase (FCM).\n\n**What we changed:**\n• Set up a Node.js microservice architecture Dockerized for horizontal scaling under heavy traffic spikes.\n• Implemented a multi-database approach: PostgreSQL stores relational configurations, while MongoDB stores the extensive collection of outbox notification history logs.\n• Configured Azure Storage Queues (with built-in message locking) to batch and buffer outbound traffic safely, with direct migration support to Azure Service Bus if message sizes exceed limits.\n• Integrated Firebase Cloud Messaging (FCM) to handle message delivery to client devices, mapping token registries to user profile tables.\n• Created a timezone-aware scheduling engine delivering up to 3 daily automated notification alerts based on custom user preferences.\n\n**How it improved:**\n• Allowed the platform to dispatch millions of push notifications daily without degrading server performance.\n• Provided administrators with real-time analytics dashboards charting delivery metrics and success/failure graphs.\n• Handled push token expirations and device updates automatically to keep the token registry clean.",
      imageSrc: "https://daodlmhjfxasqlhhuyix.supabase.co/storage/v1/object/public/surjayan/projects/planning-notifications/1783960169546-notificationsendersystem-1.svg"
    },
    {
      id: "planning-reshop-flow",
      projectName: "Reshape Fitness Platform",
      title: "Solving Reshape Multi-modal Architecture",
      description:
        "**What it's about:**\nResolving schema drift and synchronization issues between Support-Backend and Nutribook-Backend, which both rely on the same MongoDB collections and Sequelize model files.\n\n**What we changed:**\n• Extracted duplicate database schema configurations and model definitions from both independent repositories.\n• Consolidated them into a central, dedicated \"shared-modal\" repository.\n• Configured a GitHub Actions pipeline to publish the shared library as a private npm package (shared-modal @ 1.0.0).\n• Updated package.json in both backend codebase projects to pull the shared schemas as a dependency using a GitHub Auth Token.\n\n**How it improved:**\n• Guaranteed a single source of truth for all database queries and writes across service boundaries.\n• Eliminated code duplication and prevented database tracking errors during new feature releases.\n• Simplified schema updates: changes are made once in the shared package and bumped across backends via npm install.",
      imageSrc: "https://daodlmhjfxasqlhhuyix.supabase.co/storage/v1/object/public/surjayan/projects/planning-reshop-flow/1783960180824-shared-modal-1.png"
    },
    {
      id: "planning-release",
      projectName: "WhatsApp Integration",
      title: "WhatsApp Integration ",
      description:
        "**What it's about:**\nDesigning a secure, real-time messaging and broadcast pipeline to connect the Reshape platform with WhatsApp's Cloud API.\n\n**What we changed:**\n• Engineered an Express-based webhook listener to parse inbound WhatsApp text, media, and location payloads.\n• Developed a message queuing mechanism to guarantee chronological message delivery during high-concurrency campaigns.\n• Created database schemas in MongoDB tracking user profiles, chat conversations, template logs, and read status counts.\n• Set up a real-time pub-sub layer to sync messages instantly between users and the admin chat interface.\n• Built a campaign template engine allowing admins to upload custom user lists via CSV and send structured broadcasts.\n\n**How it improved:**\n• Enabled support agents to manage all user chats in real-time from a single dashboard.\n• Automated offline email alerts to notify administrators when users sent messages during off-hours.\n• Standardized marketing campaigns with template parameters, attachments, and tracking metrics.",
      imageSrc: "https://daodlmhjfxasqlhhuyix.supabase.co/storage/v1/object/public/surjayan/projects/planning-release/1783960207954-whatsapp-intregation-system-image-2.svg"
    },
    {
      id: "planning-1783966049193",
      projectName: "Social Feed & Distribution System",
      title: "Social Feed &  Distribution System",
      description:
        "**What it's about:**\nDesigning a high-throughput social feed and distribution pipeline capable of fanning out user activity posts (text, images, and videos) to friends' feeds in real-time with sub-second latency.\n\n**What we changed:**\n• Set up a hybrid database model utilizing PostgreSQL for structured relations (posts, comments, likes, and friendships) and MongoDB for flexible social profiles and app configuration documents.\n• Integrated RabbitMQ to distribute post creation events asynchronously to background workers for timeline generation.\n• Implemented a Fan-out-on-write strategy: when a user publishes a post, background workers lookup their active friends list and write the post reference directly into friends' pre-cached feeds.\n• Utilized Redis as a caching layer to store pre-generated feeds for quick timeline retrieval without hitting primary databases on every load.\n• Configured media uploads (images and videos) directly to Azure Storage accounts, passing reference links through the database.\n• Supported fine-grained visibility rules (open to all, friends-only, or private) evaluated dynamically during worker distribution.\n\n**How it improved:**\n• Allowed feeds to load instantly on client devices by decoupling post publishing from feed reading.\n• Maintained consistent, low-latency performance for timeline views even as user networks grow.",
      imageSrc: "https://daodlmhjfxasqlhhuyix.supabase.co/storage/v1/object/public/surjayan/projects/planning-1783966049193/1783966131556-feed-system-image-2.svg"
    }
  ],
  education: [
    {
      degree: "B.Sc. (Hons)",
      institution: "Calcutta University"
    }
  ],
  ui: {
    headerHomeLabel: "Home",
    headerBrandCaption: "Full-stack developer",
    headerCta: "Let's Talk",
    homeHero: {
      primaryCta: "View Projects",
      secondaryCta: "Contact Me",
      panelLead:
        "Building modern interfaces, scalable APIs, and delivery workflows that feel intentional from first screen to production release.",
      panelCards: [
        {
          label: "Current focus",
          value: "Modern UI, AI-enabled product flows, and backend reliability"
        },
        {
          label: "Preferred work",
          value: "End-to-end builds, feature ownership, and product modernization"
        }
      ],
      portraitAlt: "Portrait of Surjayan Jati"
    },
    projectsPage: {
      index: "PX",
      eyebrow: "Project Library",
      title: "Projects",
      description:
        "This section turns the strongest work into readable project pages so visitors can understand the product problem, engineering choices, and delivery scope more clearly.",
      badge: "What these pages show",
      asideText:
        "The emphasis here is on system thinking: how frontend, backend, integrations, automation, and product constraints come together in real shipping work.",
      notes: [
        {
          label: "Best for",
          value: "Hiring managers, founders, and teams evaluating execution depth"
        },
        {
          label: "Format",
          value: "Summary cards on this page, detailed narrative on each project route"
        }
      ]
    },
    experiencePage: {
      index: "EX",
      eyebrow: "Experience Overview",
      title: "Product delivery, frontend craft, backend systems, and production ownership.",
      description:
        "This page brings together the roles and delivery context that support the project work shown across the rest of the site.",
      badge: "At a glance",
      notes: [
        {
          label: "Experience",
          value: "3+ years across product engineering and platform delivery"
        },
        {
          label: "Primary stack",
          value: "React, React Native, Node.js, Express.js, Microservices, deployment services"
        }
      ]
    },
    contactPage: {
      index: "CT",
      eyebrow: "Start a Conversation",
      title: "A cleaner contact page for project enquiries, collaboration, and hiring conversations.",
      description:
        "If you want help with a product launch, UI modernization, backend system design, or a full-stack feature build, this page keeps the next step simple.",
      badge: "Best fit",
      notes: [
        {
          label: "Projects",
          value: "Web apps, mobile products, APIs, AI-assisted workflows"
        },
        {
          label: "Working style",
          value: "Collaborative, product-aware, and focused on shipping cleanly"
        }
      ]
    },
    projectsSection: {
      galleryEyebrow: "Mobile Product Views",
      caseStudyCta: "Read Case Study",
      browseAllCta: "Browse All Project Pages"
    },
    planningSection: {
      quote: "The first thing that engineers try to do is make it work. And then when you make it work, you optimize.",
      eyebrow: "System Design",
      title: "Designing systems and mapping workflows before writing code.",
      description: "A preview of how I model database schemas, draft asynchronous queues, design API contracts, and coordinate releases."
    },
    contactSection: {
      detailsTitle: "Contact Details",
      educationTitle: "Education"
    },
    footer: {
      heading: "Let's build something useful.",
      pagesLabel: "Pages",
      connectLabel: "Connect",
      formTitle: "Quick Query",
      formDescription: "Send a short note and I'll get back to you by email.",
      nameLabel: "Name",
      emailLabel: "Email",
      queryLabel: "Query",
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
      queryPlaceholder: "Tell me what you want to build",
      submitLabel: "Submit Query",
      submittingLabel: "Sending...",
      bottomNote: "Crafting thoughtful digital products with clarity and care"
    },
    projectDetail: {
      primaryCta: "Discuss a Similar Build",
      secondaryCta: "Back to Projects",
      snapshotBadge: "Project Snapshot",
      roleLabel: "Role",
      collaborationLabel: "Collaboration",
      highlightsTitle: "Key Highlights",
      outcomeTitle: "Outcome",
      technologyTitle: "Technology",
      relatedIndex: "NX",
      relatedEyebrow: "More Work",
      relatedTitle: "Other project pages worth exploring next."
    }
  }
};
