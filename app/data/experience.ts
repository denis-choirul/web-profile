import type { Accent } from "@/app/data/projects";

export type Experience = {
  role: string;
  company: string;
  logo: string;
  initials: string;
  accent: Accent;
  tag: string;
  place: string;
  period: string;
  /** short bullets for the web timeline */
  points: string[];
  /** CV wording (full sentences). Falls back to `points` when omitted. */
  resume?: {
    /** "Company, City" line on the CV; defaults to `company, place` */
    org?: string;
    role?: string;
    points?: string[];
  };
};

export const experience: Experience[] = [
  {
    role: "Fullstack Web Developer",
    company: "Mediatechindo",
    logo: "/logos/mediatechindo.png",
    initials: "M",
    accent: "teal",
    tag: "Full-time",
    place: "Yogyakarta",
    period: "Jun 2022 - Present",
    points: [
      "Ship production apps across ERP, HR, marketplace, and supply-chain domains, both backend and frontend.",
      "Design REST APIs in Laravel with standardized responses, auth, and error handling, including APIs for mobile apps.",
      "Backend lead on key projects: coding standards, PR reviews, database schema ownership.",
      "Own production infra on self-managed VPS with Docker, Compose, and Traefik (PostgreSQL, Redis, MinIO).",
      "Integrate payment gateways (Stripe, PayPal), Firebase, and real-time features over WebSockets.",
    ],
    resume: {
      points: [
        "Develop and maintain production web applications across multiple client projects spanning ERP, HR, marketplace, and supply chain domains, working on both backend and frontend.",
        "Design and build RESTful APIs in Laravel with standardized response formats, authentication, and error handling, including APIs consumed by mobile applications.",
        "Serve as backend lead on key projects, setting coding standards, running PR reviews, and owning database schema design.",
        "Build admin panels with Filament that let clients manage content, users, and day-to-day operations without developer involvement.",
        "Own production infrastructure on self-managed VPS using Docker, Docker Compose, and Traefik, backed by PostgreSQL, Redis, and MinIO.",
        "Integrate third-party services such as payment gateways (Stripe, PayPal) and Firebase, and implement real-time features using WebSockets.",
      ],
    },
  },
  {
    role: "Backend Developer",
    company: "Paketur",
    logo: "/logos/paketur.png",
    initials: "P",
    accent: "green",
    tag: "Remote",
    place: "Remote",
    period: "Mar 2025 - Oct 2025",
    points: [
      "Built and maintained the backend API for Paketur, a tour marketplace connecting travelers with tour agencies.",
      "Implemented core flows: tour creation and listing, booking, and in-app payment integration.",
      "Worked remotely with the product engineering team in an early-stage startup environment.",
    ],
    resume: {
      org: "Paketur (Remote)",
      points: [
        "Built and maintained the backend API for Paketur, a tour marketplace platform connecting travelers with tour agencies.",
        "Implemented core flows including tour creation and listing, booking, and in-app payment integration.",
        "Worked remotely with the product engineering team in an early-stage startup environment.",
      ],
    },
  },
  {
    role: "Fullstack Web Developer",
    company: "Geek Garden Software House",
    logo: "/logos/geekgarden.png",
    initials: "GG",
    accent: "purple",
    tag: "Full-time",
    place: "Yogyakarta",
    period: "Apr 2020 - Mar 2022",
    points: [
      "Built fullstack solutions with PHP (Laravel & CodeIgniter) across ERP, POS, and trading systems.",
      "Built REST API backends with Java Spring Boot for scalable client-server communication.",
      "Defined database and system-flow standards with system analysts.",
      "Juggled multiple concurrent projects and delivered on deadline.",
    ],
    resume: {
      points: [
        "Developed fullstack web solutions using PHP (Laravel and CodeIgniter) across ERP, POS, and trading system projects for clients in various industries.",
        "Built REST API backends with Java Spring Boot for scalable client-server communication.",
        "Collaborated with system analysts to define database and system-flow standards for performance and maintainability.",
        "Managed and prioritized multiple concurrent projects, delivering on deadline.",
      ],
    },
  },
  {
    role: "Web Developer (Intern)",
    company: "Techno Medicalogy",
    logo: "/logos/medicalogy.png",
    initials: "TM",
    accent: "orange",
    tag: "Internship",
    place: "Yogyakarta",
    period: "Oct 2019 - Jan 2020",
    points: [
      "Built a web-based HR management system with Laravel and jQuery.",
      "Earned the highest internship score for performance.",
    ],
    resume: {
      role: "Web Developer, Intern",
      points: [
        "Built a web-based HR management system with Laravel and jQuery; earned the highest internship score for performance.",
      ],
    },
  },
  {
    role: "Web Development Lab Assistant",
    company: "Universitas AMIKOM Yogyakarta",
    logo: "/logos/amikom.png",
    initials: "A",
    accent: "blue",
    tag: "Part-time",
    place: "Yogyakarta",
    period: "Feb 2019 - Jun 2019",
    points: [
      "Guided students through HTML, CSS, and JavaScript labs.",
      "Evaluated final projects and led a team of lab assistants.",
    ],
    resume: {
      org: "Universitas AMIKOM Yogyakarta",
      points: [
        "Guided students through web development labs (HTML, CSS, JavaScript), evaluated final projects, and led a team of lab assistants.",
      ],
    },
  },
];
