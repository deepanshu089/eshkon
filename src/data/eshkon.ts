export type ServiceCategory = "capacity" | "delivery" | "product-ai";

export interface ServiceProcessStep {
  phase: string;
  summary: string;
  eshkonOwns: string;
  clientOwns: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface EshkonService {
  slug:
    | "it-staff-augmentation"
    | "dedicated-development-teams"
    | "delivery-pods"
    | "web-application-development"
    | "product-engineering"
    | "ai-technology-enablement";
  name: string;
  shortName: string;
  category: ServiceCategory;
  categoryLabel: string;
  tagline: string;
  summary: string;
  chooseWhen: string;
  ownershipBadge: string;
  clientRetains: string;
  eshkonOwns: string;
  problemsAddressed: string[];
  targetCustomers: string[];
  deliverables: string[];
  process: ServiceProcessStep[];
  technologies: string[];
  faqs: ServiceFAQ[];
  relatedSlugs: EshkonService["slug"][];
  typicalCadence: string;
  idealTeamShape: string;
}

export const COMPANY_INFO = {
  name: "Eshkon",
  legalName: "Eshkon IT Services",
  tagline: "Engineering Teams and Technology Delivery Partner",
  heroHeadline: "Build. Scale. Deliver.",
  heroSummary:
    "Eshkon is a technology delivery partner that helps ambitious businesses build and scale engineering teams, strengthen product delivery and apply AI with confidence.",
  headquarters: {
    street: "C-1201, Titanium Business Park, Makarba",
    city: "Ahmedabad",
    region: "Gujarat",
    postalCode: "380051",
    country: "India",
  },
  regionsServed: [
    "United States",
    "United Kingdom",
    "Europe",
    "United Arab Emirates",
    "India",
  ],
  emails: {
    sales: "sales@eshkon.com",
    privacy: "privacy@eshkon.com",
  },
  confidentialityStandard:
    "NDA first. Details second. Before sensitive discovery, we prefer to put confidentiality in place. Client identities, product context and engagement details are not used publicly without explicit written approval.",
  copyright: "© 2026 Eshkon. All rights reserved.",
} as const;

export const SERVICES: EshkonService[] = [
  {
    slug: "it-staff-augmentation",
    name: "IT Staff Augmentation",
    shortName: "Staff Augmentation",
    category: "capacity",
    categoryLabel: "Build capacity",
    tagline:
      "IT staff augmentation that closes the capability gap holding back your roadmap.",
    summary:
      "Add specialist engineers when skills or capacity are constrained, while your leaders retain control of delivery.",
    chooseWhen:
      "A specific skill or capacity gap is slowing an established team you already lead.",
    ownershipBadge: "Your team leads the roadmap",
    clientRetains:
      "Product roadmap, sprint backlog, priorities, architecture sign-off, and day-to-day direction.",
    eshkonOwns:
      "Technical fit matching, specialist vetting, onboarding support, and continuity.",
    problemsAddressed: [
      "One or more specific roles are holding back an existing release schedule.",
      "Internal recruiting timelines cannot keep pace with near-term roadmap demand.",
      "Specialized frontend, backend, cloud, or QA depth is missing inside an active squad.",
      "Delivery leaders need flexible capacity without adding management layers.",
    ],
    targetCustomers: [
      "CTOs and VPs of Engineering with established internal agile leadership",
      "SaaS product teams scaling specific vertical slices (e.g., Next.js, .NET, or DevOps)",
      "Organizations seeking rapid specialist integration inside existing tooling",
    ],
    deliverables: [
      "Technical context & role specification alignment",
      "Vetted candidate shortlists matched to environment & seniority",
      "Structured onboarding into your repositories, CI/CD, and rituals",
      "Ongoing continuity reviews as roadmap priorities shift",
    ],
    process: [
      {
        phase: "01. Define",
        summary:
          "Clarify the delayed work, required seniority, technical stack, and working expectations.",
        eshkonOwns: "Shape the role profile and capability requirements.",
        clientOwns: "Confirm technical context and success criteria.",
      },
      {
        phase: "02. Select",
        summary:
          "Evaluate candidates against your engineering standards and collaboration style.",
        eshkonOwns: "Vet technical relevance, seniority, and domain alignment.",
        clientOwns: "Interview specialists and make the final selection.",
      },
      {
        phase: "03. Integrate",
        summary:
          "Connect specialists directly into your GitHub, Jira/Linear, Slack, and code review rhythm.",
        eshkonOwns: "Support onboarding smoothness and early productivity.",
        clientOwns: "Own backlog priorities, sprint assignments, and daily direction.",
      },
      {
        phase: "04. Adapt",
        summary:
          "Review capacity and continuity continuously as roadmap priorities evolve.",
        eshkonOwns: "Protect engagement continuity and plan role transitions.",
        clientOwns: "Decide when capacity, focus, or specialization should scale.",
      },
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      ".NET",
      "AWS",
      "Microsoft Azure",
      "Playwright",
    ],
    faqs: [
      {
        question: "Who manages the specialist's day-to-day work?",
        answer:
          "Your product and engineering leaders retain full ownership of the roadmap, backlog, priorities, and daily tasks. Eshkon supports fit, integration, and continuity.",
      },
      {
        question: "How are specialists evaluated before joining?",
        answer:
          "Roles are assessed in their exact technical and delivery context—not by job title alone—covering architecture judgment, code quality, seniority, and communication.",
      },
      {
        question: "When should we choose a Dedicated Team instead?",
        answer:
          "Choose Staff Augmentation when filling specific individual roles inside an existing squad. Choose a Dedicated Development Team when you need a cohesive multi-role unit that grows with your roadmap.",
      },
    ],
    relatedSlugs: ["dedicated-development-teams", "delivery-pods"],
    typicalCadence: "1–3 weeks to integrate matched specialist",
    idealTeamShape: "1–3 senior specialists embedded in your squad",
  },
  {
    slug: "dedicated-development-teams",
    name: "Dedicated Development Teams",
    shortName: "Dedicated Teams",
    category: "capacity",
    categoryLabel: "Build capacity",
    tagline: "Build a dedicated development team that stays with the roadmap.",
    summary:
      "Add a stable, multi-role team without repeatedly recruiting, onboarding and rebuilding product context as priorities evolve.",
    chooseWhen:
      "Your roadmap needs sustained, connected capability across multiple roles and releases.",
    ownershipBadge: "Your team leads the roadmap",
    clientRetains:
      "Product vision, roadmap sequencing, business priorities, and release acceptance.",
    eshkonOwns:
      "Cross-role team assembly, engineering cohesion, retention, and operating continuity.",
    problemsAddressed: [
      "Continuous roadmap work outpaces internal multi-role hiring capacity.",
      "Short-term contractor churn repeatedly destroys hard-won domain knowledge.",
      "Features span frontend, backend, cloud, and QA and require tightly coordinated handoffs.",
    ],
    targetCustomers: [
      "Growth-stage SaaS companies scaling core product lines",
      "Enterprises modernizing multi-year internal or customer platforms",
      "Engineering leaders seeking long-term velocity without vendor lock-in",
    ],
    deliverables: [
      "Multi-role team blueprint (Product Engineering, Cloud/Platform, QA, Tech Lead)",
      "Shared engineering standards, documentation, and onboarding runbooks",
      "Predictable sprint cadence with retained domain memory",
      "Flexible team evolution plans as product phases mature",
    ],
    process: [
      {
        phase: "01. Shape",
        summary:
          "Clarify roadmap horizon, required skill balance, and leadership boundaries.",
        eshkonOwns: "Recommend practical team topology and capability mix.",
        clientOwns: "Set product direction and business outcomes.",
      },
      {
        phase: "02. Form",
        summary:
          "Assemble complementary engineers who collaborate effectively across disciplines.",
        eshkonOwns: "Curate balanced seniority and collaborative fit.",
        clientOwns: "Review proposed members and confirm final team.",
      },
      {
        phase: "03. Embed",
        summary:
          "Align on architecture, CI/CD, observability, and transparent reporting rhythms.",
        eshkonOwns: "Establish team norms, velocity hygiene, and continuity.",
        clientOwns: "Lead backlog refinement and product trade-offs.",
      },
      {
        phase: "04. Evolve",
        summary:
          "Adjust specialist mix smoothly as modules move from build to scale.",
        eshkonOwns: "Preserve institutional context across team adjustments.",
        clientOwns: "Guide strategic focus and quarterly roadmap shifts.",
      },
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      ".NET",
      "AWS",
      "Azure",
      "Docker",
      "GitHub",
    ],
    faqs: [
      {
        question: "What makes a team dedicated rather than pooled?",
        answer:
          "Members are allocated exclusively around your roadmap, tools, and product context—retaining institutional knowledge across releases instead of rotating across unrelated accounts.",
      },
      {
        question: "Can the team composition evolve over time?",
        answer:
          "Yes. As priorities shift—for example adding QA automation or cloud hardening—the role mix adapts while safeguarding core product continuity.",
      },
      {
        question: "When is a Delivery Pod a better fit?",
        answer:
          "Choose a Dedicated Team for ongoing roadmap capacity under your leadership; choose a Delivery Pod when a bounded initiative needs Eshkon to carry execution accountability.",
      },
    ],
    relatedSlugs: ["it-staff-augmentation", "delivery-pods"],
    typicalCadence: "2–4 weeks to assemble & embed cohesive squad",
    idealTeamShape: "3–7 engineers across FE, BE, QA, and Tech Lead",
  },
  {
    slug: "delivery-pods",
    name: "Delivery Pods",
    shortName: "Delivery Pods",
    category: "delivery",
    categoryLabel: "Deliver defined work",
    tagline:
      "Move a defined initiative forward with a delivery pod built for clear accountability.",
    summary:
      "Bring engineering, quality and coordination into one focused unit when the work needs a clear boundary, visible progress and an accountable delivery owner.",
    chooseWhen:
      "A bounded initiative, release, or integration needs one focused unit with an accountable delivery boundary.",
    ownershipBadge: "Eshkon carries the delivery boundary",
    clientRetains:
      "Business outcome definition, product decisions, constraints, and milestone acceptance.",
    eshkonOwns:
      "Delivery coordination, engineering execution, quality gates, and risk visibility.",
    problemsAddressed: [
      "High-priority initiatives stall because internal squads cannot break focus from core operations.",
      "Cross-system integrations or migrations fail from fragmented ownership between vendors.",
      "Leadership wants predictable milestone increments without managing individual developers.",
    ],
    targetCustomers: [
      "COOs, Product Directors, and CTOs launching bounded modernization or integration streams",
      "Organizations without spare internal engineering management bandwidth",
      "Multi-party operations needing coordinated release readiness and clean handover",
    ],
    deliverables: [
      "Scoped delivery charter, milestone plan, and dependency map",
      "End-to-end engineering execution and automated quality gates",
      "Working increment demos with explicit scope/risk visibility",
      "Production release package, runbooks, and structured team handover",
    ],
    process: [
      {
        phase: "01. Define",
        summary:
          "Establish target outcome, bounded scope, dependencies, and acceptance criteria.",
        eshkonOwns: "Translate the initiative into a workable delivery scope.",
        clientOwns: "Confirm business goals, constraints, and decision owners.",
      },
      {
        phase: "02. Shape",
        summary:
          "Configure the pod, backlog, quality gates, and weekly demonstration cadence.",
        eshkonOwns: "Stand up pod structure, milestones, and risk tracking.",
        clientOwns: "Provide domain access and timely stakeholder decisions.",
      },
      {
        phase: "03. Deliver",
        summary:
          "Ship working software increments with transparent trade-offs and QA validation.",
        eshkonOwns: "Own day-to-day execution, integration, and delivery hygiene.",
        clientOwns: "Review working demos and accept completed increments.",
      },
      {
        phase: "04. Transition",
        summary:
          "Complete production rollout, documentation, and smooth operational handover.",
        eshkonOwns: "Execute handover and recommend next practical steps.",
        clientOwns: "Accept the release and decide whether to close or extend.",
      },
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      ".NET",
      "AWS",
      "Azure",
      "Docker",
      "Playwright",
    ],
    faqs: [
      {
        question: "What does Eshkon own inside a Delivery Pod?",
        answer:
          "Within the agreed boundary, Eshkon owns delivery coordination, engineering execution, automated quality practices, and proactive risk reporting. Your team retains business priorities and acceptance authority.",
      },
      {
        question: "How is progress made visible without micromanagement?",
        answer:
          "Through demonstrable working increments, milestone evidence, test/quality signals, and documented trade-offs—not vanity status slides.",
      },
      {
        question: "Can scope adapt mid-flight?",
        answer:
          "Yes, via explicit trade-off reviews across scope, timeline, and pod shape so new requirements never creep in invisibly.",
      },
    ],
    relatedSlugs: ["web-application-development", "dedicated-development-teams"],
    typicalCadence: "6–16 week bounded initiative with weekly demos",
    idealTeamShape: "Delivery Lead + 2–4 Full-Stack Engineers + QA",
  },
  {
    slug: "web-application-development",
    name: "Web & Application Development",
    shortName: "Web & App Development",
    category: "delivery",
    categoryLabel: "Deliver defined work",
    tagline:
      "Web and application development built around the journeys people depend on.",
    summary:
      "Design, engineer and release websites, portals and applications that make important workflows easier to complete and connect reliably with the systems behind them.",
    chooseWhen:
      "A website, customer portal, operational app, or platform rebuild is clear enough to design and build.",
    ownershipBadge: "Eshkon carries the delivery boundary",
    clientRetains:
      "Business rules, priority user journeys, brand direction, and release acceptance.",
    eshkonOwns:
      "UX/UI architecture, accessible frontend & API engineering, integrations, and release readiness.",
    problemsAddressed: [
      "Customer portals or internal tools suffer from slow performance, poor UX, or low accessibility.",
      "Manual spreadsheets and disconnected forms create operational errors and bottlenecks.",
      "Legacy websites or web applications limit conversion, SEO, or maintainability.",
    ],
    targetCustomers: [
      "Businesses replacing brittle portals or legacy web platforms",
      "Operations teams digitizing multi-role workflows across web and mobile",
      "B2B organizations requiring WCAG-compliant, high-Lighthouse digital flagships",
    ],
    deliverables: [
      "Accessible, responsive UI & reusable design system",
      "Production frontend, backend APIs, and third-party system integrations",
      "Performance, security, and WCAG accessibility validation",
      "Deployment pipeline, documentation, and operational handover",
    ],
    process: [
      {
        phase: "01. Clarify",
        summary:
          "Map user journeys, business rules, system integrations, and performance targets.",
        eshkonOwns: "Structure requirements into a clean engineering specification.",
        clientOwns: "Confirm priorities, constraints, and decision owners.",
      },
      {
        phase: "02. Design",
        summary:
          "Define interface flows, design tokens, data models, and API contracts.",
        eshkonOwns: "Make UX and architectural trade-offs explicit early.",
        clientOwns: "Review interactive flows and approve key experience choices.",
      },
      {
        phase: "03. Build",
        summary:
          "Engineer accessible components, backend services, and integrations in testable increments.",
        eshkonOwns: "Own code quality, automated testing, and integration reliability.",
        clientOwns: "Inspect staging increments and validate business behavior.",
      },
      {
        phase: "04. Release",
        summary:
          "Verify Lighthouse, security headers, SEO metadata, and transition cleanly.",
        eshkonOwns: "Deliver production deployment and technical documentation.",
        clientOwns: "Accept release and plan subsequent roadmap phases.",
      },
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Flutter",
      "Node.js",
      "Contentful",
      "Vercel",
      "Playwright",
    ],
    faqs: [
      {
        question: "How is this different from Product Engineering?",
        answer:
          "Choose Web & Application Development when the users, workflows, and target application are defined enough to build. Choose Product Engineering when the product direction still needs discovery and hypothesis validation.",
      },
      {
        question: "Can Eshkon modernize an existing codebase or Figma design?",
        answer:
          "Yes. We audit the current architecture, technical debt, and constraints first so modernization increments remain safe and predictable.",
      },
      {
        question: "How are accessibility and performance handled?",
        answer:
          "WCAG contrast, keyboard navigation, semantic landmarks, and Core Web Vitals are engineered into every sprint rather than patched before launch.",
      },
    ],
    relatedSlugs: ["delivery-pods", "product-engineering"],
    typicalCadence: "4–12 weeks from architecture to production release",
    idealTeamShape: "Product Designer + Full-Stack Engineers + QA",
  },
  {
    slug: "product-engineering",
    name: "Product Engineering",
    shortName: "Product Engineering",
    category: "product-ai",
    categoryLabel: "Build what's next",
    tagline:
      "Product engineering that turns an opportunity into something customers can use and the business can learn from.",
    summary:
      "Clarify what is worth building, release useful increments and use real-world signals to guide where you invest next.",
    chooseWhen:
      "The customer or business problem is clear, but the right product shape still needs discovery and validation.",
    ownershipBadge: "Evidence before wider investment",
    clientRetains:
      "Commercial goals, domain authority, and investment decisions between stages.",
    eshkonOwns:
      "Product discovery, technical feasibility, lean MVP increments, and telemetry-driven iteration.",
    problemsAddressed: [
      "Teams risk over-building features before proving real customer adoption.",
      "Product strategy, UX design, and engineering trade-offs are disconnected.",
      "Existing products hit architectural ceilings that prevent rapid iteration.",
    ],
    targetCustomers: [
      "Founders and Product Leads launching new digital products or v2 pivots",
      "SaaS businesses testing new revenue streams before heavy capital commitment",
      "Enterprises spinning out internal innovations into customer-facing products",
    ],
    deliverables: [
      "Validated problem framing, technical feasibility & architecture brief",
      "Lean, production-grade initial release in real users' hands",
      "Usage telemetry, adoption evidence, and prioritized next-phase roadmap",
      "Maintainable codebase structured for long-term team ownership",
    ],
    process: [
      {
        phase: "01. Clarify",
        summary:
          "Align on the customer problem, business hypothesis, and decision criteria.",
        eshkonOwns: "Connect product discovery directly to technical feasibility.",
        clientOwns: "Define target outcomes and investment guardrails.",
      },
      {
        phase: "02. Test",
        summary:
          "Prototype and validate core user flows and architecture assumptions early.",
        eshkonOwns: "Surface UX and engineering trade-offs before heavy spend.",
        clientOwns: "Evaluate evidence and approve the lean release slice.",
      },
      {
        phase: "03. Release",
        summary:
          "Ship a focused, dependable v1 with quality, analytics, and security intact.",
        eshkonOwns: "Lead full-stack engineering and release readiness.",
        clientOwns: "Launch to initial users and gather commercial signals.",
      },
      {
        phase: "04. Improve",
        summary:
          "Use real adoption and operational signals to focus subsequent investment.",
        eshkonOwns: "Convert user evidence into targeted product iterations.",
        clientOwns: "Direct ongoing roadmap priorities with confidence.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "PostgreSQL",
      "AWS",
      "Vercel",
      "Figma",
    ],
    faqs: [
      {
        question: "How defined must our idea be before starting?",
        answer:
          "A finished specification is not required. Start with a clear business problem, target users, and access to key decision-makers.",
      },
      {
        question: "Can Product Engineering rescue or evolve an existing product?",
        answer:
          "Yes. We regularly assess existing codebases, stabilize bottlenecks, and structure incremental improvements without halting active users.",
      },
      {
        question: "What happens after the initial release?",
        answer:
          "Real usage produces evidence. Together we review adoption and operational signals to decide whether to expand into a Dedicated Team or iterate in focused cycles.",
      },
    ],
    relatedSlugs: ["web-application-development", "ai-technology-enablement"],
    typicalCadence: "4–10 weeks to evidence-backed initial release",
    idealTeamShape: "Product Engineer + UX/UI + Full-Stack Architecture Lead",
  },
  {
    slug: "ai-technology-enablement",
    name: "AI & Technology Enablement",
    shortName: "AI Enablement",
    category: "product-ai",
    categoryLabel: "Build what's next",
    tagline:
      "AI and technology enablement to make a real business process work better.",
    summary:
      "We help reduce manual effort, speed up decisions or improve an experience, then test and implement the right solution.",
    chooseWhen:
      "Manual workflows, delays, or inconsistent decisions could improve with applied AI or automation—but practical ROI needs proof first.",
    ownershipBadge: "Evidence before wider investment",
    clientRetains:
      "Business KPI targets, data governance boundaries, and production adoption approval.",
    eshkonOwns:
      "Use-case feasibility evaluation, controlled working pilot, deterministic guardrails, and integration plan.",
    problemsAddressed: [
      "Repetitive operational workflows create measurable cost, triage delay, or manual errors.",
      "Leadership wants measurable workflow improvement—not an ungrounded AI science project.",
      "Teams need clarity on data readiness, prompt security, fallback reliability, and unit economics.",
    ],
    targetCustomers: [
      "Operations and Service leaders automating intake, triage, or knowledge retrieval",
      "SaaS product teams embedding structured, reliable AI features into existing apps",
      "Enterprises needing security-conscious pilots with deterministic fallbacks",
    ],
    deliverables: [
      "AI opportunity & feasibility assessment with explicit success metrics",
      "Controlled working pilot wired to real workflow schemas and guardrails",
      "Evaluation report (accuracy, latency, cost, failure modes & fallback behavior)",
      "Production integration architecture and operational monitoring plan",
    ],
    process: [
      {
        phase: "01. Explore",
        summary:
          "Audit the underperforming workflow, data constraints, and measurable target.",
        eshkonOwns: "Evaluate where AI adds real value vs. deterministic code.",
        clientOwns: "Share workflow context, exceptions, and business goals.",
      },
      {
        phase: "02. Pilot",
        summary:
          "Build the smallest useful version with strict schemas, validation, and guardrails.",
        eshkonOwns: "Engineer the pilot and document accuracy & latency boundaries.",
        clientOwns: "Test against realistic operational scenarios.",
      },
      {
        phase: "03. Decide",
        summary:
          "Measure pilot outcomes directly against pre-agreed business KPIs.",
        eshkonOwns: "Present empirical evidence of what worked and edge-case limits.",
        clientOwns: "Decide to adopt, refine, or stop before large spend.",
      },
      {
        phase: "04. Adopt",
        summary:
          "Integrate proven automation into production tools with human-in-the-loop controls.",
        eshkonOwns: "Implement security controls, logging, and monitoring.",
        clientOwns: "Approve rollout and own operational usage.",
      },
    ],
    technologies: [
      "Gemini",
      "OpenAI",
      "Anthropic",
      "Python",
      "TypeScript",
      "Next.js",
      "Node.js",
      "Zod",
      "Google Cloud",
    ],
    faqs: [
      {
        question: "Do we need a fully formed AI architecture idea first?",
        answer:
          "No. Start with a slow, repetitive, or error-prone workflow and the business outcome you want to improve.",
      },
      {
        question: "How do you prevent hallucinations or unreliable AI outputs?",
        answer:
          "We pair curated grounding context with strict JSON schema validation (e.g., Zod), prompt-injection mitigation, and deterministic rule-based fallbacks when models fail or time out.",
      },
      {
        question: "Can pilots connect to our existing ERP, CRM, or internal systems?",
        answer:
          "Yes, once data access, privacy, and NDA controls are verified before integration.",
      },
    ],
    relatedSlugs: ["product-engineering", "delivery-pods"],
    typicalCadence: "2–5 weeks to controlled working pilot",
    idealTeamShape: "AI Engineer + Full-Stack Integration Engineer",
  },
];

export const INDUSTRIES = [
  {
    id: "property",
    eyebrow: "Assets, locations and field teams",
    title: "Property, infrastructure and field operations",
    reality: "Work spans assets, locations, stakeholders and time-sensitive decisions.",
    need: "Connect information, workflows and role-specific actions across the operation.",
    focus: "Operational applications, workflow design, integrations and product delivery.",
    recommendedServices: ["Web & Application Development", "Delivery Pods"],
  },
  {
    id: "saas",
    eyebrow: "Roadmap, reliability and customer value",
    title: "SaaS, platforms and digital products",
    reality: "Customers expect continual improvement while the platform stays reliable.",
    need: "Balance roadmap delivery, product quality, platform health and engineering capacity.",
    focus: "Product engineering, dedicated teams, platform improvement and delivery ownership.",
    recommendedServices: ["Dedicated Development Teams", "Product Engineering", "IT Staff Augmentation"],
  },
  {
    id: "professional-services",
    eyebrow: "Client work, approvals and accountability",
    title: "Professional services and high-trust operations",
    reality: "Teams manage client work, sensitive information, approvals and accountable decisions.",
    need: "Make work easier to follow, information easier to trust and ownership easier to see.",
    focus: "Role-aware systems, internal platforms, customer portals and connected workflows.",
    recommendedServices: ["Web & Application Development", "AI & Technology Enablement"],
  },
  {
    id: "logistics",
    eyebrow: "Partners, handoffs and exceptions",
    title: "Logistics, commerce and multi-party operations",
    reality: "Customers, partners, internal teams and systems all contribute to one outcome.",
    need: "Make handoffs visible, journeys connected and exceptions easier to manage.",
    focus: "Digital platforms, integrations, product development and targeted automation.",
    recommendedServices: ["Delivery Pods", "AI & Technology Enablement"],
  },
] as const;

export const TECHNOLOGY_PILLARS = [
  {
    id: "experiences",
    label: "Create",
    title: "Digital experiences",
    subtitle: "Web, mobile and content engineering",
    description:
      "Web, mobile and content experiences designed for clarity, accessibility and sustained product development.",
    capabilities: ["Web & mobile", "Design systems", "Content platforms", "Accessibility"],
    stack: ["React", "Next.js", "TypeScript", "Flutter", "Redux", "Tailwind CSS", "Contentful", "WordPress", "Figma"],
  },
  {
    id: "platforms",
    label: "Connect",
    title: "Platforms & integration",
    subtitle: "Backend services, APIs and integration",
    description:
      "Services, APIs and integrations shaped around product workflows, existing systems and long-term ownership.",
    capabilities: ["Backend services", "APIs", "Integrations", "Data-enabled applications"],
    stack: ["Node.js", "Python", ".NET"],
  },
  {
    id: "cloud",
    label: "Release",
    title: "Cloud & delivery",
    subtitle: "Cloud, DevOps and automated quality",
    description:
      "Cloud environments and delivery practices that make releases repeatable, observable and resilient.",
    capabilities: ["Cloud platforms", "CI/CD", "Containers", "Automated quality"],
    stack: ["AWS", "Microsoft Azure", "Google Cloud", "Docker", "GitHub", "Vercel", "Playwright"],
  },
  {
    id: "ai",
    label: "Automate",
    title: "AI & automation",
    subtitle: "Applied AI and workflow automation",
    description:
      "Responsible AI and workflow automation applied to useful cases with clear operational ownership.",
    capabilities: ["Use-case assessment", "Applied AI", "Retrieval", "Workflow automation"],
    stack: ["OpenAI", "Gemini", "Anthropic", "Python"],
  },
] as const;

export const DELIVERY_METHODOLOGY = [
  {
    step: "01",
    title: "Discover your priority",
    description:
      "Clarify the business context, existing systems, delivery constraints, and what the first useful outcome must prove.",
    outputs: ["Requirement summary", "Capability needs", "Recommended model"],
  },
  {
    step: "02",
    title: "Assemble the right team",
    description:
      "Match capability, seniority, and ownership boundaries around the actual work—not generic role titles.",
    outputs: ["Proposed team shape", "Ownership map", "Onboarding plan"],
  },
  {
    step: "03",
    title: "Integrate into rhythm",
    description:
      "Connect engineers directly into your repositories, cadence, quality gates, and communication channels.",
    outputs: ["Working agreements", "Delivery cadence", "Initial priorities"],
  },
  {
    step: "04",
    title: "Scale sustainably",
    description:
      "Adapt team shape and focus as roadmap demands shift, while retaining institutional product context.",
    outputs: ["Review actions", "Capacity adjustments", "Continuity plan"],
  },
] as const;

export const EXECUTIVE_FAQS = [
  {
    question: "How quickly can Eshkon help us start, and do we need a finished specification?",
    answer:
      "A finished specification is not required. Start with your business problem, constraints, and decision owners—or use our AI Solution Advisor to structure an initial brief in under two minutes before your discovery call.",
  },
  {
    question: "How does Eshkon protect confidential product and architecture details?",
    answer:
      "We follow an 'NDA first. Details second.' standard. High-level context is enough for an initial discussion, and we prefer putting an NDA in place before reviewing proprietary codebases, customer data, or internal operations.",
  },
  {
    question: "What is the practical difference between Staff Augmentation, Dedicated Teams, and Delivery Pods?",
    answer:
      "With Staff Augmentation and Dedicated Teams, your internal engineering leaders retain backlog and day-to-day direction. With a Delivery Pod, Eshkon carries execution, coordination, and quality accountability inside an agreed delivery boundary.",
  },
  {
    question: "Which regions and time zones does Eshkon support?",
    answer:
      "Operating from Ahmedabad, India, Eshkon partners with teams across the United States, the United Kingdom, Europe, the United Arab Emirates, and India, structuring overlap windows and asynchronous workflows around your delivery rhythm.",
  },
  {
    question: "What happens immediately after we submit a project enquiry?",
    answer:
      "Your enquiry and optional Solution Brief are reviewed directly by a technical delivery lead—not passed through generic sales scripts. You receive confirmation immediately and a structured response outlining NDA readiness and recommended next steps.",
  },
] as const;

export function getServiceBySlug(slug: string): EshkonService | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

