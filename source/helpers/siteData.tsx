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
  /** One line that makes someone want the rest. */
  hook: string;
  story: string;
  /** What it does, one point per line. */
  points: string[];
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
    hook: "A truck’s paperwork shouldn’t live in the glovebox.",
    story:
      "Fleet owners juggle repairs, invoices and mileage for every truck. NovMack USA keeps it all with the vehicle, and drivers report problems from their phone.",
    points: [
      "Covers vehicles, drivers, repairs, maintenance, invoices and expenses",
      "Drivers log mileage and report issues in a phone portal",
      "Row-level security keeps each company’s data separate",
      "Catches duplicate invoices on upload",
    ],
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
    hook: "The vendor charged for every sender. So we built our own.",
    story:
      "I led development of an internal outreach platform at North Star Signals. It replaced HeyReach, ended the per-sender pricing, and now runs ten sender accounts in production.",
    points: [
      "Built the authentication, relational schema and API routes",
      "Built the admin dashboard and lead-import workflows",
      "Shipped end to end through iterative QA with a dedicated tester",
    ],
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
    note: "Built and deployed. The business hasn’t launched yet.",
    short: "Instant quotes, a date calendar and online deposits for my family’s event decor startup.",
    hook: "From “how much?” to a price range in about a minute.",
    story:
      "My family is starting an event decor business. I designed and deployed the website and booking system it will run on.",
    points: [
      "Instant quotes with a line-item breakdown",
      "A calendar that blocks dates already booked",
      "Deposits collected through Stripe Checkout",
      "A phone-friendly dashboard where the owners change booking status, block dates and export to CSV",
      "Quotes are recomputed on the server, so a price sent by the browser is never trusted",
      "Mobile Lighthouse: 90–98 performance and 100 accessibility on every public page, with reduced-motion support",
    ],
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
    hook: "The AI writes the words. It never does the math.",
    story:
      "Give it a sponsor’s season data and it returns a recap, a renewal brief and a slide deck, then ranks which renewals need attention first.",
    points: [
      "Python computes every number before the model sees it",
      "Every AI response is checked against a fixed schema",
      "All sample data is synthetic",
    ],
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
    hook: "A chat assistant that remembers what you told it.",
    story:
      "I built this one in n8n. Message it on Telegram and it looks things up before it answers.",
    points: [
      "An AI agent on an OpenAI model",
      "Remembers the conversation",
      "Searches the web through SerpAPI before replying",
    ],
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
    hook: "Dinner, from whatever’s in the kitchen.",
    story:
      "Tell it the ingredients you have on hand and it suggests recipes.",
    points: [
      "A Python tool on the OpenAI API",
      "Dietary filters for different needs",
    ],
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
      proof: "The LinkedIn Engine replaced a paid vendor at North Star Signals. It runs ten sender accounts in production today.",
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
      label: "Read my story, it takes a minute",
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
