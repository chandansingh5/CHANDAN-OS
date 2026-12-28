export type PageId =
  | "home"
  | "experience"
  | "projects"
  | "innovation"
  | "ai-lab"
  | "training"
  | "resume"
  | "contact";

export const navigation: { id: PageId; label: string; icon: string }[] = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "experience", label: "Experience", icon: "⌘" },
  { id: "projects", label: "Projects", icon: "▱" },
  { id: "innovation", label: "Spotlight", icon: "✦" },
  { id: "ai-lab", label: "AI Lab", icon: "AI" },
  { id: "resume", label: "Skills", icon: "▤" },
  { id: "training", label: "Learning & Recognition", icon: "▤" },
  { id: "contact", label: "Contact", icon: "✉" },
];

export const homeMetrics = [
  {
    value: "12+",
    label: "Years experience",
    detail: "Career experience across iOS product engineering, architecture and team leadership.",
    tone: "blue",
  },
  {
    value: "500M+",
    label: "Paytm platform scale",
    detail: "Platform scale cited in the resume; it is not attributed to an individual feature.",
    tone: "violet",
  },
  {
    value: "20%",
    label: "Faster load time",
    detail: "Reported result from the Paytm Home & Search revamp.",
    tone: "rose",
  },
  {
    value: "25%",
    label: "Better scroll performance",
    detail: "Reported scroll-performance improvement from the Paytm Home & Search revamp.",
    tone: "amber",
  },
  {
    value: "80%",
    label: "Unit-test coverage",
    detail: "The resume reports an increase in unit-test coverage from 30% to 80%.",
    tone: "blue",
  },
];

export const capabilityCards = [
  { icon: "</>", title: "iOS Engineering", tone: "blue" },
  { icon: "▱", title: "Scalable Architecture", tone: "violet" },
  { icon: "AI", title: "AI Agents & LLMs", tone: "purple" },
  { icon: "ϟ", title: "Performance Engineering", tone: "cyan" },
  { icon: "↗", title: "Engineering Automation", tone: "amber" },
  { icon: "▥", title: "Observability & Reliability", tone: "green" },
];

export const experience = [
  {
    company: "Paytm (One97 Communications Ltd)",
    title: "Senior Tech Lead",
    period: "January 2022 – Present",
    location: "Noida",
    mark: "paytm",
    featured: true,
    summary:
      "Leads a 10-engineer team, owning mobile architecture and release quality while delivering consumer fintech experiences and AI-powered engineering solutions.",
    highlights: [
      "Directed the Home & Search revamp, integrating new features with legacy SDKs; reduced load time by 20% and improved scroll performance by 25%.",
      "Leads a 10-engineer team; drives architecture, reviews, mentoring, cross-functional delivery and App Store releases.",
      "Designed LLM-agent workflows with Jenkins, Bitbucket and MCP for Jira analysis through testing, pull requests and TestFlight delivery; reduced engineering effort by 60%.",
      "Built ReviewBuddy AI for standards-aware pull request feedback; reported 30% improvement in code quality.",
      "Built CrashLens AI to correlate Crashlytics, exact-build source, Pulse journeys and Hawkeye API logs; 60% of investigated cases were resolved without developer intervention.",
      "Brought Paytm search, Scan & Pay and bill payments to Siri, Shortcuts and Spotlight using App Intents; built Paytm Assist for on-device English and Hinglish voice interactions.",
      "Modernized a configurable multi-source iOS SDK and moved API/cache parsing to Kotlin Multiplatform for shared iOS and Android functionality.",
      "Designed a reusable push/pull Smart Reminder Framework adopted across product verticals, boosting engagement by 40%.",
      "Raised unit-test coverage from 30% to 80%; investigated race conditions and deadlocks with Xcode Instruments and Crashlytics.",
    ],
  },
  {
    company: "Times Internet",
    title: "iOS Engineer – M2",
    period: "September 2021 – December 2021",
    location: "Noida",
    mark: "ET",
    summary:
      "Contributed to feature planning and implementation for The Economic Times app, collaborating throughout the development cycle.",
  },
  {
    company: "Magic Software Pvt. Ltd",
    title: "Principal Engineer",
    period: "June 2020 – August 2021",
    location: "Noida",
    mark: "M",
    summary:
      "Guided EBSCO LearningExpress V2 development and contributed to delivery automation and real-time messaging solutions.",
    highlights: [
      "Added practice tests, e-books and flashcards to LearningExpress V2; reported 30% growth in engagement and a 20% increase in App Store ratings.",
      "Implemented Jenkins, Fastlane and GitHub pipelines; reported 20% higher deployment frequency and 25% fewer deployment errors.",
      "Proposed an AWS S3-based attachment solution to address PubNub limitations and avoid a chat SDK migration.",
    ],
  },
  {
    company: "PureSoftware Pvt. Ltd",
    title: "Senior Software Developer",
    period: "August 2018 – June 2020",
    location: "Noida",
    mark: "P",
    summary:
      "Built a live camera object-recognition feature using Apple’s Vision framework to identify target devices.",
  },
  {
    company: "Mobile Programming LLC",
    title: "Software Developer",
    period: "July 2015 – July 2018",
    location: "Gurgaon",
    mark: "MP",
    summary:
      "Delivered iOS consulting for Reliance Jio, Hubble Connect and SAP Ariba; integrated connected devices into HubbleClub and built a reusable SDK.",
    highlights: [
      "Integrated Nest smoke alarms, Hubble cameras and a BLE smart scale into HubbleClub.",
      "Built a reusable SDK to simplify client integration.",
    ],
  },
  {
    company: "Appbulous Software Pvt. Ltd",
    title: "Software Developer",
    period: "June 2014 – June 2015",
    location: "Noida",
    mark: "A",
    summary:
      "Independently developed Gullak, an offline personal-finance app for income, expenses, spending categories and monthly budgets.",
  },
];

export const awards = [
  "Paytm Rock Star Award — 4×",
  "Paytm Rising Star Award",
];

export const projectContributions: Record<string, string> = {
  Paytm: "Led Home & Search and mobile architecture; reduced load time by 20% and improved scrolling by 25%.",
  "The Economic Times": "Contributed to feature planning and iOS implementation with the product team.",
  "EBSCO LearningExpress": "Guided LearningExpress V2 development, including practice tests, e-books and flashcards.",
  HubbleClub: "Integrated connected devices and built a reusable SDK for client integration.",
  "Gullak Finance App": "Independently developed an offline personal-finance app.",
};

export const products = [
  {
    name: "Paytm",
    category: "Payments & Finance",
    mark: "paytm",
    description:
      "Payments and financial services for a platform serving 500M+ users.",
    contribution:
      "Led Home & Search work and mobile architecture at Paytm; additional projects are detailed in Experience and Innovation.",
    tags: ["iOS", "Mobile architecture"],
  },
  {
    name: "The Economic Times",
    category: "News & Media",
    mark: "ET",
    description: "Business and financial news on iOS.",
    contribution:
      "Contributed to feature planning and implementation with the product team.",
    tags: ["iOS"],
  },
  {
    name: "Jio Learning",
    category: "Learning & Education",
    mark: "Jio",
    description: "A Jio partner training app for courses, learning modules and assessments.",
    contribution:
      "Specific individual contribution and product details were not included in the supplied resume.",
    tags: ["iOS", "Education"],
  },
  {
    name: "Hubble for Smart Nursery",
    category: "Parenting & Kids",
    mark: "H",
    description:
      "An iOS app for monitoring and controlling connected nursery devices.",
    contribution:
      "Specific individual contribution and product details were not included in the supplied resume.",
    tags: ["iOS", "Smart nursery"],
  },
  {
    name: "OnStation",
    category: "Construction & Field Operations",
    mark: "O",
    description: "A digital stationing app for road construction crews to locate and document work in the field.",
    contribution:
      "Specific individual contribution and product details were not included in the supplied resume.",
    tags: ["iOS", "Digital stationing", "Field operations"],
  },
  {
    name: "EBSCO LearningExpress",
    category: "Learning & Education",
    mark: "E",
    description:
      "LearningExpress V2 added practice tests, e-books and flashcards.",
    contribution:
      "Guided development; the resume reports 30% engagement growth and 20% higher App Store ratings.",
    tags: ["iOS"],
  },
  {
    name: "HubbleClub",
    category: "Parenting & Kids",
    mark: "HC",
    description:
      "Connected-device app with IoT integrations, BLE devices and live camera video streaming.",
    contribution:
      "Integrated Nest smoke alarms, Hubble cameras and a BLE smart scale, including live camera streaming, and built a reusable SDK.",
    tags: ["IoT · BLE", "Live video", "Reusable SDK", "iOS"],
  },
  {
    name: "Gullak Finance App",
    category: "Payments & Finance",
    mark: "G",
    description:
      "Offline personal-finance app for tracking income and expenses, categorizing spending and planning monthly budgets.",
    contribution: "Independently developed the application.",
    tags: ["iOS", "Offline-first"],
  },
];

export const productCategories = [
  "All",
  "Payments & Finance",
  "News & Media",
  "Learning & Education",
  "Parenting & Kids",
  "Lifestyle",
];

export const innovations = [
  {
    title: "Paytm × Siri & App Intents",
    icon: "◉",
    tag: "Apple platform",
    overview:
      "Paytm search, Scan & Pay and bill payments brought into Siri, Shortcuts and Spotlight.",
    problem:
      "Make selected Paytm actions accessible through Apple’s system experiences.",
    solution:
      "Integrated the specified Paytm actions with Siri, Shortcuts and Spotlight using App Intents.",
    architecture: ["Siri / Shortcuts / Spotlight", "App Intents", "Paytm actions"],
    technologies: ["App Intents", "Siri", "Shortcuts", "Spotlight"],
    contribution:
      "Implemented the platform integrations described in the supplied resume.",
    impact: "Broader system-level entry points for the named Paytm actions.",
    demo: "No implementation screenshots or demo link were supplied.",
  },
  {
    title: "Paytm Assist — Apple Intelligence",
    icon: "✧",
    tag: "Apple Intelligence",
    overview:
      "On-device voice assistant for payments, recharges, travel bookings and spending queries in English and Hinglish.",
    problem:
      "Support natural voice interactions for common Paytm tasks and queries.",
    solution:
      "Built Paytm Assist as an on-device Apple Intelligence voice assistant.",
    architecture: ["Voice interaction", "On-device assistant", "Paytm tasks"],
    technologies: ["Apple Intelligence", "iOS"],
    contribution:
      "Built the assistant capability described in the supplied resume.",
    impact: "Covers payments, recharges, travel bookings and spending queries.",
    demo: "No implementation screenshots or demo link were supplied.",
  },
  {
    title: "Real-Time Object Recognition",
    icon: "◇",
    tag: "Apple Vision framework",
    overview:
      "Live camera-frame processing to identify target devices using Apple’s Vision framework.",
    problem: "Identify target devices from a live camera feed.",
    solution:
      "Processed live camera frames with the Apple Vision framework and surfaced recognition results.",
    architecture: ["Camera frames", "Apple Vision framework", "Recognition results"],
    technologies: ["Apple Vision framework", "iOS"],
    contribution:
      "Built the object-recognition feature while at PureSoftware.",
    impact: "Enabled target-device recognition from live camera frames.",
    demo: "No implementation screenshots or demo link were supplied.",
  },
  {
    title: "Configurable Multi-Source iOS SDK",
    icon: "▱",
    tag: "iOS + Kotlin Multiplatform",
    overview:
      "An SDK modernization combining configurable widgets, independent product data sources and shared API/cache parsing.",
    problem:
      "Support different product verticals with configurable widgets and independently managed data.",
    solution:
      "Modernized the in-house SDK with configurable multi-source widgets and moved API/cache parsing to Kotlin Multiplatform.",
    architecture: [
      "Product-specific widget configuration",
      "Independent data sources",
      "Shared API and cache parsing",
    ],
    technologies: ["iOS SDK", "Kotlin Multiplatform"],
    contribution:
      "Modernized the SDK and migrated shared parsing logic for iOS and Android.",
    impact:
      "Improved integration and maintenance flexibility; the resume says the work helped reduce API wait time without giving a quantified result.",
    demo: "No implementation screenshots or demo link were supplied.",
  },
  {
    title: "Smart Reminder Framework",
    icon: "◷",
    tag: "Reusable framework",
    overview:
      "A flexible push/pull reminder framework adopted across product verticals.",
    problem:
      "Support diverse reminder use cases across product verticals.",
    solution:
      "Designed a configurable, reusable push/pull reminder framework.",
    architecture: ["Reminder configuration", "Push / pull model", "Product verticals"],
    technologies: ["iOS", "Push notifications"],
    contribution: "Initiated and designed the framework.",
    impact: "The resume reports 40% higher user engagement.",
    demo: "No implementation screenshots or demo link were supplied.",
  },
];

export const aiProjects = [
  {
    title: "AI Workflow Automation",
    icon: "↗",
    tag: "Agent workflow",
    summary:
      "LLM-agent workflow integrated with Jenkins and Bitbucket through MCP, from Jira analysis through TestFlight delivery to QA.",
    impact: "60% lower engineering effort",
    flow: ["Jira", "Analysis & design", "Implementation", "Tests", "Pull request", "TestFlight / QA"],
    details:
      "Includes human review throughout the engineering workflow.",
    technologies: ["LLM agents", "MCP", "Jenkins", "Bitbucket", "TestFlight"],
  },
  {
    title: "ReviewBuddy AI",
    icon: "</>",
    tag: "Developer tools",
    summary:
      "AI-assisted pull request review against internal engineering standards, with issue flags and actionable reviewer feedback.",
    impact: "30% code-quality improvement",
    details:
      "Helps teams apply engineering standards consistently.",
    technologies: ["AI-assisted review", "Pull requests", "Engineering standards"],
  },
  {
    title: "CrashLens AI",
    icon: "⌁",
    tag: "Reliability",
    summary:
      "Crash investigation that correlates Crashlytics reports, exact-build source, Pulse user journeys and Hawkeye API logs into root-cause briefs.",
    impact: "60% of investigated cases resolved without developer intervention",
    flow: ["Crashlytics", "Exact-build source", "Pulse journeys", "Hawkeye logs", "Root-cause brief"],
    details:
      "Assembles evidence into briefs for AI agents.",
    technologies: ["Crashlytics", "Pulse", "Hawkeye", "AI agents"],
  },
  {
    title: "Nightly Release Tracker",
    icon: "◷",
    tag: "Release engineering",
    summary:
      "A release dashboard connecting mobile builds and rollout status with Jira work, merged pull requests and release health.",
    impact: "Release visibility and traceability",
    flow: ["Build", "Jira", "Merged PRs", "Release health"],
    details:
      "Explore release history by version or vertical, with Crashlytics issues and links to CrashLens.",
    technologies: ["Jira", "Bitbucket", "Crashlytics", "CrashLens"],
  },
  {
    title: "LLM & Multi-Agent Engineering",
    icon: "AI",
    tag: "Agentic systems",
    summary:
      "Engineering experience with LLM-agent workflows and multi-agent orchestration.",
    impact: "Applied in engineering workflows",
    details:
      "Includes prompt and context engineering for agent workflows.",
    technologies: ["LLM agents", "Multi-agent orchestration", "Prompt/context engineering"],
  },
  {
    title: "MCP & RAG Engineering",
    icon: "⌘",
    tag: "Integrations",
    summary:
      "MCP server integrations and Retrieval-Augmented Generation for AI engineering.",
    impact: "MCP used in AI workflow automation",
    details:
      "MCP supports the engineering automation workflow; RAG is a core engineering skill.",
    technologies: ["MCP servers", "RAG", "Context engineering"],
  },
];

export const skills = [
  {
    category: "iOS engineering",
    items: ["Swift", "SwiftUI", "UIKit", "Objective-C", "Core Data", "SQLite", "CocoaPods", "SPM"],
  },
  {
    category: "Architecture",
    items: ["MVVM", "MVC", "Clean Architecture", "VIPER", "SOLID", "Dependency Injection", "Modular SDKs"],
  },
  {
    category: "Concurrency",
    items: ["Swift Concurrency", "async/await", "Actors", "GCD", "Combine", "RxSwift"],
  },
  {
    category: "Testing & performance",
    items: ["XCTest", "TDD", "Xcode Instruments", "Crashlytics", "SwiftLint"],
  },
  {
    category: "Networking & security",
    items: ["URLSession", "REST APIs", "Caching", "Keychain", "SSL/TLS pinning"],
  },
  {
    category: "CI/CD",
    items: ["Jenkins", "Fastlane", "TestFlight", "App Store Connect", "Code signing"],
  },
  {
    category: "AI engineering",
    items: ["Agent workflows", "Multi-agent orchestration", "MCP", "RAG", "Prompt/context engineering"],
  },
  {
    category: "Tools & cross-platform",
    items: ["Git", "Bitbucket", "Jira", "Firebase", "AWS S3", "Android", "React Native", "Kotlin Multiplatform"],
  },
];

export const professionalSummary =
  "iOS tech lead with 12+ years shipping consumer and fintech apps at scale. Currently leads a 10-engineer team at Paytm, owning mobile architecture and release quality for a platform serving 500M+ users. Develops AI-powered workflows that simplify engineering work and improve team productivity.";
