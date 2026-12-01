import { SiteContent } from "../models/portfolio.model";

export const portfolioData: SiteContent = {
  profile: {
    name: "Surjayan Jati",
    title: "Senior Full-Stack Software Engineer",
    location: "Kolkata, India",
    availability: "Available for product builds, platform work, and AI-powered full-stack systems.",
    greeting: "Hi, Surjayan Jati here.",
    summary:
      "Full-Stack Software Engineer with 4+ years of experience building and supporting web and mobile product ecosystems across frontend, backend, cloud infrastructure, and AI-powered workflows. Hands-on experience developing React applications and admin dashboards, Node.js/Express.js and Python/FastAPI services, REST APIs, gRPC services, microservices, and serverless systems.",
    links: [
      {
        label: "Phone",
        value: "+91 8240765325",
        href: "tel:+918240765325"
      },
      {
        label: "Email",
        value: "surjayanwork@gmail.com",
        href: "mailto:surjayanwork@gmail.com"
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
        category: "Frontend Development",
        items: ["React.js", "Next.js", "Redux", "Microfrontends", "Responsive Web Applications", "Admin Dashboards"]
      },
      {
        category: "Backend Development",
        items: [
          "TypeScript",
          "Node.js",
          "Express.js",
          "Python",
          "FastAPI",
          "REST API Development",
          "gRPC",
          "Microservices",
          "Azure Functions"
        ]
      },
      {
        category: "Databases & Vector Search",
        items: ["MongoDB", "PostgreSQL", "Pinecone", "Vector Databases"]
      },
      {
        category: "Cloud & DevOps",
        items: ["Microsoft Azure", "AWS", "Amazon S3", "Docker", "CI/CD", "Kubernetes (Basic)", "Cloud Deployments"]
      },
      {
        category: "Messaging & Integrations",
        items: ["Redis", "Firebase", "RabbitMQ", "Razorpay", "RevenueCat", "Meta Ads API", "Agora"]
      },
      {
        category: "AI & LLM Engineering",
        items: ["Retrieval-Augmented Generation (RAG)", "LangChain", "LangGraph", "OpenAI LLMs", "Vector Search", "Tool Calling", "MCP"]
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
        "That usually means combining React surfaces with Node.js services, cloud queues, storage pipelines, and practical AI-assisted features.",
        "I care about clean delivery, maintainable systems, and products that still feel calm and easy to use as they grow."
      ],
      themes: [
        {
          title: "Frontend Craft",
          items: ["React.js", "Next.js", "Redux", "Microfrontends"]
        },
        {
          title: "Backend Systems",
          items: [
            "TypeScript",
            "Node.js",
            "Express.js",
            "Python",
            "FastAPI",
            "REST APIs",
            "gRPC",
            "Microservices"
          ]
        },
        {
          title: "Cloud & AI",
          items: ["Microsoft Azure", "AWS", "Docker", "CI/CD", "RAG", "LangChain", "LangGraph", "OpenAI LLMs"]
        },
        {
          title: "Data & Integrations",
          items: ["MongoDB", "PostgreSQL", "Pinecone", "Redis", "RabbitMQ", "Razorpay", "RevenueCat", "Agora"]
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
      id: "reshape-technologies",
      role: "Senior Software Engineer",
      company: "Reshape Technologies",
      location: "Jaipur, India",
      period: "May 2024 – Sep 2026",
      stack: [
        "Node.js",
        "Express.js",
        "Python",
        "FastAPI",
        "REST APIs",
        "gRPC",
        "React",
        "Redux",
        "RAG",
        "Vector Search",
        "Razorpay",
        "Meta Ads API",
        "Azure Functions",
        "Azure"
      ],
      achievements: [
        "Collaborated with the CEO and CTO on product roadmap planning, system design diagrams, and API architecture across core mobile and admin platforms.",
        "Engineered a conversion-tracking pipeline integrating Razorpay webhooks with Meta Ads APIs, contributing to a 3.5x increase in trial user sign-ups.",
        "Optimized nutrition logging with Retrieval-Augmented Generation (RAG) pipelines and vector search, improving meal-logging speed by 30%.",
        "Developed REST APIs, gRPC services, and Express.js/FastAPI microservices, alongside responsive React/Redux admin dashboards for authentication, payments, file uploads, and core operations.",
        "Managed Azure production deployments, CI/CD workflows, storage accounts, and queue management."
      ]
    },
    {
      id: "nomatic-techworks",
      role: "Software Engineer",
      company: "Nomatic Techworks Private Limited",
      location: "Remote, India",
      period: "Mar 2023 – Apr 2024",
      stack: [
        "React",
        "Node.js",
        "Express.js",
        "Serverless",
        "REST APIs",
        "MongoDB",
        "PostgreSQL",
        "Cloud Architecture"
      ],
      achievements: [
        "Owned the backend roadmap and serverless system architecture for Homeowner, a Canadian real-estate management platform supporting multi-property workflows.",
        "Led a three-person engineering team to architect and deliver a payment-expenditure analytics system for IRCTC North India (Rajasthan region), streamlining regional financial reporting.",
        "Built and maintained core backend and frontend applications using serverless cloud architecture and React."
      ]
    },
    {
      id: "adosy-digital",
      role: "Web Developer & SEO Executive",
      company: "Adosy Digital Solutions",
      location: "Remote / Kolkata",
      period: "Sep 2021 – Oct 2022",
      stack: [
        "PHP",
        "Node.js",
        "Express.js",
        "React.js",
        "REST APIs",
        "CRM",
        "Technical SEO"
      ],
      achievements: [
        "Completed a six-month internship followed by seven months full-time, developing internal and client backend services using PHP and Node.js/Express.js.",
        "Built REST APIs and responsive React.js websites for real-estate clients, and contributed core modules to the company's internal CRM product.",
        "Managed on-page and technical SEO campaigns across multiple client accounts to improve search visibility and organic traffic."
      ]
    }
  ],
  projects: [
    {
      id: "reshope-fitness",
      name: "Reshape App Backend, Website & Admin Panel",
      category: "Reshape Technologies",
      period: "May 2024 – Sep 2026",
      tagline: "Product website, backend services, and admin panel for background AI meal processing, RevenueCat payments, real-time chat, and user monitoring across 70k+ users.",
      role: "Full-stack product development",
      collaboration: "Product, backend, web, and mobile delivery",
      status: "Live product ecosystem",
      summary:
        "Developed the product website, backend services, and admin panel for background AI meal processing, cron jobs, RevenueCat payments, real-time chat, Firebase notifications, and automated WhatsApp/email workflows; built a user-monitoring system tracking activity, workout progress, and engagement across 70k+ users.",
      highlights: [
        "Built background AI meal processing, cron jobs, RevenueCat payment workflows, and Firebase notifications.",
        "Developed real-time chat and automated WhatsApp/email workflows for user engagement and support.",
        "Engineered a user-monitoring system tracking activity, workout progress, and engagement across 70k+ users."
      ],
      outcomes: [
        "Scaled core backend and admin operations reliably across 70k+ active users.",
        "Unified web, mobile, and trainer-facing workflows on a single dependable platform.",
        "Automated recurring engagement and notification pipelines in production."
      ],
      stats: [
        { label: "Scale", value: "70k+ users" },
        { label: "Platform", value: "Web, Mobile & Admin" },
        { label: "Focus", value: "AI meal processing, payments, chat" }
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
            "I developed the product website, backend services, and admin panel supporting background AI meal processing, cron jobs, RevenueCat payments, real-time chat, Firebase notifications, and automated WhatsApp/email workflows.",
            "I also built a user-monitoring system tracking activity, workout progress, and engagement across 70k+ users."
          ]
        },
        {
          title: "Why It Matters",
          content: [
            "The strongest part of this project was making advanced AI and real-time product behavior feel usable and maintainable at scale.",
            "That required balancing product polish with practical backend decisions around orchestration, queues, payments, and monitoring."
          ]
        }
      ],
      technology: [
        "Node.js",
        "Express.js",
        "React",
        "Redux",
        "MongoDB",
        "PostgreSQL",
        "RevenueCat",
        "Firebase",
        "Azure Functions",
        "Azure Storage Queues"
      ],
      links: [
        {
          kind: "playstore",
          label: "Play Store",
          value: "Reshape on Google Play",
          href: "https://play.google.com/store/apps/details?id=com.nomatictech.nutribook&hl=en_IN"
        },
        {
          kind: "web",
          label: "Web",
          value: "trainer.reshapeapp.ai",
          href: "https://trainer.reshapeapp.ai/"
        }
      ],
      gallery: [
        {
          title: "Reshape App on Google Play",
          alt: "Reshape: Fat Loss & AI Coach listing on Google Play Store",
          src: "/projects/reshape-playstore.png"
        },
        {
          title: "Reshape App Screens",
          alt: "Reshape mobile app preview screenshots on Google Play",
          src: "/projects/reshape-playstore-previews.png"
        },
        {
          title: "Reshape Trainer Web Panel",
          alt: "Reshape Trainer web platform at trainer.reshapeapp.ai",
          src: "/projects/reshape-trainer-web.png"
        }
      ],
      architectureGallery: [
        {
          title: "Background AI Meal Logging Architecture",
          alt: "Event-driven AI meal logging architecture using RabbitMQ, Outbox Pattern, OpenAI Vision, and FCM",
          src: "/planning/ai-meal-logging-architecture.svg"
        },
        {
          title: "Scalable Notification Engine",
          alt: "Multi-tenant notification delivery flow using Azure Queues and Firebase FCM",
          src: "/planning/notification-engine-architecture.svg"
        },
        {
          title: "Shared-Model Multi-Service Architecture",
          alt: "Shared database model package architecture across Support-Backend and Nutribook-Backend",
          src: "/planning/shared-model-architecture.svg"
        },
        {
          title: "WhatsApp Cloud API & Broadcast Pipeline",
          alt: "Real-time WhatsApp Cloud API webhook, queue, and Pub/Sub admin chat architecture",
          src: "/planning/whatsapp-integration-architecture.svg"
        }
      ]
    },
    {
      id: "ai-reporting",
      name: "AI-Based Progress Report System",
      category: "Reshape Technologies",
      period: "Jul 2024 – Sep 2024",
      tagline: "LangChain/OpenAI LLM reporting service generating personalized AI insights and weekly visual PDF reports via an asynchronous Azure Queue pipeline.",
      role: "Backend workflow and AI reporting",
      collaboration: "Automation, AI reporting, and product operations",
      status: "Production automation workflow",
      summary:
        "Built a LangChain/OpenAI LLM reporting service that generated personalized AI insights and weekly visual reports for steps, food, water, workouts, and micronutrients; designed an asynchronous Azure Queue pipeline to compile and deliver downloadable PDF reports through batch email.",
      highlights: [
        "Built a LangChain/OpenAI LLM reporting service generating personalized AI insights across steps, food, water, workouts, and micronutrients.",
        "Designed an asynchronous Azure Queue pipeline to compile weekly visual reports into downloadable PDFs.",
        "Automated reliable batch email delivery for recurring weekly progress reports."
      ],
      outcomes: [
        "Delivered personalized, visual weekly health reports automatically at scale.",
        "Decoupled heavy LLM and PDF generation from request threads using Azure Queues.",
        "Created a repeatable reporting architecture for ongoing user engagement."
      ],
      stats: [
        { label: "AI Stack", value: "LangChain + OpenAI" },
        { label: "Outputs", value: "Visual Charts + PDFs" },
        { label: "Pipeline", value: "Async Azure Queue" }
      ],
      detailSections: [
        {
          title: "The Need",
          content: [
            "Users and coaches needed recurring weekly progress reports that summarized steps, food, water, workouts, and micronutrients clearly without manual preparation.",
            "The challenge was building an automated, fault-tolerant system that could generate personalized insights and visual PDFs reliably."
          ]
        },
        {
          title: "Delivery Approach",
          content: [
            "I built a LangChain/OpenAI LLM reporting service paired with an asynchronous Azure Queue pipeline to compile charts and downloadable PDF reports.",
            "Batch email workflows handled scheduled distribution so reports arrived consistently."
          ]
        },
        {
          title: "End Result",
          content: [
            "The final system turned weekly progress reporting into a fully automated, personalized product experience.",
            "It demonstrated how LLM-generated insights become far more valuable when wrapped in reliable asynchronous cloud orchestration."
          ]
        }
      ],
      technology: [
        "LangChain",
        "OpenAI LLMs",
        "Node.js",
        "Azure Functions",
        "Azure Queue",
        "PDF Generation",
        "Batch Email"
      ],
      links: [],
      architectureGallery: [
        {
          title: "AI-Based Weekly Progress Report Pipeline",
          alt: "LangChain and OpenAI weekly report generation with Azure Storage Queue and batch email",
          src: "/planning/weekly-reports-architecture.svg"
        }
      ]
    },
    {
      id: "homeowner-app",
      name: "Homeowner App & Serverless Backend",
      category: "Nomatic Techworks",
      period: "Oct 2023 – Apr 2024",
      tagline: "Canadian real-estate management platform with property, lease, expense, and tenant workflows plus a RAG-powered AI chatbot for rental agreements.",
      role: "Backend owner & serverless architect",
      collaboration: "Product, mobile, and serverless backend delivery",
      status: "Live on Google Play",
      summary:
        "Built property, lease, expense, and tenant-management workflows with automated rent and task reminders; developed document delivery and a RAG-powered AI chatbot to query uploaded rental agreements and extract key clauses.",
      highlights: [
        "Owned the serverless backend architecture for multi-property, lease, expense, and tenant-management workflows.",
        "Implemented automated rent and task reminders alongside secure document delivery.",
        "Built a RAG-powered AI chatbot allowing users to query uploaded rental agreements and extract key clauses."
      ],
      outcomes: [
        "Streamlined multi-property management for landlords and tenants in a single platform.",
        "Reduced manual lease review effort through instant RAG-based clause extraction.",
        "Delivered a scalable serverless backend with minimal operational overhead."
      ],
      stats: [
        { label: "Role", value: "Backend Architecture Owner" },
        { label: "Domain", value: "Real-Estate Management" },
        { label: "AI Feature", value: "RAG Lease Chatbot" }
      ],
      detailSections: [
        {
          title: "Product Context",
          content: [
            "Homeowner needed to simplify multi-property management in Canada across leases, expenses, tenant communication, and rental documents.",
            "Users also needed a faster way to understand complex rental agreements without manually reading every page."
          ]
        },
        {
          title: "What I Built",
          content: [
            "I owned the backend roadmap and serverless architecture, building property, lease, expense, and tenant workflows with automated rent and task reminders.",
            "I also developed document delivery pipelines and a RAG-powered AI chatbot to query uploaded rental agreements and extract key clauses."
          ]
        },
        {
          title: "Why It Matters",
          content: [
            "Combining serverless workflows with practical RAG document querying turned a standard property tracker into an intelligent assistant for landlords and tenants."
          ]
        }
      ],
      technology: [
        "Serverless",
        "Node.js",
        "React",
        "RAG",
        "Vector Search",
        "OpenAI LLMs",
        "PostgreSQL"
      ],
      links: [
        {
          kind: "playstore",
          label: "Google Play",
          value: "HomeOwner on Google Play",
          href: "https://play.google.com/store/apps/details?id=com.arptix.homeowner"
        },
        {
          kind: "web",
          label: "Website",
          value: "thehomeowner.ca",
          href: "https://www.thehomeowner.ca/"
        }
      ],
      gallery: [
        {
          title: "HomeOwner on Google Play",
          alt: "HomeOwner: Landlord Assistant listing on Google Play Store",
          src: "/projects/homeowner-playstore.png"
        },
        {
          title: "HomeOwner Web Platform",
          alt: "HomeOwner Canadian real-estate management website",
          src: "/projects/homeowner-web.png"
        }
      ]
    },
    {
      id: "iness-platform",
      name: "Iness Backend & Admin Panel",
      category: "Nomatic Techworks",
      period: "Mar 2023 – Sep 2023",
      tagline: "Digital health and e-commerce platform with product catalogs, cart checkout, social feed, Agora live video workouts, and Razorpay payments.",
      role: "Full-stack backend & admin engineering",
      collaboration: "Mobile, web, and real-time video integrations",
      status: "Live on Web & App Store",
      summary:
        "Built a digital health and e-commerce platform with product catalogs, cart checkout, and a social feed; integrated Agora live video for virtual workouts, Razorpay payments, session management, and automated user alerts.",
      highlights: [
        "Built e-commerce product catalogs, cart checkout, Razorpay payments, and session management.",
        "Developed a social feed and automated user alert workflows.",
        "Integrated Agora live video streaming for interactive virtual workout sessions."
      ],
      outcomes: [
        "Combined digital health coaching, live virtual workouts, and e-commerce in one cohesive backend.",
        "Enabled seamless in-app purchases and live trainer-led sessions."
      ],
      stats: [
        { label: "Domain", value: "Digital Health & E-Commerce" },
        { label: "Live Video", value: "Agora Integration" },
        { label: "Payments", value: "Razorpay" }
      ],
      detailSections: [
        {
          title: "Platform Scope",
          content: [
            "Iness required a unified backend and admin panel capable of powering both e-commerce transactions and live virtual fitness experiences.",
            "The system needed to handle catalogs, checkout, social interactions, and real-time video sessions smoothly."
          ]
        },
        {
          title: "What I Built",
          content: [
            "I built the backend services and admin panel covering product catalogs, cart checkout, social feed, Razorpay payments, session management, and automated user alerts.",
            "I also integrated Agora live video to power virtual workout sessions."
          ]
        }
      ],
      technology: [
        "Node.js",
        "Express.js",
        "React",
        "Agora",
        "Razorpay",
        "MongoDB",
        "Redis"
      ],
      links: [
        {
          kind: "web",
          label: "Website",
          value: "iness.fitness",
          href: "https://iness.fitness/"
        },
        {
          kind: "appstore",
          label: "App Store",
          value: "Iness on App Store",
          href: "https://apps.apple.com/in/app/iness-wellness-partner/id6749477397"
        }
      ],
      gallery: [
        {
          title: "Iness Official Website",
          alt: "Iness digital health and wellness platform website",
          src: "/projects/iness-web.png"
        },
        {
          title: "Iness on Apple App Store",
          alt: "Iness – Wellness Partner listing on Apple App Store",
          src: "/projects/iness-appstore.png"
        }
      ],
      architectureGallery: [
        {
          title: "Social Feed & Fan-Out Distribution",
          alt: "High-throughput social feed distribution using RabbitMQ workers and Redis cache",
          src: "/planning/social-feed-architecture.svg"
        }
      ]
    }
  ],
  planningShowcase: [
    {
      id: "planning-ai-reports",
      projectName: "Weekly Reports Engine",
      title: "Reshape AI weekly report generation and sending flow",
      description:
        "**What it's about:**\nAutomating the generation and timezone-aware dispatch of personalized fitness and nutrition reports for premium users on Sunday evenings.\n\n**What we changed:**\n• Replaced slow, manual weekly spreadsheet consolidation with a serverless Azure Functions flow.\n• Implemented timezone-aware cron triggers to ensure users receive reports on Sunday night relative to their local region.\n• Configured functions to pull raw weekly logs from MongoDB and push them to OpenAI API to formulate tailored wellness insights.\n• Added a chart generation service to compile visual trend graphics dynamically.\n• Saved generated files as secure JSON/PDF objects in Azure Blob Storage and dispatched them via SMTP mail servers.\n\n**How it improved:**\n• Fully automated the reporting workflow from start to finish, scaling easily to over 5,000 active premium users.\n• Handled transient API failures gracefully by placing tasks in Azure Storage Queues for automatic retries.",
      imageSrc: "/planning/weekly-reports-architecture.svg"
    },
    {
      id: "planning-1783965887920",
      projectName: "Background AI Meal Logging System Architecture",
      title: "Background AI Meal Logging System Architecture",
      description:
        "**What it's about:**\nTransitioning the AI meal analysis from a synchronous, poll-heavy API model to a reliable, event-driven background processing pipeline using queues and workers.\n\n**What we changed:**\n• Replaced frontend HTTP polling with an asynchronous, background worker processing queue powered by RabbitMQ.\n• Implemented the Outbox Pattern in the backend to guarantee reliable event dispatching even in the event of partial database failures.\n• Configured a pipeline where the frontend uploads images to Azure Blob Storage and dispatches a lightweight metadata payload containing image keys and user prompts.\n• Developed a dedicated meal analysis worker service that consumes messages, calls OpenAI multi-modal vision APIs to parse macro/micronutrients, and extracts ingredients lists.\n• Integrated Firebase Cloud Messaging (FCM) to trigger background push notifications, alerting the user immediately once their meal statistics are calculated and ready for logging.\n\n**How it improved:**\n• Eradicated API timeouts and reduced server CPU spikes by offloading computationally heavy image and AI operations to isolated background workers.\n• Improved mobile user experience: users can upload a meal photo, immediately close the app or navigate away, and receive a push notification when their metrics are ready.",
      imageSrc: "/planning/ai-meal-logging-architecture.svg"
    },
    {
      id: "planning-notifications",
      projectName: "Notification Engine",
      title: "Scalable Notification Processing and Delivery Flow",
      description:
        "**What it's about:**\nDesigning a high-throughput, multi-tenant notification system to process and deliver push notifications to iOS and Android users via Firebase (FCM).\n\n**What we changed:**\n• Set up a Node.js microservice architecture Dockerized for horizontal scaling under heavy traffic spikes.\n• Implemented a multi-database approach: PostgreSQL stores relational configurations, while MongoDB stores the extensive collection of outbox notification history logs.\n• Configured Azure Storage Queues (with built-in message locking) to batch and buffer outbound traffic safely, with direct migration support to Azure Service Bus if message sizes exceed limits.\n• Integrated Firebase Cloud Messaging (FCM) to handle message delivery to client devices, mapping token registries to user profile tables.\n• Created a timezone-aware scheduling engine delivering up to 3 daily automated notification alerts based on custom user preferences.\n\n**How it improved:**\n• Allowed the platform to dispatch millions of push notifications daily without degrading server performance.\n• Provided administrators with real-time analytics dashboards charting delivery metrics and success/failure graphs.\n• Handled push token expirations and device updates automatically to keep the token registry clean.",
      imageSrc: "/planning/notification-engine-architecture.svg"
    },
    {
      id: "planning-reshop-flow",
      projectName: "Reshape Fitness Platform",
      title: "Solving Reshape Multi-modal Architecture",
      description:
        "**What it's about:**\nResolving schema drift and synchronization issues between Support-Backend and Nutribook-Backend, which both rely on the same MongoDB collections and Sequelize model files.\n\n**What we changed:**\n• Extracted duplicate database schema configurations and model definitions from both independent repositories.\n• Consolidated them into a central, dedicated \"shared-modal\" repository.\n• Configured a GitHub Actions pipeline to publish the shared library as a private npm package (shared-modal @ 1.0.0).\n• Updated package.json in both backend codebase projects to pull the shared schemas as a dependency using a GitHub Auth Token.\n\n**How it improved:**\n• Guaranteed a single source of truth for all database queries and writes across service boundaries.\n• Eliminated code duplication and prevented database tracking errors during new feature releases.\n• Simplified schema updates: changes are made once in the shared package and bumped across backends via npm install.",
      imageSrc: "/planning/shared-model-architecture.svg"
    },
    {
      id: "planning-release",
      projectName: "WhatsApp Integration",
      title: "WhatsApp Integration ",
      description:
        "**What it's about:**\nDesigning a secure, real-time messaging and broadcast pipeline to connect the Reshape platform with WhatsApp's Cloud API.\n\n**What we changed:**\n• Engineered an Express-based webhook listener to parse inbound WhatsApp text, media, and location payloads.\n• Developed a message queuing mechanism to guarantee chronological message delivery during high-concurrency campaigns.\n• Created database schemas in MongoDB tracking user profiles, chat conversations, template logs, and read status counts.\n• Set up a real-time pub-sub layer to sync messages instantly between users and the admin chat interface.\n• Built a campaign template engine allowing admins to upload custom user lists via CSV and send structured broadcasts.\n\n**How it improved:**\n• Enabled support agents to manage all user chats in real-time from a single dashboard.\n• Automated offline email alerts to notify administrators when users sent messages during off-hours.\n• Standardized marketing campaigns with template parameters, attachments, and tracking metrics.",
      imageSrc: "/planning/whatsapp-integration-architecture.svg"
    },
    {
      id: "planning-1783966049193",
      projectName: "Social Feed & Distribution System",
      title: "Social Feed &  Distribution System",
      description:
        "**What it's about:**\nDesigning a high-throughput social feed and distribution pipeline capable of fanning out user activity posts (text, images, and videos) to friends' feeds in real-time with sub-second latency.\n\n**What we changed:**\n• Set up a hybrid database model utilizing PostgreSQL for structured relations (posts, comments, likes, and friendships) and MongoDB for flexible social profiles and app configuration documents.\n• Integrated RabbitMQ to distribute post creation events asynchronously to background workers for timeline generation.\n• Implemented a Fan-out-on-write strategy: when a user publishes a post, background workers lookup their active friends list and write the post reference directly into friends' pre-cached feeds.\n• Utilized Redis as a caching layer to store pre-generated feeds for quick timeline retrieval without hitting primary databases on every load.\n• Configured media uploads (images and videos) directly to Azure Storage accounts, passing reference links through the database.\n• Supported fine-grained visibility rules (open to all, friends-only, or private) evaluated dynamically during worker distribution.\n\n**How it improved:**\n• Allowed feeds to load instantly on client devices by decoupling post publishing from feed reading.\n• Maintained consistent, low-latency performance for timeline views even as user networks grow.",
      imageSrc: "/planning/social-feed-architecture.svg"
    }
  ],
  education: [
    {
      degree: "Bachelor of Science (B.Sc. Honours in Economics) · 2017 – 2021",
      institution: "Calcutta University"
    }
  ],
  ui: {
    headerHomeLabel: "Home",
    headerBrandCaption: "Senior Full-Stack Engineer",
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
          value: "4+ years across product engineering and platform delivery"
        },
        {
          label: "Primary stack",
          value: "React, Next.js, Node.js, Python/FastAPI, Microservices, Azure & AWS"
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
