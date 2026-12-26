export type Project = {
  id: string;
  name: string;
  /** The everyday job it takes over, shown on the patch panel. */
  job: string;
  what: string;
  status: string;
  short: string;
  story: string;
  tools: string;
  link?: { href: string; label: string };
  image?: { src: string; alt: string; width: number; height: number };
};

const projects: Project[] = [
  {
    id: "novmack",
    name: "NovMack USA",
    job: "Truck repairs and invoices",
    what: "Fleet management platform",
    status: "In progress. Phase 1 is live with demo data.",
    short: "Vehicles, drivers, repairs and invoices in one place, with a phone portal for drivers.",
    story:
      "A platform for trucking companies that covers vehicles, drivers, repairs, maintenance, invoices and expenses. Drivers log mileage and report problems from their phone. Each company’s data is kept separate in the database, and duplicate invoices are caught when they’re uploaded.",
    tools: "Next.js, TypeScript, Supabase, PostgreSQL, Playwright",
    link: { href: "https://novmack-usa.vercel.app", label: "Visit NovMack USA" },
  },
  {
    id: "linkedin-engine",
    name: "LinkedIn Engine",
    job: "Sales outreach",
    what: "Outreach platform for North Star Signals",
    status: "In use. I led development.",
    short: "An internal outreach platform that replaced a tool charging for every sender.",
    story:
      "An internal platform that replaced HeyReach and its per-sender pricing. I built the sign-in, database, API routes, admin dashboard and lead imports, then worked through testing with a dedicated tester. It runs ten sender accounts in production.",
    tools: "Next.js, TypeScript, Supabase, Clerk, Tailwind",
    link: {
      href: "https://northstarsignals.io/work/linkedin-engine",
      label: "Read the case study",
    },
  },
  {
    id: "luxe-decor",
    name: "Luxe Decor",
    job: "Event quotes and deposits",
    what: "Booking and deposit system",
    status: "Built and deployed. Not taking customer bookings yet.",
    short: "Instant quotes, a date calendar and online deposits for an event decor business.",
    story:
      "A website and booking system for a family event decor business. Visitors get a price range with a line-by-line breakdown, booked dates are blocked, and deposits go through Stripe. Every quote is worked out again on the server, so a price changed in the browser is never trusted.",
    tools: "Next.js, TypeScript, Supabase, Stripe, Tailwind",
    link: { href: "https://luxe-decor-zeta.vercel.app", label: "Visit Luxe Decor" },
  },
  {
    id: "partner-recap",
    name: "Partner Recap Generator",
    job: "Sponsor reports",
    what: "Season data in, slide deck out",
    status: "Live demo with made-up data",
    short: "Turns a sponsor’s season data into a recap, a renewal brief and a slide deck.",
    story:
      "Turns a sponsor’s season data into a recap, a renewal brief and a slide deck, then ranks which renewals need attention first. Python works out every number before the AI sees it, so the AI writes the words and never does the math.",
    tools: "Python, Anthropic API, Pydantic, pandas",
    link: {
      href: "https://abdirahmansheikh413.github.io/partner-recap-generator/",
      label: "Try the demo",
    },
  },
  {
    id: "telegram",
    name: "Telegram assistant",
    job: "Questions on the go",
    what: "AI assistant built in n8n",
    status: "Built",
    short: "Remembers the conversation and searches the web before it answers.",
    story:
      "An assistant that lives in Telegram. It remembers the conversation and searches the web before it replies.",
    tools: "n8n, OpenAI, Telegram, SerpAPI",
    image: {
      src: "/_cdn/static/telegram-workflow.png",
      alt: "The n8n workflow: a Telegram message goes to an AI agent connected to an OpenAI model, memory and web search, which sends a reply back to Telegram",
      width: 899,
      height: 337,
    },
  },
  {
    id: "recipe",
    name: "AI Recipe Tool",
    job: "What to cook tonight",
    what: "Meal ideas from what you have",
    status: "Built",
    short: "Type in your ingredients and get recipes that fit your diet.",
    story:
      "Turns the ingredients you already have into recipe ideas, with filters for different diets.",
    tools: "Python, OpenAI API, HTML and CSS",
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
  now: [
    ["Building", "NovMack USA, a fleet management platform for trucking companies."],
    ["Learning", "Cloud automation, AI agents and tool calling. The Salesforce Administrator certification is next."],
    ["Looking for", "Full-time roles and internships in cloud automation, AI, solutions engineering or technical analysis."],
  ],
  jobs: [
    {
      when: "Feb 2026 – now",
      role: "Junior GTM Engineer",
      place: "North Star Signals, remote",
      points: [
        "Promoted from Junior GTM Engineer Intern.",
        "Build AI-driven lead pipelines across Apollo, Clay, HubSpot and Salesforce through REST APIs.",
        "Automate multi-step sales workflows in n8n, and debug sign-in and integration failures between tools.",
      ],
    },
    {
      when: "Mar 2026 – now",
      role: "Student Assistant",
      place: "Access & Accommodations Center, Georgia State University",
      points: [
        "Proctor exams for students with accommodations, and prepare, scan and return the materials.",
        "Handle sensitive student records under FERPA and university privacy rules.",
      ],
    },
    {
      when: "Jun – Jul 2025",
      role: "IT Support Specialist",
      place: "AMH Taxes & Accounting, Clarkston, GA",
      points: [
        "Moved five years of secure tax records (2020–2024) with zero data loss.",
        "Fixed hardware and software problems and set up a wireless printer network.",
      ],
    },
  ],
  toolkit: [
    ["Automation", "n8n, REST APIs, Salesforce, HubSpot, Apollo, Clay"],
    ["AI", "Anthropic and OpenAI APIs, structured output"],
    ["Software", "Python, TypeScript, Next.js, PostgreSQL, Supabase, Playwright"],
    ["Also used", "MySQL, Power BI, Tableau, PowerApps, WordPress, Microsoft 365"],
  ],
};
