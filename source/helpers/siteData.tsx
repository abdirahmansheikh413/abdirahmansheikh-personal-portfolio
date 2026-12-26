export type Project = {
  id: string;
  name: string;
  /** The everyday job it takes over, shown on the patch panel. */
  job: string;
  title: string;
  kind: "ai" | "web";
  role: string;
  /** Anything a visitor should know before believing the description. */
  note?: string;
  short: string;
  story: string;
  tools: string[];
  /** Drawn in signal lines where there is no screenshot to show. */
  word?: string;
  link?: { href: string; label: string };
  image?: { src: string; alt: string; width: number; height: number };
};

const projects: Project[] = [
  {
    id: "novmack",
    name: "NovMack USA",
    job: "Truck repairs and invoices",
    title: "Fleet management platform",
    kind: "web",
    role: "Full-stack",
    note: "In progress. Phase 1 is deployed with demo data and still being built.",
    short: "Vehicles, drivers, repairs and invoices in one place, with a phone portal for drivers.",
    story:
      "A platform for commercial trucking that covers vehicles, drivers, repairs, maintenance, invoices and expenses, with a phone portal where drivers log mileage and report issues. Row-level security keeps each company’s data separate, and duplicate invoices are caught on upload.",
    tools: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Playwright"],
    image: {
      src: "/_cdn/static/shot-novmack.jpg",
      alt: "NovMack USA home page: the headline Keep Your Fleet Moving above a blue and white semi-truck",
      width: 1262,
      height: 790,
    },
    link: { href: "https://novmack-usa.vercel.app", label: "Visit the live site" },
  },
  {
    id: "linkedin-engine",
    name: "LinkedIn Engine",
    job: "Sales outreach",
    title: "Replacing a per-seat SaaS vendor",
    kind: "ai",
    role: "Lead developer, full-stack",
    short: "An internal outreach platform that replaced a vendor charging for every sender.",
    story:
      "Led development of an internal outreach platform at North Star Signals that replaced HeyReach and eliminated its per-sender pricing. Built the authentication, relational schema, API routes, admin dashboard and lead-import workflows, shipped end to end through iterative QA with a dedicated tester. Now runs ten sender accounts in production.",
    tools: ["Next.js 14", "TypeScript", "Supabase", "Clerk Auth", "Tailwind"],
    word: "Outreach",
    link: { href: "https://northstarsignals.io/work/linkedin-engine", label: "Read the case study" },
  },
  {
    id: "luxe-decor",
    name: "Luxe Decor",
    job: "Event quotes and deposits",
    title: "Booking and deposit system",
    kind: "web",
    role: "Lead developer, full-stack",
    note: "Built and deployed. Not taking customer bookings yet.",
    short: "Instant quotes, a date calendar and online deposits for an event decor business.",
    story:
      "Website and booking system designed and deployed for a family event decor business. An instant quote calculator returns a price range with a line-item breakdown; an availability calendar blocks dates that are already booked; deposits are collected through Stripe Checkout; and a phone-friendly admin dashboard lets the owners change booking status, block dates and export to CSV. Quotes are recomputed server-side, so a price submitted by the browser is never trusted. Mobile Lighthouse: 90–98 performance and 100 accessibility across every public page, with reduced-motion support throughout.",
    tools: ["Next.js 14", "TypeScript", "Supabase", "Stripe", "Tailwind", "Vercel"],
    image: {
      src: "/_cdn/static/shot-luxe.jpg",
      alt: "Luxe Decor instant quote page: event type and guest count on the left, a priced estimate on the right",
      width: 1262,
      height: 790,
    },
    link: { href: "https://luxe-decor-zeta.vercel.app", label: "Visit the live site" },
  },
  {
    id: "partner-recap",
    name: "AI Partner Recap Generator",
    job: "Sponsor reports",
    title: "Season data in, slide deck out",
    kind: "ai",
    role: "Developer, AI",
    short: "Turns a sponsor’s season data into a recap, a renewal brief and a slide deck.",
    story:
      "Turns a sponsor’s season data into a recap, a renewal brief and a slide deck, then ranks which renewals need attention first. Python computes every number before the model sees it, and the AI response is checked against a fixed schema, so the model writes the prose but never does the math. All sample data is synthetic.",
    tools: ["Python", "Anthropic API", "Pydantic", "pandas"],
    image: {
      src: "/_cdn/static/shot-recap.jpg",
      alt: "AI Partner Recap Generator page with its sample data notice and totals for six synthetic partners",
      width: 1262,
      height: 790,
    },
    link: { href: "https://abdirahmansheikh413.github.io/partner-recap-generator/", label: "Visit the live site" },
  },
  {
    id: "telegram",
    name: "Telegram assistant",
    job: "Questions on the go",
    title: "n8n Telegram bot workflow",
    kind: "ai",
    role: "Developer, automation",
    short: "Remembers the conversation and searches the web before it answers.",
    story:
      "A Telegram assistant built in n8n: an AI agent on an OpenAI model that remembers the conversation and searches the web through SerpAPI before replying.",
    tools: ["n8n", "Telegram", "APIs"],
    image: {
      src: "/_cdn/static/telegram-workflow.png",
      alt: "n8n workflow: a Telegram trigger and chat action feed an AI Agent connected to an OpenAI chat model, memory and SerpAPI search, which replies with a Telegram message",
      width: 899,
      height: 337,
    },
  },
  {
    id: "recipe",
    name: "AI Recipe Tool",
    job: "What to cook tonight",
    title: "Meal suggestions via the OpenAI API",
    kind: "ai",
    role: "Developer, AI",
    short: "Type in your ingredients and get recipes that fit your diet.",
    story:
      "A Python tool that turns the ingredients you have on hand into recipe suggestions using the OpenAI API, with dietary filters for different needs.",
    tools: ["Python", "OpenAI API", "HTML/CSS"],
    word: "Recipes",
  },
];

export const siteData = {
  email: "abdirahmansheikh413@gmail.com",
  linkedin: "https://www.linkedin.com/in/abdirahman-sheikh-034185296/",
  github: "https://github.com/abdirahmansheikh413",
  handshake: "https://gsu.joinhandshake.com/profiles/cktnzv",
  resume: "/_cdn/static/Abdirahman_Sheikh_Resume.pdf",
  headshot: "/_cdn/static/headshot.jpg",
  storyPhotos: ["/_cdn/static/story-2015-a.jpg", "/_cdn/static/story-2015-b.jpg"],
  today: "/_cdn/static/today.jpg",
  projects,
  /** What a recruiter looks for in the first ten seconds. */
  glance: [
    ["Looking for", "Full-time roles and internships in cloud automation, solutions engineering, AI development or technical analysis"],
    ["Graduating", "August 2027, B.B.A. in Computer Information Systems, Georgia State University"],
    ["Working now", "Junior GTM Engineer at North Star Signals, promoted from intern"],
    ["Based in", "Atlanta, and open to relocation"],
  ],
  reasons: [
    {
      claim: "I ship things people use.",
      proof: "The LinkedIn Engine replaced a paid vendor at North Star Signals and runs ten sender accounts in production.",
      to: "/projects#linkedin-engine",
      label: "See the LinkedIn Engine",
    },
    {
      claim: "I check the work, including the AI’s.",
      proof: "In the Partner Recap Generator, Python computes every number and a fixed schema checks the model’s answer. The AI never does the math.",
      to: "/projects#partner-recap",
      label: "See the Recap Generator",
    },
    {
      claim: "I ask who a system leaves out.",
      proof: "I proctor exams for students who learn differently, and I learn differently too. It shapes how I build.",
      to: "/story",
      label: "Read my story",
    },
  ],
  approach: ["Problem", "Process", "System", "Data", "API", "Automation", "Agent", "Outcome"],
  focus: [
    ["Building", "A fleet management platform for commercial trucking: vehicles, drivers, repairs, maintenance and invoices. Phase 1 is deployed and still in progress."],
    ["Learning", "Cloud automation, agentic AI and tool calling. Next up: the Salesforce Administrator certification."],
    ["Looking for", "Work in cloud automation, AI and systems integration inside a real organization, graduating August 2027."],
  ],
  tools: ["Python", "SQL", "REST APIs", "n8n automation", "Salesforce", "HubSpot", "Power BI", "Tableau", "OpenAI API", "JavaScript", "MySQL", "Git"],
  toolkit: [
    {
      name: "AI and automation",
      items: [
        ["LLM integration: Anthropic and OpenAI APIs", "Partner Recap Generator, AI Recipe Tool"],
        ["n8n workflows", "Telegram assistant, North Star Signals"],
        ["REST APIs: Salesforce, HubSpot, Apollo, Clay", "North Star Signals"],
      ],
    },
    {
      name: "Software and data",
      items: [
        ["Python: pandas, Pydantic", "Partner Recap Generator"],
        ["Next.js and TypeScript", "NovMack USA, Luxe Decor, LinkedIn Engine"],
        ["PostgreSQL and Supabase", "NovMack USA, Luxe Decor, LinkedIn Engine"],
        ["Automated testing: Playwright, database tests", "NovMack USA"],
      ],
    },
  ],
  jobs: [
    {
      when: "Feb 2026 – Present",
      role: "Junior GTM Engineer",
      place: "North Star Signals, remote",
      points: [
        "Promoted from Junior GTM Engineer Intern",
        "Build AI-driven lead pipelines across Apollo, Clay, HubSpot and Salesforce via REST APIs",
        "Design and automate multi-step sales workflows in n8n, cutting manual effort",
        "Debug authentication and integration failures across SaaS tools",
      ],
    },
    {
      when: "Mar 2026 – Present",
      role: "Student Assistant",
      place: "Access & Accommodations Center, Georgia State University, Atlanta, GA",
      points: [
        "Support exam and testing accommodations for students with disabilities (proctoring, setup, materials)",
        "Handle sensitive student records, including disability and accommodation files, under FERPA and university data-privacy protocols",
        "Print, process and scan exam materials for return to professors",
      ],
    },
    {
      when: "Jun – Jul 2025",
      role: "IT Support Specialist",
      place: "AMH Taxes & Accounting, Clarkston, GA",
      points: [
        "Migrated secure tax records (2020–2024) with zero data loss, giving senior management instant access and ensuring IRS audit compliance",
        "Diagnosed and resolved software and hardware issues, improving daily operations",
        "Installed and configured a wireless printer network, reducing manual bottlenecks",
      ],
    },
  ],
};
