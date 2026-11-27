/* ==========================================================================
   INXSOUL PORTFOLIO — CENTRAL CONFIGURATION
   All editable copy, links, project metadata, Meta Ads offerings, and TODOs.
   Search for "TODO" in this file to customize any unconfigured details.
   ========================================================================== */

window.PORTFOLIO_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. OWNER & BRAND IDENTITY
  // --------------------------------------------------------------------------
  brand: "InxSoul",
  ownerName: "Maikash",
  location: "Kolkata, India",
  locationShort: "Kolkata, IN",
  timezone: "Asia/Kolkata",
  // TODO: Replace with your final live domain after deployment
  siteUrl: "https://inxsoul.dev",

  availability: {
    available: true,
    shortLabel: "Available for freelance & ad campaigns",
    contactLabel: "Available for web & Meta Ads projects, replies within 24 hours"
  },

  // --------------------------------------------------------------------------
  // 2. CONTACT & SOCIAL LINKS
  // --------------------------------------------------------------------------
  contact: {
    email: "Contact.Advertise@proton.me",
    formspreeEndpoint: "https://formspree.io/f/mbgobewl",
    telegram: "https://t.me/InxSoul",
    telegramHandle: "@InxSoul",
    instagram: "https://www.instagram.com/inxsoul1",
    instagramHandle: "@inxsoul1",
    facebook: "https://www.facebook.com/RealTalks0",
    facebookHandle: "facebook.com/RealTalks0",
    githubPersonal: "https://github.com/XAVRON-DEV",
    githubOrg: "https://github.com/stackotools",
    // TODO: Replace with a hosted PDF link (e.g. /assets/InxSoul-Resume.pdf or Google Drive link)
    resumeUrl: "TODO"
  },

  // --------------------------------------------------------------------------
  // 3. NAVIGATION
  // --------------------------------------------------------------------------
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" }
  ],

  // --------------------------------------------------------------------------
  // 4. HOME HERO & REAL STATS
  // --------------------------------------------------------------------------
  hero: {
    greeting: "Hi, I'm Maikash",
    tagline: "Full-stack developer & Meta Ads strategist.",
    supportingLine:
      "I build fast, mobile-first web products and run structured Facebook & Instagram ad campaigns—combining clean code, pixel tracking, and high-converting landing pages.",
    primaryCta: { label: "View Projects", href: "/projects" },
    secondaryCta: { label: "Contact Me", href: "/contact" }
  },

  // Only verified numbers grounded in your shipped repositories.
  // TODO: Add verified Meta Ads client/spend metrics once you are ready to publish them.
  stats: [
    { value: 3, suffix: "", label: "Shipped Web Products" },
    { value: 2, suffix: "", label: "Full-Stack MERN Apps" },
    { value: 15, suffix: "", label: "Browser Tools Built" }
    // { value: "TODO", suffix: "+", label: "Meta Ad Campaigns Managed" }, // TODO: Uncomment with real verified stats
  ],

  // --------------------------------------------------------------------------
  // 5. MARQUEE & SKILLS (Web Engineering + Meta Ads)
  // --------------------------------------------------------------------------
  marqueeItems: [
    "Meta Ads Manager",
    "Facebook & Instagram Ads",
    "Meta Pixel & Events",
    "Audience Targeting",
    "Creative Testing",
    "Funnel Landing Pages",
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Git & GitHub"
  ],

  skillGroups: [
    {
      title: "Frontend & Web",
      items: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "Vite", "Recharts"]
    },
    {
      title: "Backend & Tools",
      items: ["Node.js", "Express", "MongoDB", "Mongoose", "REST APIs", "JWT Auth", "Git", "GitHub", "Netlify", "Vercel"]
    },
    {
      title: "Meta Ads & Growth",
      items: [
        "Meta Ads Manager",
        "Facebook & Instagram Ads",
        "Meta Pixel & Event Setup",
        "Custom & Lookalike Audiences",
        "Creative & Copy Testing",
        "Lead & Funnel Landing Pages"
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 6. META ADS MANAGEMENT CAPABILITIES (No invented ROAS/spend claims)
  // --------------------------------------------------------------------------
  metaAds: {
    eyebrow: "Paid Social · Meta Ads Management",
    heading: "Performance-minded Meta Ads paired with fast landing pages",
    intro:
      "Most campaigns leak budget because the ad promise and the landing page don't match—or tracking isn't verified. Because I handle both Meta Ads Manager and front-end development, your creatives, targeting, pixel events, and landing experience work together cleanly.",
    pillars: [
      {
        number: "01",
        title: "Campaign Structure & Testing",
        desc: "Clean campaign setup for lead generation, traffic, or sales objectives with structured ad-set splits for creative hooks, headlines, and placements."
      },
      {
        number: "02",
        title: "Audience & Retargeting Setup",
        desc: "Layered interest targeting alongside Custom Audiences (page visitors, video viewers, Instagram engagers) and Lookalike audiences where data supports them."
      },
      {
        number: "03",
        title: "Meta Pixel & Event Verification",
        desc: "Proper installation and testing of Meta Pixel events (PageView, Lead, Contact, Purchase) so Meta's algorithm optimizes on real user actions."
      },
      {
        number: "04",
        title: "Dedicated Ad Landing Pages",
        desc: "Custom, fast-loading mobile landing pages tailored to your ad creative—eliminating slow templates and boosting form or WhatsApp/Telegram conversions."
      }
    ],
    // TODO: Replace this invite note with verified Meta Ads campaign case studies (objective, creative format, verified results)
    caseStudyTodoNote:
      "Looking for Meta Ads campaign setups, creative structures, or funnel walkthroughs? Message me directly on Telegram (@InxSoul) to review relevant examples for your business."
  },

  // --------------------------------------------------------------------------
  // 7. SELECTED WEB PROJECTS (Researched directly from repos & live apps)
  // --------------------------------------------------------------------------
  projects: [
    {
      number: "01",
      slug: "queryhub",
      title: "QueryHub",
      subtitle: "Full-Stack Community Q&A Platform",
      oneLiner:
        "A collaborative Q&A web app where users ask questions across 12 topics, post answers, vote on helpful responses, bookmark threads, and follow contributors.",
      liveUrl: "https://qaskio.netlify.app",
      repoUrl: "https://github.com/stackotools/QueryHub",
      caseStudyUrl: "/projects/queryhub",
      image: "/assets/img/queryhub.webp",
      imageAlt:
        "QueryHub web app landing view showing Ask Anything Know Everything headline and floating question preview cards",
      imageWidth: 1008,
      imageHeight: 630,
      tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      liveNote:
        "Public landing page is open; creating, voting, and browsing the main feed require signing in.",
      overview:
        "QueryHub is a full-stack community question-and-answer platform built with React on the frontend and an Express/MongoDB REST API on the backend. Designed so learners and developers can organize discussions cleanly by category and tag, it brings together structured threads, voting, user profiles, notifications, and moderation in one application.",
      problem:
        "Chat groups and social feeds bury useful answers quickly. People asking technical or study questions need a dedicated place where answers stay searchable, community upvotes highlight the most helpful response, and contributors can build a public profile around what they know.",
      features: [
        "JWT authentication with hashed passwords, profile editing, and protected user routes",
        "Question creation across 12 topic categories with lowercase normalized tags and optional anonymous posting",
        "Nested answers, comment threads, upvote/downvote scoring, and Best Answer marking by the question author",
        "Search, trending tags, category filters, and sorting by newest, oldest, most viewed, most answered, or top score",
        "Following system with a personalized feed, question bookmarks, and auto-expiring 7-day in-app notifications",
        "Protected admin dashboard with platform stats, user ban/unban controls, and question/answer moderation"
      ],
      techStack: [
        { group: "Frontend", items: ["React 19", "React Router v7", "Tailwind CSS", "Axios", "React Hot Toast"] },
        { group: "Backend", items: ["Node.js", "Express 4", "MongoDB", "Mongoose 7", "JWT", "bcryptjs"] },
        { group: "Security & Hosting", items: ["Helmet", "Express Rate Limit", "Netlify (Frontend)", "Render (API)"] }
      ],
      challengeTitle: "Preventing vote race conditions and slow feed sorting",
      challengeDetail:
        "Computing upvote scores from raw user arrays on every feed request slows down sorting and risks race conditions on rapid clicks. This is solved in the Question and Answer schemas and routes using atomic MongoDB $addToSet, $pull, and $inc updates paired with persistent indexed score, upvotesCount, and downvotesCount fields—keeping feed sorting fast at the database level. On startup, the backend also checks MongoDB Atlas SRV DNS resolution and falls back to public DNS (8.8.8.8 / 1.1.1.1) when ISP resolvers return ENOTFOUND.",
      learned: [
        "Modeling atomic vote transitions and persistent counters in MongoDB rather than computing scores in memory",
        "Splitting 18 React Router pages with React.lazy and Suspense to keep initial JavaScript bundles smaller",
        "Layering Helmet headers and separate rate limits for general API traffic versus login and signup endpoints"
      ],
      nextSlug: "webtools"
    },
    {
      number: "02",
      slug: "webtools",
      title: "Web Tools",
      subtitle: "Browser-Based Utility Suite (StackoTools)",
      oneLiner:
        "A fast, zero-signup collection of 15 browser utilities—covering PDF conversion, image compression, QR codes, text analysis, and direct WebRTC file sharing.",
      liveUrl: "https://stackotools.github.io/webtools/",
      repoUrl: "https://github.com/stackotools/webtools",
      caseStudyUrl: "/projects/webtools",
      image: "/assets/img/webtools.webp",
      imageAlt:
        "StackoTools Web Tools homepage showing tool search bar, popular tool chips, and featured utility cards",
      imageWidth: 1008,
      imageHeight: 630,
      tags: ["HTML5", "CSS3", "JavaScript", "WebRTC", "pdf-lib"],
      liveNote: "Static web app hosted on GitHub Pages—all tools run directly in the browser.",
      overview:
        "Web Tools (published under StackoTools) is a multi-page static utility portal built so anyone can handle quick file conversions, text checks, and developer tasks without installing software or creating an account. Every tool runs client-side inside the browser using vanilla JavaScript and targeted browser libraries.",
      problem:
        "Everyday tasks like turning images into a PDF, resizing a photo, counting words, converting CSV to JSON, or sending a file between two devices often force users onto ad-heavy sites that upload private files to unknown servers.",
      features: [
        "15 standalone client-side tools organized across 6 category hubs (PDF, Image, Text, Calculators, Converters, Developer Tools)",
        "Instant directory search and live card filtering across the tool catalog without page reloads",
        "Browser-side PDF tools: Image to PDF, Text to PDF, Word (DOC/DOCX) to PDF via Mammoth + pdf-lib, and PDF to JPG ZIP export via pdf.js + JSZip",
        "Direct peer-to-peer browser file transfer powered by PeerJS (WebRTC) with peer ID sharing and live progress bar",
        "Interactive Image Resizer, Image Compressor, QR Code Generator (custom size & color download), Password Generator, Word Counter with keyword density, Unit Converter, Color Picker, and CSV to JSON converter"
      ],
      techStack: [
        { group: "Core Web", items: ["HTML5", "CSS3", "Vanilla JavaScript", "Tailwind CSS (CDN)", "Font Awesome"] },
        { group: "Browser Libraries", items: ["PeerJS (WebRTC)", "pdf-lib", "pdf.js", "Mammoth.js", "JSZip", "FileSaver.js", "QRCode.js"] },
        { group: "Hosting", items: ["GitHub Pages"] }
      ],
      challengeTitle: "Keeping heavy file workflows 100% client-side",
      challengeDetail:
        "Handling Word-to-PDF conversion, multi-page PDF rasterization, image resizing, and cross-device file sharing without a backend server meant choosing libraries that operate cleanly on browser Blobs, Canvas, and WebRTC data channels. Combining Mammoth.js for DOCX extraction, pdf-lib and pdf.js for PDF reading/writing, and PeerJS for direct peer data streams keeps files on the user's device and eliminates server storage.",
      learned: [
        "Working with browser Blob APIs, FileReader, Canvas image compression, and WebRTC peer connections",
        "Structuring a static multi-page tool directory with instant search and responsive mobile drawer navigation",
        "Spotting UI polish details during real QA (for instance, keeping password strength meters aligned with generator rules)"
      ],
      nextSlug: "ai-finance-manager"
    },
    {
      number: "03",
      slug: "ai-finance-manager",
      title: "AI Finance Manager",
      subtitle: "Smart Expense Tracker & Bank Statement Analyzer",
      oneLiner:
        "A full-stack personal finance app for Indian users that parses CSV, Excel, and PhonePe/UPI PDF statements, auto-categorizes expenses, and delivers AI insights.",
      liveUrl: "https://financeai-stack.onrender.com/",
      wakeUpNote: "May take a few seconds to wake up",
      repoUrl: "https://github.com/stackotools/ai-finance-manager",
      caseStudyUrl: "/projects/ai-finance-manager",
      image: "/assets/img/ai-finance-manager.webp",
      imageAlt:
        "AI Finance Manager landing page highlighting AI-powered expense categorization and personal finance controls",
      imageWidth: 1008,
      imageHeight: 630,
      tags: ["React", "Vite", "Node.js", "MongoDB", "Gemini AI"],
      liveNote:
        "Hosted on Render's free tier (first visit may take 30–60 seconds to wake up). The main dashboard is behind user login.",
      overview:
        "AI Finance Manager (FinanceAI) is a full-stack personal finance platform tailored around Indian currency (₹ INR) and Indian banking workflows. Users can log daily income and expenses or upload raw bank and UPI statements, review parsed rows before saving, track category budgets, forecast next month's spending, and ask natural-language questions about their own data.",
      problem:
        "Manually typing dozens of monthly UPI and bank transactions into a spreadsheet takes too much effort, and generic finance apps often fail to read Indian bank export formats or PhonePe/UPI PDF statements reliably.",
      features: [
        "4-step Bank Statement Importer (Upload → Map Columns → Preview → Import) supporting CSV, XLS/XLSX, and PDF files",
        "Custom PDF & UPI parsers handling standard bank tables plus PhonePe/UPI PDF statement layouts and Indian date formats",
        "Hybrid auto-categorization that strips UPI/IMPS/NEFT prefixes, checks custom/default keyword rules first, and falls back to Google Gemini AI",
        "Interactive React dashboard with Recharts category pie and monthly cashflow bar charts, plus 50/30/20 Needs/Wants/Savings budget guidance",
        "Next-month expense forecasting built on a 3–6 month Weighted Moving Average (WMA) model with confidence badges",
        "Floating AI chat assistant supporting English and Hinglish queries with a deterministic rule-based fallback over the user's real transactions"
      ],
      techStack: [
        { group: "Frontend", items: ["React 18", "Vite 5", "Tailwind CSS v4", "React Router v6", "Recharts", "Lucide React"] },
        { group: "Backend & Parsers", items: ["Node.js", "Express 4", "MongoDB", "Mongoose 8", "Multer", "PapaParse", "SheetJS (xlsx)", "pdf-parse"] },
        { group: "AI & Security", items: ["Google Gemini SDK", "Anthropic SDK (fallback)", "Rule-Based Engine", "JWT", "Helmet", "Express Rate Limit"] }
      ],
      challengeTitle: "Parsing messy bank/UPI PDFs and preventing AI single points of failure",
      challengeDetail:
        "Indian bank exports vary widely in column headers, date formats (DD/MM/YYYY vs Excel serial numbers), and multi-line PhonePe PDF blocks. In statementParser.js, a multi-strategy parser tries specialized UPI horizontal/block extraction before falling back to line-stitched bank table parsing—then lets users verify column mapping in a preview step before saving. For AI insights and chat, aiService.js and chatService.js fall back cleanly from Gemini to deterministic rule-based analytics (supporting English and Hinglish) so users still get accurate numbers even if an API key is unavailable.",
      learned: [
        "Building defensive multi-format file parsers (CSV, XLSX, PDF) with explicit preview and error reporting for invalid rows",
        "Combining rule-based keyword matching with LLM classification to cut unnecessary AI calls on predictable merchants",
        "Serving a Vite React production build directly from Express behind Helmet, CORS normalization, and tiered API rate limiters"
      ],
      nextSlug: "queryhub"
    }
  ],

  // --------------------------------------------------------------------------
  // 8. SERVICES (Meta Ads + Web Development — pricing marked ₹TODO)
  // --------------------------------------------------------------------------
  services: [
    {
      number: "01",
      title: "Meta Ads Management (FB & IG)",
      shortDesc:
        "End-to-end Facebook & Instagram ad management—campaign structure, audience targeting, creative testing, Meta Pixel setup, and ongoing optimization.",
      price: "Starting at ₹TODO",
      deliverables: [
        "Campaign setup in Meta Ads Manager aligned to leads, messages, or conversions",
        "Audience research, retargeting pools, and creative A/B testing structure",
        "Meta Pixel event verification and clear weekly performance summaries"
      ]
    },
    {
      number: "02",
      title: "Landing Pages & Business Websites",
      shortDesc:
        "Fast, mobile-first websites and dedicated ad landing pages built to convert clicks from Meta Ads and organic search into real inquiries.",
      price: "Starting at ₹TODO",
      deliverables: [
        "Responsive layout tested across phones, tablets, and desktops",
        "Clean semantic HTML, on-page SEO metadata, and fast assets",
        "Contact form, Telegram/Instagram routing, and pixel event integration"
      ]
    },
    {
      number: "03",
      title: "Full-Stack Web Applications",
      shortDesc:
        "End-to-end React, Node.js, and MongoDB web apps with authentication, clean REST APIs, dashboards, and role-based workflows.",
      price: "Starting at ₹TODO",
      deliverables: [
        "React frontend with modular components and responsive states",
        "Express & MongoDB backend with JWT authentication and rate limiting",
        "Data visualization, file/statement parsing, or AI API integration"
      ]
    },
    {
      number: "04",
      title: "Custom Web Tools & Redesigns",
      shortDesc:
        "Interactive browser calculators, converters, generators, or modernizing dated sites for better mobile usability and speed.",
      price: "Starting at ₹TODO",
      deliverables: [
        "Zero-login client-side utilities or full layout/performance audit",
        "Asset optimization, accessibility fixes, and semantic markup",
        "Refined typography, spacing, and moderate motion polish"
      ]
    }
  ],

  processSteps: [
    {
      step: "01",
      title: "Discovery",
      desc: "We align on your offer, target audience, core goals (web build, Meta Ads, or both), and timeline in plain language."
    },
    {
      step: "02",
      title: "Strategy & Design",
      desc: "Mapping the page hierarchy, ad angles, pixel events, and mobile-first user flow before execution begins."
    },
    {
      step: "03",
      title: "Build & Launch",
      desc: "Clean development and/or Meta Ads Manager setup with verified tracking, responsive QA, and smooth deployment."
    },
    {
      step: "04",
      title: "Monitor & Iterate",
      desc: "Reviewing real user behavior and campaign data to refine creatives, tighten targeting, and improve conversions."
    }
  ],

  whyWorkWithMe: [
    {
      title: "Code + Ads together",
      desc: "I don't just run ads or just write code—I connect fast landing pages, pixel tracking, and Meta campaigns into one flow."
    },
    {
      title: "Fast replies",
      desc: "Direct communication on Telegram or email without agency layers—questions get answered within 24 hours."
    },
    {
      title: "Mobile-first",
      desc: "Most Meta Ads clicks happen on phones. Every landing page and web product is built and tested for mobile screens first."
    },
    {
      title: "Honest reporting",
      desc: "Plain-English updates on what's working, what's being tested, and zero inflated vanity claims."
    }
  ],

  // --------------------------------------------------------------------------
  // 9. ABOUT PAGE (Keep TODO placeholders clearly marked)
  // --------------------------------------------------------------------------
  about: {
    teaser:
      "I'm Maikash, a full-stack developer and Meta Ads practitioner based in Kolkata, India, building under the name InxSoul. By combining clean web engineering with Facebook & Instagram ad management, I help products both get built properly and reach the right audience.",
    intro:
      "I'm Maikash—a full-stack web developer and Meta Ads specialist based in Kolkata, India, working under the alias InxSoul. I enjoy building practical products from scratch and helping businesses turn traffic into real leads.",
    whatIBuild:
      "On the engineering side (visible across github.com/stackotools and github.com/XAVRON-DEV), I've shipped MERN applications like QueryHub and AI Finance Manager alongside zero-signup client-side utilities in Web Tools. On the growth side, I manage Meta Ads (Facebook & Instagram)—setting up campaigns, testing creatives and audiences, configuring Meta Pixel events, and pairing ads with fast mobile landing pages.",
    // TODO: Replace with what you are actively learning right now
    currentlyLearning:
      "TODO: Add the technologies, ad-tracking setups (e.g. Conversions API), or frameworks you are currently focused on learning.",
    // TODO: Replace placeholder timeline items with your real milestones & dates
    timeline: [
      {
        period: "TODO (Year)",
        title: "TODO: Add web development or Meta Ads milestone",
        detail: "TODO: Describe what you built or managed during this stage."
      },
      {
        period: "TODO (Year)",
        title: "TODO: Add key project or campaign milestone",
        detail: "TODO: Describe key skills, stacks, or client niches worked on."
      },
      {
        period: "Present",
        title: "Full-stack web development & Meta Ads management",
        detail:
          "Building React, Node.js, and MongoDB web products while managing Meta Ads campaigns and conversion-focused landing pages from Kolkata."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 10. FOOTER
  // --------------------------------------------------------------------------
  footer: {
    credit: "Designed & built by InxSoul"
  }
};
