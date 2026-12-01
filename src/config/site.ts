// Everything on the site comes from this file.
// Edit text, links and lists here — no need to touch the components.

export const site = {
  name: "Raghu Varma",
  fullName: "Palnati Raghu Varma",
  role: "Software & Backend Developer",
  url: "https://raghuvarma.vercel.app", // change after your first Vercel deploy
  location: "Punjab, India · works remotely",
  tagline:
    "Yo, I'm Raghu (aka Maxx). Full-stack dev and AI agent builder turning caffeine and Spring Boot into actual live products. I build apps, break backends, fix them, and push to prod — like my startup PillionGo at pilliongo.in.",
  about: [
    "I'm a software developer and a Computer Science (AI & ML) student at Lovely Professional University. I like building things people actually use — not demos.",
    "My biggest one is PillionGo, a ride-sharing startup I founded and built alone: the Android app on Google Play, the Spring Boot backend on Azure at api.pilliongo.in, and the website on Vercel at pilliongo.in. It's a production app with real users, push notifications, chat, live location and an admin portal.",
    "I take on freelance work and I'm open to full-time roles. If you need an app taken from idea to the Play Store, a solid API behind your product, or a website on your own domain — let's talk.",
  ],
  availability: {
    open: true,
    label: "Available for freelance & full-time roles",
  },
  email: "raghuvarmapalnati@gmail.com",
  resume: "/resume.pdf",
  socials: {
    github: "https://github.com/raghupalnati",
    githubUser: "raghupalnati",
    linkedin: "https://www.linkedin.com/in/raghuvarmapalnati",
  },
};

export const services = [
  {
    title: "Android apps",
    body: "Flutter or native Android apps with clean flows, login, maps and live status — built to feel fast on real phones.",
    icon: "smartphone",
  },
  {
    title: "Backend & APIs",
    body: "Spring Boot REST APIs with Spring Security, JWT or OTP auth, and MySQL / PostgreSQL done properly.",
    icon: "server",
  },
  {
    title: "Web apps",
    body: "Next.js sites and dashboards that talk to your API, deployed on Vercel with your own domain.",
    icon: "globe",
  },
  {
    title: "Play Store launch",
    body: "Signed AAB builds, store listing, closed testing and rolling updates — I've done the whole release cycle.",
    icon: "rocket",
  },
] as const;

// Flagship project — shown as a big case-study card on /projects.
export const pilliongo = {
  name: "PillionGo",
  logo: "/projects/pilliongo.png",
  tagline: "Ride-sharing startup — live in production",
  summary:
    "PillionGo is a real ride-sharing startup from India. People who are already driving somewhere share their empty seats, and passengers split the fuel cost. It's for everyone — daily commuters, office-goers, travellers and students — not only one campus. I founded it and built every part myself.",
  live: [
    { what: "Website", where: "pilliongo.in", host: "Vercel", href: "https://pilliongo.in", icon: "vercel" },
    { what: "API", where: "api.pilliongo.in", host: "Microsoft Azure VM", href: "https://api.pilliongo.in/health", icon: "azure" },
    {
      what: "Android app",
      where: "Google Play",
      host: "in.pilliongo.app",
      href: "https://play.google.com/store/apps/details?id=in.pilliongo.app",
      icon: "googleplay",
    },
  ],
  features: [
    "Offer a ride or find one — instant and scheduled rides on OpenStreetMap maps",
    "Google sign-in, profiles, vehicles and verified driver documents",
    "Price offers, booking, ride status from accept → start → complete → paid",
    "In-app chat and push notifications (Firebase Cloud Messaging)",
    "Live location during a ride, SOS button, ratings and reviews",
    "Admin portal: suspend users, review documents and reports, announcements, pricing and app controls, audit log",
  ],
  engineering: [
    "Java 21 + Spring Boot REST API, 300+ automated tests",
    "TiDB (MySQL) with Flyway migrations",
    "Supabase auth — every request's JWT checked against Supabase's keys",
    "Road routes via OpenRouteService / OSRM with daily budgets",
    "Scheduled jobs that expire stale requests and auto-complete old rides",
    "Signed Android releases through Play Console, closed testing and rolling updates",
  ],
  stack: ["flutter", "dart", "java", "spring", "mysql", "supabase", "firebase", "azure", "nextjs", "vercel"],
  links: [
    { label: "Visit pilliongo.in", href: "https://pilliongo.in" },
    { label: "Google Play", href: "https://play.google.com/store/apps/details?id=in.pilliongo.app" },
    { label: "Backend code", href: "https://github.com/RAGHUPALNATI/pilliongo-backend" },
  ],
};

export const projects = [
  {
    title: "SeatLock — Ticket Booking Backend",
    when: "Jul 2025",
    image: null,
    summary:
      "A movie-ticket booking backend built in a one-month sprint — with seat holds that never double-book.",
    points: [
      "Stateless JWT auth with a custom Spring Security filter",
      "Events, shows and seats modelled in PostgreSQL",
      "Optimistic locking + Redis TTL locks for seat holds",
    ],
    stack: ["java", "spring", "postgresql", "redis"],
    links: [{ label: "GitHub", href: "https://github.com/raghupalnati" }],
  },
  {
    title: "This portfolio",
    when: "Dec 2026",
    image: null,
    summary: "The site you're on — Next.js 16 with a Markdown blog, a pixel-art me and a cat that chases your cursor.",
    points: [],
    stack: ["nextjs", "react", "typescript", "tailwind", "vercel"],
    links: [{ label: "Home", href: "/" }],
  },
];

// Work experience — shown as rows with logo, dates and expandable details.
export const experience = [
  {
    company: "PillionGo",
    logo: "/projects/pilliongo.png",
    role: "Founder & Developer",
    when: "Sep 2026 — Present",
    where: "India (Remote)",
    current: true,
    website: "https://pilliongo.in",
    stack: ["flutter", "spring", "nextjs", "azure", "vercel", "supabase", "firebase"],
    points: [
      "Founded PillionGo, a production ride-sharing startup for everyone — commuters, office-goers, travellers and students. Drivers share empty seats, passengers split the cost.",
      "It's live: website at pilliongo.in (Vercel), API at api.pilliongo.in (Spring Boot on a Microsoft Azure VM), and the Android app on Google Play.",
      "Built the Flutter Android app: Google sign-in, instant and scheduled rides on maps, price offers, in-app chat, push notifications, live location, SOS and ratings.",
      "Wrote the backend: Java 21 + Spring Boot, TiDB (MySQL) with Flyway, Supabase auth, Firebase push, road routing, scheduled jobs — 300+ automated tests.",
      "Built an admin portal to run the business: user suspension, driver document checks, reports, announcements, pricing and app controls.",
      "Own the whole release cycle: domain and DNS, server setup and security updates, signed builds, Play Console testing and rolling updates.",
    ],
  },
];

// Skills: `icon` is a file in /public/skills (no icon → a small dot is shown).
export type Skill = { name: string; icon?: string };
export const skills: Record<string, Skill[]> = {
  Languages: [
    { name: "Java", icon: "java" },
    { name: "Dart", icon: "dart" },
    { name: "TypeScript", icon: "typescript" },
    { name: "JavaScript", icon: "javascript" },
    { name: "Python", icon: "python" },
    { name: "SQL" },
  ],
  Apps: [
    { name: "Flutter", icon: "flutter" },
    { name: "Android", icon: "android" },
    { name: "Android Studio", icon: "androidstudio" },
    { name: "Gradle", icon: "gradle" },
    { name: "Play Console", icon: "googleplay" },
  ],
  Backend: [
    { name: "Spring Boot", icon: "spring" },
    { name: "Spring Security", icon: "spring" },
    { name: "Hibernate / JPA", icon: "hibernate" },
    { name: "Maven", icon: "maven" },
    { name: "REST APIs" },
    { name: "JWT auth" },
  ],
  Web: [
    { name: "Next.js", icon: "nextjs" },
    { name: "React", icon: "react" },
    { name: "Tailwind CSS", icon: "tailwind" },
  ],
  Databases: [
    { name: "MySQL", icon: "mysql" },
    { name: "TiDB" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "MongoDB", icon: "mongodb" },
    { name: "Redis", icon: "redis" },
  ],
  "Cloud & DevOps": [
    { name: "Microsoft Azure", icon: "azure" },
    { name: "Vercel", icon: "vercel" },
    { name: "Supabase", icon: "supabase" },
    { name: "Firebase", icon: "firebase" },
    { name: "Cloudflare", icon: "cloudflare" },
    { name: "Docker", icon: "docker" },
    { name: "Kubernetes", icon: "kubernetes" },
    { name: "Linux servers" },
  ],
  Tools: [
    { name: "Git", icon: "git" },
    { name: "GitHub", icon: "github" },
    { name: "Postman", icon: "postman" },
  ],
};

// icon key → display name, for stack chips
export const stackNames: Record<string, string> = {
  flutter: "Flutter",
  dart: "Dart",
  java: "Java",
  spring: "Spring Boot",
  mysql: "TiDB / MySQL",
  postgresql: "PostgreSQL",
  redis: "Redis",
  supabase: "Supabase",
  firebase: "Firebase",
  azure: "Azure",
  nextjs: "Next.js",
  react: "React",
  typescript: "TypeScript",
  tailwind: "Tailwind",
  vercel: "Vercel",
};

export const certifications = [
  { title: "OCI 2025 Certified Generative AI", by: "Oracle University", when: "Sep 2025" },
  { title: "OCI 2025 Certified AI Foundations Associate", by: "Oracle University", when: "Sep 2025" },
  { title: "Java (Core to Advanced)", by: "Board Infinity", when: "Jul 2025" },
  { title: "Soft Skills Specialization", by: "Coursera", when: "Jan 2026" },
];

export const quotes = [
  { text: "First, solve the problem. Then, write the code.", by: "John Johnson" },
  { text: "Simplicity is prerequisite for reliability.", by: "Edsger W. Dijkstra" },
  { text: "Make it work, make it right, make it fast.", by: "Kent Beck" },
  { text: "Talk is cheap. Show me the code.", by: "Linus Torvalds" },
  { text: "Programs must be written for people to read, and only incidentally for machines to execute.", by: "Harold Abelson" },
  { text: "The best way to predict the future is to invent it.", by: "Alan Kay" },
  { text: "Real artists ship.", by: "Steve Jobs" },
  { text: "Done is better than perfect.", by: "Sheryl Sandberg" },
];
