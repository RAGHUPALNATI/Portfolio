// Everything on the site comes from this file.
// Edit text, links and lists here — no need to touch the components.

export const site = {
  name: "Raghu Varma",
  fullName: "Palnati Raghu Varma",
  role: "Android & Backend Developer",
  url: "https://raghuvarma.vercel.app", // change after your first Vercel deploy
  location: "Punjab, India · works remotely",
  tagline:
    "I build Android apps and the backends behind them — from the first API to the Play Store release.",
  about: [
    "I'm a Computer Science (AI & ML) student at Lovely Professional University who likes shipping real things. My biggest one so far is PillionGo — a student ride-sharing platform I built end-to-end: the Flutter Android app, the Spring Boot backend, and the Next.js website at pilliongo.in.",
    "I take on freelance work and I'm open to internships and full-time roles. If you need an app taken from idea to Play Store, or a solid API behind your product, let's talk.",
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

export const projects = [
  {
    title: "PillionGo — Android App",
    when: "Nov 2026",
    image: "/projects/pilliongo.png",
    summary:
      "Student ride-sharing app on Google Play. Riders and drivers sign up, post and book rides, join pre-planned rides, and track live ride status.",
    points: [
      "Rider and driver flows in Flutter with live ride-status tracking",
      "Integrated with the Spring Boot REST backend",
      "Owned the release: signed AAB, Play Console listing, rolling updates",
    ],
    stack: ["Flutter", "Dart", "REST APIs", "Google Play"],
    links: [
      { label: "Play Store", href: "https://play.google.com/store/apps/details?id=in.pilliongo.app" },
      { label: "GitHub", href: "https://github.com/RAGHUPALNATI/pilliongoApp" },
    ],
    featured: true,
  },
  {
    title: "PillionGo — Backend & Web",
    when: "Sep 2026",
    image: "/projects/pilliongo.png",
    summary:
      "The Spring Boot backend powering both the app and the Next.js website at pilliongo.in, used by 100+ students.",
    points: [
      "Controller–Service–Repository REST APIs with role-based Spring Security",
      "Email OTP verification, JPA/Hibernate over MySQL",
      "Scheduled job that auto-expires stale rides to keep rider & driver views in sync",
    ],
    stack: ["Java", "Spring Boot", "Spring Security", "MySQL", "Next.js"],
    links: [
      { label: "Live", href: "https://pilliongo.in" },
      { label: "Backend", href: "https://github.com/RAGHUPALNATI/pilliongo-backend" },
    ],
    featured: true,
  },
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
    stack: ["Java 21", "Spring Boot", "JWT", "PostgreSQL", "Redis"],
    links: [{ label: "GitHub", href: "https://github.com/raghupalnati" }],
    featured: false,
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
    stack: ["Flutter", "Dart", "Next.js", "Spring Boot", "MySQL", "Vercel"],
    points: [
      "Founded PillionGo, a ride-sharing platform for students — drivers share empty seats, passengers split the cost.",
      "Built and published the Android app on Google Play (Flutter): sign-up, posting and booking rides, pre-planned rides and live ride status.",
      "Built the website at pilliongo.in (Next.js, on Vercel) with separate passenger and driver dashboards — used by 100+ students.",
      "Wrote the Spring Boot backend behind both: REST APIs, role-based Spring Security, email OTP and MySQL.",
      "Handle releases end to end: signed AAB builds, Play Console listing, closed testing and rolling updates.",
    ],
  },
];
export const skills: Record<string, string[]> = {
  Languages: ["Java", "Dart", "SQL", "Python"],
  Mobile: ["Flutter", "Android Studio", "Gradle", "Play Console"],
  Backend: ["Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "REST APIs"],
  "Data & Tools": ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Docker", "Kubernetes", "Git", "Postman"],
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
