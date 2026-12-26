import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://portfolio-lilac-omega-8mbzhyjm6s.vercel.app";
const siteTitle =
  "Haryadi Yusuf — Full-Stack Web Developer | Software & System Engineer";
const siteDescription =
  "Portfolio of Haryadi Yusuf, a Full-Stack Web Developer and Applied Informatics Engineering graduate (Cum Laude, GPA 3.53/4.00) based in Bandung, Indonesia. Building web applications, Admin CMS platforms, relational databases, and Linux VPS deployments.";
const ogImage =
  "https://ik.imagekit.io/ciev6dpgs/portfolio/barokah.png";

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Haryadi Yusuf",
    "Full-Stack Web Developer",
    "Software Developer",
    "UI/UX & System Engineer",
    "React",
    "TypeScript",
    "Node.js",
    "Express.js",
    "PHP",
    "Laravel",
    "CodeIgniter",
    "Golang",
    "PostgreSQL",
    "MySQL",
    "Supabase",
    "Linux VPS",
    "Nginx",
    "Bandung",
    "Portfolio",
  ],
  authors: [{ name: "Haryadi Yusuf", url: "https://github.com/haryadi14" }],
  creator: "Haryadi Yusuf",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName: "Haryadi Yusuf Portfolio",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Haryadi Yusuf — Full-Stack Web Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#09090B] text-[#FAFAFA] antialiased selection:bg-emerald-500/25 selection:text-emerald-200 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
