import {
  Code2,
  Globe,
  Database,
  Terminal,
  Server,
  Layout,
  Cloud,
  Wrench,
} from "lucide-react";

export type ProjectStatus = "Live" | "Prototype";
export type ProjectCategory =
  | "Web App"
  | "System & Automation"
  | "UI/UX"
  | "AI & Data";

export interface SkillGroup {
  category: string;
  icon: typeof Layout;
  skills: string[];
}

export interface ProjectItem {
  id: number;
  index: string;
  slug: string;
  title: string;
  status: ProjectStatus;
  role: string;
  category: ProjectCategory;
  scopeTag: string;
  desc: string;
  overview: string;
  architectureNotes: string[];
  tags: string[];
  image?: string;
  coverImage?: string;
  coverAlt: string;
  imagePosition?: "object-top" | "object-center";
  link?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string[];
  skills: string[];
}

export interface CertificateItem {
  id: number;
  title: string;
  issuer: string;
  date: string;
  idCredential?: string;
  image: string;
  link: string;
}

export interface PublicationItem {
  id: number;
  title: string;
  type: string;
  detail: string;
}

export interface LeadershipItem {
  id: number;
  role: string;
  organization: string;
  period: string;
}

export interface ActivityItem {
  id: number;
  image: string;
  title: string;
  date: string;
  desc: string;
}

export const personalInfo = {
  name: "Haryadi Yusuf",
  role: "Full-Stack Web Developer",
  heroImage:
    "https://ik.imagekit.io/ciev6dpgs/portfolio/me2.jpg?updatedAt=1779278420918",
  bio: "Full-Stack Web Developer and Applied Informatics Engineering graduate (Cum Laude) who builds web applications, admin CMS platforms, relational databases, and workflow automations with React, TypeScript, Node.js/Express, PHP, PostgreSQL, and MySQL, through to deployment on Linux VPS.",
  email: "haryadiyusuf61@gmail.com",
  instagram: "https://www.instagram.com/haryadiiyusuf/",
  portfolioUrl: "https://portfolio-lilac-omega-8mbzhyjm6s.vercel.app",
};

export const skills = [
  { name: "React / TypeScript", icon: Code2, color: "text-blue-400" },
  { name: "Node.js / Express.js", icon: Terminal, color: "text-emerald-400" },
  { name: "PostgreSQL / MySQL", icon: Database, color: "text-cyan-400" },
  { name: "PHP / Laravel / CI", icon: Server, color: "text-blue-400" },
  { name: "Tailwind CSS", icon: Globe, color: "text-emerald-400" },
  { name: "Linux VPS / Nginx", icon: Cloud, color: "text-zinc-300" },
];

export const skillsData: SkillGroup[] = [
  {
    category: "Frontend",
    icon: Layout,
    skills: [
      "React",
      "TypeScript",
      "JavaScript (ES6+)",
      "Vue.js",
      "React Router",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Vite",
      "Responsive Design",
      "Accessibility",
    ],
  },
  {
    category: "Backend & Database",
    icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "PHP (Laravel, CodeIgniter)",
      "Golang",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Supabase",
    ],
  },
  {
    category: "DevOps & Tools",
    icon: Wrench,
    skills: [
      "Linux VPS",
      "PM2",
      "Nginx",
      "SSL/HTTPS",
      "Git/GitHub",
      "Postman",
      "n8n",
      "NocoBase",
      "SEO",
      "scrypt",
      "HMAC-SHA256",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 1,
    index: "01",
    slug: "barokah-store",
    title: "Barokah Store",
    status: "Live",
    role: "Full-Stack Web Developer",
    category: "Web App",
    scopeTag: "Retail Catalog & Admin CMS",
    desc: "Full-stack fashion retail catalog and company profile web application for Barokah Store (Seminyak, Bali) featuring multi-category browsing, WhatsApp ordering, and a custom Admin CMS.",
    overview:
      "Built a fashion retail catalog and company profile web application for Barokah Store (Seminyak, Bali) with multi-category browsing, WhatsApp inquiry integration, a custom Admin CMS (passcode authentication, CRUD management, bulk product image uploads), and production VPS deployment with reverse proxy, SSL/HTTPS, and SEO metadata.",
    architectureNotes: [
      "Multi-category retail catalog with direct WhatsApp ordering integration.",
      "Custom Admin CMS featuring passcode auth, CRUD management, and bulk media uploads.",
      "Production Linux VPS deployment managed with PM2, Nginx reverse proxy, SSL/HTTPS, and SEO metadata.",
    ],
    tags: ["React 19", "TypeScript", "Tailwind CSS v4", "Express.js", "VPS (Nginx, PM2)"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/barokah.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/barokah.png",
    coverAlt: "Barokah Store retail catalog and company profile interface preview",
    imagePosition: "object-top",
    link: "https://barokahstorernb.com",
    liveUrl: "https://barokahstorernb.com",
  },
  {
    id: 2,
    index: "02",
    slug: "irc-research-platform",
    title: "IRC Research Community Platform",
    status: "Prototype",
    role: "Frontend Developer (UI Prototype)",
    category: "Web App",
    scopeTag: "Editorial Academic Hub Prototype",
    desc: "Interactive frontend prototype for a research community platform modeled on editorial academic hubs, featuring a trending feed, live search, article detail modals, and responsive mobile drawer.",
    overview:
      "Designed and built an interactive frontend prototype for a research community platform featuring a trending/discovery feed (/#trending), live search, article detail modals, responsive mobile drawer navigation, and clean client-side state prior to backend integration.",
    architectureNotes: [
      "Editorial academic discovery feed with live search and category browsing.",
      "Article detail modals and responsive mobile drawer navigation.",
      "Modular client-side state architecture prepared for future backend integration.",
    ],
    tags: ["React", "Vite", "TypeScript", "JavaScript", "Tailwind CSS"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/irc.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/irc.png",
    coverAlt: "IRC Research Community Platform trending feed and editorial UI preview",
    imagePosition: "object-top",
    link: "https://ircwebsite.vercel.app/#trending",
    liveUrl: "https://ircwebsite.vercel.app/#trending",
  },
  {
    id: 3,
    index: "03",
    slug: "nocobase-crm-automation",
    title: "CRM & Business Automation",
    status: "Live",
    role: "System Developer",
    category: "System & Automation",
    scopeTag: "Internal CRM & Workflow Automation",
    desc: "Integrated CRM, inventory, and workflow automation system built with NocoBase, PostgreSQL, and n8n to digitize daily operations and reporting.",
    overview:
      "Engineered an integrated business management system covering CRM, inventory, goods movement, equipment, and daily transactions. Designed the PostgreSQL schema with indexing, query optimization, and role-based access control, paired with n8n automation for status updates, activity logging, and WhatsApp/email notifications.",
    architectureNotes: [
      "Normalized PostgreSQL schema with indexing, query optimization, and RBAC.",
      "Automated status updates, activity logging, and WhatsApp/email notifications via n8n.",
      "Sales performance dashboards supporting management decision-making.",
    ],
    tags: ["NocoBase", "PostgreSQL", "n8n", "REST APIs", "RBAC"],
    coverAlt: "CRM and Business Automation system architecture summary",
    imagePosition: "object-center",
  },
  {
    id: 4,
    index: "04",
    slug: "web-jokas",
    title: "Web Jokas",
    status: "Live",
    role: "Founder & Developer",
    category: "Web App",
    scopeTag: "Digital Service Platform",
    desc: "Digital service platform landing page and academic/MSME workflow showcase built with React, Vite, and Tailwind CSS.",
    overview:
      "Responsive digital service platform designed to connect students and MSMEs with flexible web and academic services through clear service tiers and direct contact flows.",
    architectureNotes: [
      "Component-driven landing page built with React, Vite, and Tailwind CSS.",
      "Fast client-side navigation and responsive mobile-first layout.",
      "Version-controlled and deployed via Git/GitHub workflow.",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Git/GitHub"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/jokas.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/jokas.png",
    coverAlt: "Web Jokas digital service platform preview",
    imagePosition: "object-top",
    link: "https://jokasweb.vercel.app",
    liveUrl: "https://jokasweb.vercel.app",
  },
  {
    id: 5,
    index: "05",
    slug: "kosanpro",
    title: "KosanPro",
    status: "Live",
    role: "Full-Stack Developer",
    category: "Web App",
    scopeTag: "Boarding House Management",
    desc: "Boarding house management and booking platform modernization built with Vue.js, Node.js, and MySQL.",
    overview:
      "Web application for managing boarding house listings, room availability, and booking inquiries with a clean frontend and relational MySQL backend.",
    architectureNotes: [
      "Interactive listing and booking flows built with Vue.js.",
      "RESTful backend services powered by Node.js.",
      "Relational room and reservation data stored in MySQL.",
    ],
    tags: ["Vue.js", "Node.js", "MySQL"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/kosan.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/kosan.png",
    coverAlt: "KosanPro boarding house management system interface",
    imagePosition: "object-top",
    link: "https://kosandani.netlify.app/",
    liveUrl: "https://kosandani.netlify.app/",
  },
  {
    id: 6,
    index: "06",
    slug: "whatsapp-chatbot-service",
    title: "WhatsApp Chatbot Service",
    status: "Prototype",
    role: "Backend Developer",
    category: "System & Automation",
    scopeTag: "Rule-Based Messaging Service",
    desc: "Rule-based WhatsApp chatbot service implemented in Golang to streamline automated inquiry handling and service responses.",
    overview:
      "Lightweight backend messaging service built with Golang for automated, rule-based customer inquiry routing and fast response workflows over WhatsApp.",
    architectureNotes: [
      "Rule-based response engine written in Golang.",
      "Structured webhook/event handling for WhatsApp message flows.",
      "Designed for low-overhead deployment and maintainable command rules.",
    ],
    tags: ["Golang", "WhatsApp Integration", "REST APIs"],
    coverAlt: "Rule-based WhatsApp chatbot service architecture overview",
    imagePosition: "object-center",
  },
  {
    id: 7,
    index: "07",
    slug: "go-absen",
    title: "GO ABSEN",
    status: "Live",
    role: "Full-Stack Developer",
    category: "Web App",
    scopeTag: "Geofencing Attendance System",
    desc: "Geofencing-based field attendance system with selfie proof utilizing the Haversine formula for radius verification.",
    overview:
      "Field attendance web application combining browser geolocation with the Haversine formula and selfie verification, backed by Supabase.",
    architectureNotes: [
      "Client-side distance verification using the Haversine formula within a 500m radius.",
      "Selfie capture proof attached to each attendance record.",
      "Real-time database and storage powered by Supabase.",
    ],
    tags: ["TypeScript", "Supabase", "Geolocation"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/absen.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/absen.png",
    coverAlt: "GO ABSEN geofencing attendance application preview",
    imagePosition: "object-top",
    link: "https://absensi-six-rho.vercel.app/",
    liveUrl: "https://absensi-six-rho.vercel.app/",
  },
  {
    id: 8,
    index: "08",
    slug: "e-berkas-lldikti-iv",
    title: "E-Berkas LLDIKTI IV",
    status: "Live",
    role: "Information System Developer Intern",
    category: "Web App",
    scopeTag: "Digital Document Management",
    desc: "Digital document management system built with PHP CodeIgniter for higher education administration at LLDIKTI Region IV.",
    overview:
      "Developed during internship at LLDIKTI Region IV to digitize institutional file submissions, tracking, and archival workflows.",
    architectureNotes: [
      "Structured MVC architecture built with PHP and CodeIgniter.",
      "Digital submission, review, and archival status tracking.",
      "Relational database schema supporting higher education administration.",
    ],
    tags: ["PHP", "CodeIgniter", "MySQL"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/eberkas.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/eberkas.png",
    coverAlt: "E-Berkas LLDIKTI IV document management preview",
    imagePosition: "object-top",
    link: "https://eberkas.lldikti4.id/",
    liveUrl: "https://eberkas.lldikti4.id/",
  },
  {
    id: 9,
    index: "09",
    slug: "lldikti-complaint-app",
    title: "LLDIKTI IV Complaint Application",
    status: "Live",
    role: "Information System Developer Intern",
    category: "Web App",
    scopeTag: "Public Service & Ticketing",
    desc: "Public and institutional complaint and service management web application developed for LLDIKTI Region IV.",
    overview:
      "Web application enabling public and institutional stakeholders to submit, monitor, and manage complaints and service requests efficiently.",
    architectureNotes: [
      "Built with PHP CodeIgniter and MySQL for institutional reliability.",
      "Structured complaint submission and administrative follow-up workflow.",
      "Reviewed for usability, functionality, and technical quality.",
    ],
    tags: ["PHP", "CodeIgniter", "MySQL"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/pengaduan.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/pengaduan.png",
    coverAlt: "LLDIKTI IV public complaint application preview",
    imagePosition: "object-top",
    link: "https://pengaduan.siakad-lldikti4.id",
    liveUrl: "https://pengaduan.siakad-lldikti4.id",
  },
  {
    id: 10,
    index: "10",
    slug: "brain-tumor-object-detection",
    title: "Brain Tumor Object Detection (Android)",
    status: "Prototype",
    role: "ML & Mobile Developer",
    category: "AI & Data",
    scopeTag: "Computer Vision Research",
    desc: "Android-based brain tumor object detection system from MRI scans using EfficientNet-Lite0 and TensorFlow Lite.",
    overview:
      "Mobile object detection prototype running EfficientNet-Lite0 inference on Android devices to detect brain tumor regions from MRI scan imagery.",
    architectureNotes: [
      "Model training pipeline prepared in Python and exported to TFLite.",
      "On-device mobile inference integrated with Dart/Flutter.",
      "Designed for MRI scan classification and bounding-box visualization.",
    ],
    tags: ["Dart", "TFLite", "Python"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/Picture1.jpg",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/Picture1.jpg",
    coverAlt: "Android brain tumor object detection MRI scan preview",
    imagePosition: "object-center",
    link: "https://github.com/haryadi14/aplikasi-Objek-deteksi-Mobile",
  },
  {
    id: 11,
    index: "11",
    slug: "backward-chaining-headache",
    title: "Backward Chaining Headache Detection",
    status: "Prototype",
    role: "Developer",
    category: "AI & Data",
    scopeTag: "Rule-Based Expert System",
    desc: "Web-based expert system for headache diagnosis utilizing backward chaining inference rules.",
    overview:
      "Lightweight interactive diagnostic prototype demonstrating backward chaining inference over symptom rules in the browser.",
    architectureNotes: [
      "Goal-driven backward chaining rule evaluation in JavaScript.",
      "Simple HTML/CSS interface for step-by-step symptom checks.",
    ],
    tags: ["HTML", "JavaScript"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/pakar.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/pakar.png",
    coverAlt: "Backward chaining headache detection expert system preview",
    imagePosition: "object-top",
    link: "https://github.com/haryadi14/Deteksi-Sakit-Kepala-Backward-Chaining",
  },
  {
    id: 12,
    index: "12",
    slug: "eye-tracking-mouse-control",
    title: "Eye Tracking Mouse Control",
    status: "Prototype",
    role: "Co-Author & Developer",
    category: "AI & Data",
    scopeTag: "Assistive Technology & ISBN Publication",
    desc: "Assistive eye-tracking mouse control system designed for accessibility and co-authored as an ISBN publication.",
    overview:
      "Computer vision accessibility project translating eye movement into cursor control to assist users with mobility disabilities. Published as a co-authored ISBN book.",
    architectureNotes: [
      "Real-time eye tracking pipeline built with Python and Computer Vision.",
      "Maps gaze movements and blinks to cursor actions.",
      "Documented and published as a co-authored ISBN book.",
    ],
    tags: ["Python", "Computer Vision"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/1.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/1.png",
    coverAlt: "Eye tracking mouse control assistive system publication preview",
    imagePosition: "object-center",
    link: "https://katalog.bukupedia.co.id/2023/02/mouse-control-berbasis-eye-tracking.html",
  },
  {
    id: 13,
    index: "13",
    slug: "aplikasi-go-bus",
    title: "Aplikasi Go-Bus",
    status: "Prototype",
    role: "Web Developer",
    category: "Web App",
    scopeTag: "Ticket Reservation System",
    desc: "Web-based bus ticket reservation and seat management system built with PHP, MySQL, and CodeIgniter.",
    overview:
      "Reservation platform supporting schedule browsing, seat selection, and booking administration.",
    architectureNotes: [
      "Built on PHP CodeIgniter MVC with MySQL persistence.",
      "Supports seat availability checking and ticket reservation management.",
    ],
    tags: ["PHP", "MySQL", "CodeIgniter"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/gobus.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/gobus.png",
    coverAlt: "Aplikasi Go-Bus ticket reservation interface preview",
    imagePosition: "object-top",
    link: "https://github.com/haryadi14/proyek2fix",
  },
  {
    id: 14,
    index: "14",
    slug: "ui-ux-piksi-ganesha",
    title: "UI/UX Piksi Ganesha",
    status: "Prototype",
    role: "UI/UX Designer",
    category: "UI/UX",
    scopeTag: "Hospital Website Design",
    desc: "Hospital information website and digital patient service system designed in Figma.",
    overview:
      "UI/UX design concept for the Piksi Ganesha Hospital website covering service discovery, medical information hierarchy, and accessible patient navigation.",
    architectureNotes: [
      "Hospital information architecture designed for quick patient lookup.",
      "Interactive website concept built and previewed in Figma.",
    ],
    tags: ["Figma", "UI/UX Design", "Web Design"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/ui_uxpiksi.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/ui_uxpiksi.png",
    coverAlt: "UI/UX Piksi Ganesha Hospital website design preview",
    imagePosition: "object-center",
    link: "https://www.figma.com/make/k1ajel2qyMuqYPYA5OdYii/PIKSI-Ganesha-Hospital?fullscreen=1&t=b6aoYqJwUjj0omd3-1&code-node-id=1-5",
  },
  {
    id: 15,
    index: "15",
    slug: "ui-ux-adi-topup",
    title: "UI/UX Adi TopUP",
    status: "Prototype",
    role: "UI/UX Designer",
    category: "UI/UX",
    scopeTag: "Game Top-Up Prototype",
    desc: "Interactive digital top-up platform prototype crafted in Figma.",
    overview:
      "End-to-end UI/UX prototype for a digital game and voucher top-up service, focusing on clear package selection and streamlined checkout steps.",
    architectureNotes: [
      "Streamlined user flow from product selection to payment confirmation.",
      "Interactive clickable prototype created in Figma.",
    ],
    tags: ["Figma", "UI/UX Design", "Prototyping"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/ui_uxtopup.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/ui_uxtopup.png",
    coverAlt: "UI/UX Adi TopUP interactive prototype preview",
    imagePosition: "object-center",
    link: "https://www.figma.com/proto/850jHCsUdclQzIwLr3fghh/Adi-top-Up?node-id=106-151&starting-point-node-id=8%3A2&t=OdQBFVSF64Qpwwbj-1",
  },
  {
    id: 16,
    index: "16",
    slug: "ui-ux-web-rute-go",
    title: "UI/UX Web Rute GO",
    status: "Prototype",
    role: "UI/UX Designer",
    category: "UI/UX",
    scopeTag: "Shuttle Booking Web Design",
    desc: "Web-based shuttle booking and route discovery UI/UX design in Figma.",
    overview:
      "Interface design and prototype for Rute GO, a web shuttle booking platform focused on schedule clarity, route search, and ticket reservation flows.",
    architectureNotes: [
      "Designed route search, schedule listing, and reservation flow.",
      "Interactive desktop web prototype in Figma.",
    ],
    tags: ["Figma", "UI/UX Design", "Web Design"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/UIRutego.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/UIRutego.png",
    coverAlt: "UI/UX Web Rute GO shuttle website design preview",
    imagePosition: "object-center",
    link: "https://www.figma.com/proto/Mj2ngK3BMjD5QVGvvSaMZA/Rute-Go?node-id=0-1&t=JQ91ZCgWkIo64HQ2-1",
  },
  {
    id: 17,
    index: "17",
    slug: "ui-ux-jokas",
    title: "UI/UX Jokas",
    status: "Prototype",
    role: "UI/UX Designer",
    category: "UI/UX",
    scopeTag: "Service Landing Page Design",
    desc: "UI/UX design system and web prototype for the Jokas digital service platform.",
    overview:
      "Figma design exploration for the Jokas web platform establishing visual hierarchy, service showcase sections, and conversion-focused inquiry paths.",
    architectureNotes: [
      "Modular landing page layout and service card hierarchy.",
      "Prototyped in Figma prior to React/Vite implementation.",
    ],
    tags: ["Figma", "UI/UX Design", "Web Design"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/uijokas.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/uijokas.png",
    coverAlt: "UI/UX Jokas web design preview",
    imagePosition: "object-center",
    link: "https://www.figma.com/proto/L8IQs9mxgsINZcuASEI1O1/Jokas?node-id=1-2&p=f&t=xTtWoLdj7f7lQmcD-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
  },
  {
    id: 18,
    index: "18",
    slug: "ui-ux-karyahr",
    title: "UI/UX KaryaHR",
    status: "Prototype",
    role: "UI/UX Designer",
    category: "UI/UX",
    scopeTag: "Mobile HRIS App Design",
    desc: "Mobile Human Resource Information System (HRIS) UI/UX design crafted in Figma.",
    overview:
      "Mobile-first HRIS interface concept covering employee attendance, leave requests, payroll overview, and daily workspace utilities.",
    architectureNotes: [
      "Mobile screen hierarchy tailored for one-handed daily employee tasks.",
      "Interactive Figma prototype for core HR workflows.",
    ],
    tags: ["Figma", "UI/UX Design", "Mobile App"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/UIHRS.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/UIHRS.png",
    coverAlt: "UI/UX KaryaHR mobile HRIS app design preview",
    imagePosition: "object-center",
    link: "https://www.figma.com/proto/H0kG5jWboxnyJb100hA6Tb/KaryaHR-Mobile-HRIS-Design?node-id=1-241&t=NFJtfjaQYqRiZJet-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
  },
  {
    id: 19,
    index: "19",
    slug: "ui-ux-jelajah-nusantara-web",
    title: "UI/UX Jelajah Nusantara Web",
    status: "Prototype",
    role: "UI/UX Designer",
    category: "UI/UX",
    scopeTag: "Travel Platform Web Design",
    desc: "Web-based Indonesian travel and destination discovery UI/UX design in Figma.",
    overview:
      "Travel platform concept highlighting Indonesian destinations with curated editorial imagery, trip browsing, and booking flows.",
    architectureNotes: [
      "Destination discovery layout designed for desktop web viewing.",
      "Interactive prototype showcasing exploration and trip details.",
    ],
    tags: ["Figma", "UI/UX Design", "Web Design"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/JelajahWeb.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/JelajahWeb.png",
    coverAlt: "UI/UX Jelajah Nusantara web travel platform preview",
    imagePosition: "object-center",
    link: "https://www.figma.com/proto/kB2B3Ef2ucMmNHnOzGdh7C/Jelajah-Nusantara-Web?node-id=2107-2&p=f&t=HKi7CzQttOq8OFyd-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1",
  },
  {
    id: 20,
    index: "20",
    slug: "ui-ux-streetwear-studio",
    title: "UI/UX StreetWear Studio",
    status: "Prototype",
    role: "UI/UX Designer",
    category: "UI/UX",
    scopeTag: "Fashion & Clothing Web Design",
    desc: "Web UI/UX concept for a streetwear and clothing storefront built in Figma.",
    overview:
      "E-commerce storefront design for a contemporary streetwear brand focusing on lookbook presentation, product cards, and clean checkout navigation.",
    architectureNotes: [
      "Editorial fashion catalog layout with bold typography contrast.",
      "Interactive storefront prototype created in Figma.",
    ],
    tags: ["Figma", "UI/UX Design", "E-Commerce"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/Streetwear.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/Streetwear.png",
    coverAlt: "UI/UX StreetWear Studio clothing web design preview",
    imagePosition: "object-center",
    link: "https://www.figma.com/proto/GuedewyfXDWzOosLqtCjlR/Streetwear?node-id=1-2&t=eNbrqjw4F5l5hSQX-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
  },
  {
    id: 21,
    index: "21",
    slug: "ui-ux-jelajah-nusantara-mobile",
    title: "UI/UX Jelajah Nusantara Mobile",
    status: "Prototype",
    role: "UI/UX Designer",
    category: "UI/UX",
    scopeTag: "Travel Platform Mobile App Design",
    desc: "Mobile companion UI/UX design for the Jelajah Nusantara travel experience in Figma.",
    overview:
      "Mobile application design adapting the Jelajah Nusantara travel experience for on-the-go itinerary browsing, destination cards, and quick booking.",
    architectureNotes: [
      "Consistent visual language paired with the Jelajah Nusantara web version.",
      "Mobile navigation and interactive screens prototyped in Figma.",
    ],
    tags: ["Figma", "UI/UX Design", "Mobile App"],
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/JelejahMob.png",
    coverImage: "https://ik.imagekit.io/ciev6dpgs/portfolio/JelejahMob.png",
    coverAlt: "UI/UX Jelajah Nusantara mobile app design preview",
    imagePosition: "object-center",
    link: "https://www.figma.com/proto/lQPtC4rCboYwBw6jG2SDhX/Jelakah-Nusantara-Mobile?node-id=0-1&t=nIT9VJq2h3t46kqN-1",
  },
];

export const featuredVenture = {
  name: "Web Jokas (Joki.Tugas Jokas)",
  role: "Founder & Developer",
  badge: "Digital Service Platform",
  desc: "Digital bridge for academics and MSMEs providing responsive web development and academic support services with clear, flexible pricing.",
  link: "https://jokasweb.vercel.app/",
  image:
    "https://ik.imagekit.io/ciev6dpgs/jokas/2.jpg?updatedAt=1779173520993",
  tags: ["React", "Vite", "Tailwind CSS"],
};

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "System Developer",
    company: "Rajawali Cipta Berkah",
    location: "Bandung",
    period: "Jun 2025 – Jul 2025",
    type: "Contract",
    description: [
      "Engineered and maintained integrated systems for CRM, inventory, goods movement, equipment, and daily transactions.",
      "Digitized manual processes by designing relational databases and business workflows.",
      "Built sales performance dashboards to support management decision-making.",
    ],
    skills: ["NocoBase", "PostgreSQL", "n8n", "CRM", "Automation"],
  },
  {
    id: 2,
    role: "Information System Developer Intern",
    company: "LLDIKTI Region IV (Jawa Barat & Banten)",
    location: "Bandung",
    period: "Feb 2024 – Jun 2024",
    type: "Internship",
    description: [
      "Developed e-Berkas, a digital document management system (PHP, CodeIgniter), and a public complaint and service web app.",
      "Evaluated websites for usability, functionality, content, and technical quality, and recommended improvements.",
      "Verified and validated student and lecturer data (PDDIKTI) and supported network and server-room operations.",
    ],
    skills: ["PHP", "CodeIgniter", "MySQL", "PDDIKTI", "Usability Review"],
  },
  {
    id: 3,
    role: "Web Developer & NOC Intern",
    company: "PT Lintas Satu Visi",
    location: "Bandung",
    period: "Sep 2023 – Dec 2023",
    type: "Internship",
    description: [
      "Built and deployed the company's official responsive landing page through to production release.",
      "Supported the NOC with 24/7 traffic monitoring, L1/L2 troubleshooting, and customer technical support.",
    ],
    skills: ["Web Development", "NOC Monitoring", "L1/L2 Troubleshooting", "ISP"],
  },
  {
    id: 4,
    role: "IT Support Intern",
    company: "Geological Agency, Ministry of Energy and Mineral Resources (Badan Geologi – KESDM)",
    location: "Bandung",
    period: "Jan 2019 – Mar 2019",
    type: "Internship",
    description: [
      "Resolved hardware, software, and basic network issues to support daily office operations.",
    ],
    skills: ["Technical Support", "Hardware", "Networking"],
  },
];

export const certificates: CertificateItem[] = [
  {
    id: 1,
    title: "BNSP Young Computer Network Technician",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    date: "2024",
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/BNSP.png",
    link: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/bnsp.pdf",
  },
  {
    id: 2,
    title: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    date: "June 2020",
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/ccna.png",
    link: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/CCNAv7.pdf",
  },
  {
    id: 3,
    title: "Database Programming With SQL",
    issuer: "Oracle Academy",
    date: "March 2023",
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/sql.png",
    link: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/course_certificate%20(a)%20(1).pdf",
  },
  {
    id: 4,
    title: "Java Fundamentals",
    issuer: "Oracle Academy",
    date: "February 2021",
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/java.png",
    link: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/course_certificate%20(1).pdf",
  },
  {
    id: 5,
    title: "SAP BC400 / SAP01 Overview",
    issuer: "Edugate",
    date: "August 2022",
    image:
      "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/1736139244250.jpg",
    link: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/1736139244250.jpg",
  },
  {
    id: 6,
    title: "Scrum Foundation Professional Certificate (SFPC)",
    issuer: "CertiProf",
    date: "March 2022",
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/scrum.png",
    link: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/Haryadi%20Yusuf_1204026%20(1).pdf",
  },
  {
    id: 7,
    title: "TOEIC (Score: 625)",
    issuer: "Pusat Bahasa ULBI",
    date: "2024",
    image:
      "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/img257%20(1).jpg",
    link: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/img257%20(1).jpg",
  },
  {
    id: 8,
    title: "Magang dan Studi Independen Bersertifikat (MBKM)",
    issuer: "Kemendikbudristek",
    date: "June 2024",
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/msib.png",
    link: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/msib.pdf",
  },
  {
    id: 9,
    title: "Internship — PT Lintas Satu Visi",
    issuer: "PT Lintas Satu Visi",
    date: "December 2023",
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/image.png",
    link: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/SERTIFIKAT%20(2).pdf",
  },
  {
    id: 10,
    title: "Penerapan Data Science di Organisasi",
    issuer: "Brainmatics",
    date: "2023",
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/1hjours.png",
    link: "https://ik.imagekit.io/ciev6dpgs/portfolio/sertifikat/1%20Hour%20Online%20Training_%203%20Pola%20Penerapan%20Data%20Science%20di%20Organisasi%20-%20Brainmatics.pdf",
  },
];

export const publications: PublicationItem[] = [
  {
    id: 1,
    title: "Service Excellence Improvement Using Chatbot Technology",
    type: "Scientific Publication",
    detail: "Research on improving digital service responsiveness with chatbot automation.",
  },
  {
    id: 2,
    title: "Eye Tracking Mouse Control as an Assistive Tool for Disabilities",
    type: "ISBN Book (Co-Author)",
    detail: "Co-authored ISBN publication on computer-vision accessibility interfaces.",
  },
];

export const leadership: LeadershipItem[] = [
  {
    id: 1,
    role: "Head of Karang Taruna Bandung",
    organization: "Youth Organization — Bandung",
    period: "2020 – 2024",
  },
  {
    id: 2,
    role: "Independence Day Committee Chairman",
    organization: "Karang Taruna Kabupaten Bandung",
    period: "2018 – 2020",
  },
];

export const aboutMe = {
  images: [
    "https://ik.imagekit.io/ciev6dpgs/portfolio/me2.jpg",
    "https://ik.imagekit.io/ciev6dpgs/portfolio/m3.jpeg",
    "https://ik.imagekit.io/ciev6dpgs/portfolio/m2.jpeg",
    "https://ik.imagekit.io/ciev6dpgs/portfolio/hoby.jpeg",
  ],
  story:
    "Full-Stack Web Developer | Software Developer | UI/UX & System Engineer based in Bandung, West Java, Indonesia.",
  stats: [
    { label: "GPA (Cum Laude)", value: "3.53" },
    { label: "TOEIC Score", value: "625" },
    { label: "Selected Works", value: "21" },
  ],
};

export const profileData = {
  fullName: "Haryadi Yusuf",
  birthday: "14 MARCH 2002",
  phoneNumber: "+62 851-3727-0793",
  professionalTitle: [
    "Full-Stack Web Developer",
    "Software Developer",
    "UI/UX & System Engineer",
  ],
  education: [
    {
      degree: "Bachelor of Applied Informatics Engineering (D4)",
      institution: "Universitas Logistik dan Bisnis Internasional (ULBI), Bandung",
      year: "2020 – 2024",
      honors: "GPA 3.53/4.00 (Cum Laude)",
    },
    {
      degree: "Computer & Network Engineering (TKJ)",
      institution: "SMKN 2 Baleendah (Vocational High School)",
      year: "2017 – 2020",
      honors: "",
    },
  ],
  location: {
    city: "Bandung",
    province: "West Java",
    country: "Indonesia",
  },
  contactAndLinks: {
    phone: "085137270793",
    whatsapp: "6285137270793",
    email: "haryadiyusuf61@gmail.com",
    linkedin: "https://www.linkedin.com/in/haryadi-yusuf-491a50124/",
    github: "https://github.com/haryadi14",
    portfolio: "https://portfolio-lilac-omega-8mbzhyjm6s.vercel.app",
  },
};

export const activities: ActivityItem[] = [
  {
    id: 1,
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/activity/me.jpg",
    title: "O2SN SMK Province",
    date: "May 2019",
    desc: "Representing the school in the provincial level O2SN vocational school championship.",
  },
  {
    id: 2,
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/activity/hobi.jpg",
    title: "Futsal Liga Pelajar",
    date: "August 2019",
    desc: "3rd Champion in the pre-school league throughout Bandung Regency.",
  },
  {
    id: 3,
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/activity/3.jpg",
    title: "Youth Organization",
    date: "December 2020",
    desc: "Leadership and community awards in village youth organization (Karang Taruna).",
  },
  {
    id: 4,
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/activity/9.jpg",
    title: "Hobbies",
    date: "December 2019",
    desc: "Performed as a guitarist at a village event.",
  },
  {
    id: 5,
    image: "https://ik.imagekit.io/ciev6dpgs/portfolio/activity/_1775305.JPG",
    title: "MSIB Batch 6",
    date: "July 2024",
    desc: "Graduation MSIB Batch 6.",
  },
  {
    id: 6,
    image:
      "https://ik.imagekit.io/ciev6dpgs/portfolio/activity/WhatsApp%20Image%202026-05-20%20at%2019.07.20%20(1).jpeg",
    title: "Graduation",
    date: "December 2024",
    desc: "Graduation with family — ULBI Bandung.",
  },
];

export const contactInfo = {
  ctaTitle: "Have a Project Idea?",
  ctaSubtitle:
    "Let's collaborate to build reliable web applications, CMS platforms, and automated workflows. Open to full-time roles and technical collaborations.",
};
