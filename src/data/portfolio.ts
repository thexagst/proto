export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  slug: string;
  year: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  impact: string;
  role: string;
  stack: string[];
  liveUrl?: string;
  liveLinks?: { label: string; url: string }[];
  repoUrl?: string;
  teamName?: string;
  teamUrl?: string;
  problem: string;
  architecture: string[];
  outcomes: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const portfolioData = {
  profile: {
    name: "Duma Augusto Ardheta",
    handle: "Duma Augusto Ardheta",
    role: "Full Stack Developer",
    location: "Semarang, Indonesia",
    availability: "Open for projects & collaborations",
    headline: "Hi, I'm Duma Augusto Ardheta. I build clean, reliable web apps from front to back.",
    bio: "Based in Semarang, Indonesia, with 5 years of experience in full stack web development. Driven by curiosity about how clean interfaces connect with servers and databases, I build practical, maintainable web applications end-to-end — specializing in Laravel, CodeIgniter 4, and modern Next.js.",
    email: "duma.augusto.a@gmail.com",
    phone: "+62 899 397 3427",
    whatsappUrl: "https://wa.me/628993973427",
    resumeUrl: "#contact",
    socials: {
      linkedin: "https://www.linkedin.com/in/duma-augusto-1a809b373/",
      x: "https://x.com/username",
    },
  },

  pillars: [
    {
      label: "01 / Frontend",
      title: "Clean, Comfortable UI",
      description:
        "I care about interfaces that feel calm, responsive on both phone and desktop, and snappy every time you click.",
    },
    {
      label: "02 / Backend",
      title: "Laravel, CI4 & Solid APIs",
      description:
        "Experienced in building structured backends, REST APIs, auth flows, and clean database schemas with Laravel, CodeIgniter 4, and Node.js.",
    },
    {
      label: "03 / Process",
      title: "From Idea to Production",
      description:
        "I enjoy the whole journey — shaping features, writing readable code that's easy to maintain, and shipping smoothly to live servers.",
    },
  ],

  experiences: [
    {
      period: "2025 — Present",
      role: "Full Stack Developer",
      company: "Kiosgames & DigitalKios",
      location: "Remote",
      summary:
        "Building and maintaining web features, checkout flows, and marketplace systems using CodeIgniter 4 for Kiosgames (kiosgames.com/a/kiosgames) and DigitalKios (digitalkios.com).",
      highlights: [
        "Built Kiosgames' login-free instant checkout flow where buyers pick an item, enter their Roblox username, and pay directly, alongside DigitalKios' Google OAuth login where users can also list and sell items, boosting services, and accounts.",
        "Integrated Duitku and Tazapay payment gateways with automated callback verification and Discord webhook notifications for real-time order alerts.",
        "Developed responsive storefront, seller, and admin interfaces for managing stock, orders, and fulfillment.",
      ],
      stack: ["CodeIgniter 4", "PHP", "MySQL", "Google OAuth", "Duitku", "Tazapay", "Discord Webhook"],
    },
    {
      period: "2022 — Present",
      role: "Project Manager",
      company: "PT Antar Jemput Pickme",
      location: "Semarang",
      summary:
        "Leading product delivery, sprint planning, and technical execution for an app-based school shuttle platform where parents can monitor student pickups and drop-offs in real time.",
      highlights: [
        "Coordinate cross-functional product development for parent monitoring, driver workflows, and school shuttle scheduling from planning to release.",
        "Oversaw and implemented Xendit payment gateway integration for subscription billing, invoicing, and automated webhook reconciliation.",
        "Guide backend architecture and API standards across Laravel, CodeIgniter 4, and PostgreSQL to keep daily tracking and shuttle operations reliable.",
      ],
      stack: ["Project Management", "Laravel", "CodeIgniter 4", "PostgreSQL", "Xendit", "REST API"],
    },
    {
      period: "2020 — 2022",
      role: "Backend Developer",
      company: "PT Peanut Butter Creative",
      location: "Semarang",
      summary:
        "Built and maintained server-side systems, APIs, and database architectures for client web applications in a creative agency.",
      highlights: [
        "Developed backend services, custom CMS platforms, and REST APIs using CodeIgniter 3, Laravel, and Native PHP.",
        "Designed relational MySQL database schemas, authentication flows, and third-party API integrations.",
        "Collaborated closely with frontend developers and designers to ship reliable client projects on schedule.",
      ],
      stack: ["CodeIgniter 3", "Laravel", "PHP", "MySQL", "REST API"],
    },
  ] as ExperienceItem[],

  projects: [
    {
      slug: "digitalkios",
      year: "2026",
      title: "Kiosgames / DigitalKios — Game Items, Boosting & Account Marketplace",
      category: "CodeIgniter 4 Commerce",
      tagline: "Dual-flow gaming commerce: login-free Roblox checkout on Kiosgames plus Google-authenticated selling on DigitalKios.",
      description:
        "A unified gaming commerce platform built with CodeIgniter 4 powering Kiosgames (kiosgames.com/a/kiosgames) and DigitalKios (digitalkios.com). Kiosgames offers instant, login-free checkout (pick an item, enter your Roblox username, pay directly), while DigitalKios adds Google Sign-In so users can also list and sell game items, boosting services, and accounts.",
      impact: "kiosgames.com & digitalkios.com",
      role: "Full Stack Developer",
      stack: ["CodeIgniter 4", "PHP", "MySQL", "Google OAuth", "Duitku", "Tazapay", "Discord Webhook"],
      liveLinks: [
        { label: "Kiosgames", url: "https://kiosgames.com/a/kiosgames" },
        { label: "DigitalKios", url: "https://digitalkios.com" },
      ],
      problem:
        "Buyers wanted frictionless purchases without forced sign-ups, while independent sellers needed an easy way to sign in and sell their own game items, boosting services, and accounts on the same platform.",
      architecture: [
        "Kiosgames login-free guest checkout in CodeIgniter 4: pick a Roblox item, enter username, and pay straight away without creating an account.",
        "DigitalKios marketplace flow with Google OAuth login, allowing verified users to open listings and sell game items, boosting (joki) services, and accounts.",
        "Duitku and Tazapay payment gateway integrations with automated callback verification and Discord webhook alerts for new orders.",
      ],
      outcomes: [
        "Combined frictionless guest purchases on Kiosgames with Google-authenticated seller capabilities on DigitalKios in one CodeIgniter 4 platform.",
        "Simplified daily order fulfillment and seller monitoring with instant Discord notifications and automated payment callbacks.",
      ],
    },
    {
      slug: "la-hair-studio-pos",
      year: "2026",
      title: "La Hair Studio — Salon Point of Sale (POS) System",
      category: "POS & Business System",
      tagline: "Custom Point of Sale application tailored for salon services, cashier workflows, and daily reporting.",
      description:
        "A web-based Point of Sale (POS) system built with CodeIgniter 4 for La Hair Studio to handle cashier transactions, service menus, stylist assignments, and daily sales recaps smoothly.",
      impact: "Daily Salon Operations",
      role: "Full Stack Developer",
      stack: ["CodeIgniter 4", "PHP", "MySQL", "JavaScript", "Tailwind CSS"],
      problem:
        "Manual transaction recording at the cashier slowed down checkout during busy salon hours and made end-of-day revenue recaps prone to calculation errors.",
      architecture: [
        "Fast cashier interface for selecting hair treatments, add-on products, discounts, and payment methods.",
        "Structured database schema linking transactions, services, stylists, and daily cash closing reports.",
        "Role-based access separating front-desk cashiers from owner-level financial summaries.",
      ],
      outcomes: [
        "Made checkout noticeably faster and cleaner for front-desk staff during peak hours.",
        "Gave the studio owner clear, ready-to-read daily and monthly sales reports without manual tallying.",
      ],
    },
    {
      slug: "bpbd-disaster-api-integration",
      year: "2026",
      title: "BPBD Provinsi Jawa Tengah — Disaster Tracking API Integration",
      category: "API Integration",
      tagline: "API integration fetching live earthquake, flood, and landslide tracking data for BPBD Provinsi Jateng.",
      description:
        "A focused backend and web integration project for BPBD Provinsi Jawa Tengah (Central Java Regional Disaster Management Agency) to fetch, normalize, and display disaster tracking data — covering earthquakes, floods, and landslides — from external monitoring APIs.",
      impact: "Live Disaster Data Feed",
      role: "Web Developer",
      stack: ["PHP", "REST API", "JSON", "JavaScript"],
      problem:
        "BPBD Provinsi Jawa Tengah needed disaster tracking updates — specifically earthquake, flood, and landslide alerts — pulled reliably from an external tracking system without manual data re-entry.",
      architecture: [
        "REST API client integration to fetch real-time earthquake, flood, and landslide feeds cleanly.",
        "Response parsing, error handling, and data formatting so disaster records display consistently.",
        "Lightweight caching/fallback handling to keep the web view responsive even if the upstream API slows down.",
      ],
      outcomes: [
        "Automated delivery of earthquake, flood, and landslide tracking data into BPBD Provinsi Jateng's web interface.",
        "Removed the need to copy or update incident data manually from external sources.",
      ],
    },
    {
      slug: "glory-mitra-prima-invoicing",
      year: "2024",
      title: "PT. Glory Mitra Prima — Web Invoicing System",
      category: "Billing & Invoicing",
      tagline: "Custom invoicing system to manage client billing, invoice generation, and payment tracking.",
      description:
        "A dedicated web-based invoicing application built for PT. Glory Mitra Prima to streamline invoice creation, client billing records, payment status tracking, and print-ready invoice documents.",
      impact: "Streamlined Company Billing",
      role: "Full Stack Developer",
      stack: ["Laravel", "PHP", "PostgreSQL", "JavaScript", "Tailwind CSS"],
      problem:
        "Creating and tracking invoices manually across spreadsheets made numbering, tax/subtotal calculations, and payment follow-ups time-consuming and error-prone.",
      architecture: [
        "Automated invoice numbering, line-item calculation, and status tracking (unpaid, partial, paid).",
        "Client and item management module paired with clean, print-ready PDF invoice generation.",
        "Searchable invoice archive and summary reports for finance and administration teams.",
      ],
      outcomes: [
        "Made invoice creation faster and more consistent with fewer calculation or numbering mistakes.",
        "Gave the team one central place to track outstanding bills and completed payments.",
      ],
    },
    {
      slug: "sharp-electronics-lucky-draw",
      year: "2023",
      title: "PT Sharp Electronics Indonesia — Purchase Lucky Draw System",
      category: "Promo & Raffle Platform",
      tagline: "Promotional lucky draw web system where product purchases earn raffle entries for randomized prize draws.",
      description:
        "A promotional lucky draw platform built for PT Sharp Electronics Indonesia, allowing customers who purchase eligible products to receive raffle entries and randomly drawing prize winners transparently.",
      impact: "Automated & Fair Prize Draw",
      role: "Full Stack Developer",
      stack: ["CodeIgniter 4", "PHP", "MySQL", "JavaScript", "REST API"],
      problem:
        "Managing promotional raffle entries from product purchases manually made validation slow and risked duplicate or invalid tickets during winner selection.",
      architecture: [
        "Customer purchase registration and verification flow that automatically issues unique raffle entries.",
        "Randomized winner draw engine designed for live promotional events with duplicate-winner prevention.",
        "Admin management dashboard to verify participant entries, manage prize tiers, and export winner lists.",
      ],
      outcomes: [
        "Delivered a transparent, smooth random winner drawing experience for promotional campaigns.",
        "Reduced manual effort in validating purchase receipts and organizing participant data.",
      ],
    },
    {
      slug: "ntmc-korlantas-polri-assistance",
      year: "2021",
      title: "NTMC Korlantas Polri — Traffic Assistance & Reporting System",
      category: "Public Service System",
      tagline: "Support and reporting system for traffic violation (tilang) assistance and public incident reports.",
      description:
        "A web-based support and reporting system built with Native PHP alongside the Dhecyber team for NTMC (National Traffic Management Center) Korlantas Polri, handling traffic ticket (tilang) assistance requests, public reports, and structured case follow-ups.",
      impact: "Built with Dhecyber Team",
      role: "Full Stack Developer (with Dhecyber)",
      teamName: "Dhecyber",
      teamUrl: "https://www.dhecyber.com/",
      stack: ["Native PHP", "MySQL", "JavaScript", "HTML/CSS"],
      problem:
        "Handling public inquiries, traffic ticket (tilang) assistance, and incident reports across fragmented channels made tracking, routing, and resolution slower for operators.",
      architecture: [
        "Structured submission and ticketing workflow for traffic violation (tilang) inquiries and public reports.",
        "Operator dashboard for verifying incoming reports, assigning case statuses, and logging follow-up actions.",
        "Role-based access control and searchable case history for quick lookup and reporting recaps.",
      ],
      outcomes: [
        "Centralized incoming tilang assistance requests and public reports into one organized workflow.",
        "Improved visibility for operators tracking open, in-progress, and resolved reports.",
      ],
    },
    {
      slug: "bogowonto-web-profile",
      year: "2021",
      title: "PT. Bogowonto Primalaras — Web Profile & Content Management System",
      category: "Web Profile & CMS",
      tagline: "Corporate web profile and custom admin CMS built with CodeIgniter 3 for PT. Bogowonto Primalaras.",
      description:
        "A responsive corporate web profile and content management system for PT. Bogowonto Primalaras (a Semarang-based engineered wood door manufacturer) built with CodeIgniter 3, enabling staff to manage company pages, product catalogs, galleries, and inquiries easily.",
      impact: "Self-Managed Content",
      role: "Web Developer",
      stack: ["CodeIgniter 3", "PHP", "MySQL", "JavaScript", "Bootstrap"],
      problem:
        "Updating company profile information, announcements, and media previously required editing static files manually.",
      architecture: [
        "CodeIgniter 3 MVC application separating the public profile pages from an authenticated admin CMS.",
        "Dynamic content modules for managing pages, news/updates, photo galleries, and contact details.",
        "Clean, responsive front-end layout optimized for both desktop and mobile visitors.",
      ],
      outcomes: [
        "Empowered internal staff to update website content independently without developer assistance.",
        "Delivered a clean, fast-loading public presence with structured content management.",
      ],
    },
    {
      slug: "delice-kitchen-ordering",
      year: "2020",
      title: "Delice — Self-Ordering & Kitchen Monitoring System",
      category: "Mobile & F&B System",
      tagline: "Cordova mobile ordering app connected to a CodeIgniter 3 backend, Midtrans payments, and live kitchen monitoring.",
      description:
        "A food and beverage self-ordering system for Delice built with an Apache Cordova mobile app and CodeIgniter 3 backend. Customers order and pay directly via Midtrans without queuing at the cashier, while confirmed orders route straight to the kitchen monitoring screen.",
      impact: "Cashier-Free Ordering Flow",
      role: "Full Stack Developer",
      stack: ["Cordova", "CodeIgniter 3", "PHP", "MySQL", "Midtrans", "JavaScript"],
      problem:
        "Long queues at the cashier counter slowed down ordering during busy hours, and manual order slips between front-desk and kitchen caused delays or missed items.",
      architecture: [
        "Apache Cordova mobile ordering interface allowing customers to browse the menu and place orders without going through a cashier.",
        "CodeIgniter 3 REST backend with Midtrans payment integration and automated payment notification callbacks.",
        "Live kitchen monitoring screen that receives paid orders immediately and tracks preparation to ready-to-serve status.",
      ],
      outcomes: [
        "Removed cashier ordering bottlenecks by letting customers send orders straight to the kitchen.",
        "Gave kitchen staff clear visibility over order queues and preparation status.",
      ],
    },
  ] as ProjectItem[],

  skills: [
    {
      category: "Backend & PHP",
      items: ["Laravel", "CodeIgniter 4", "PHP", "Node.js", "REST API", "Authentication & RBAC"],
    },
    {
      category: "Frontend",
      items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Blade"],
    },
    {
      category: "Database & Cache",
      items: ["MySQL", "PostgreSQL", "Redis", "Eloquent ORM", "Prisma"],
    },
    {
      category: "DevOps & Workflow",
      items: ["Git / GitLab", "Docker", "Linux", "Nginx", "Vercel", "CI/CD"],
    },
  ] as SkillGroup[],
};
