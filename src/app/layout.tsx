import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/context/ThemeContext";
import ThemeContentWrapper from "@/components/ThemeContentWrapper";

const inter = Inter({ subsets: ["latin"], display: "swap", preload: false });

const SITE_URL = "https://omkar-kallekar.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fffffc" },
    { media: "(prefers-color-scheme: dark)", color: "#121124" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Omkar Kallekar | React.js, TypeScript & Full-Stack Developer",
    template: "%s | Omkar Kallekar",
  },
  description:
    "Omkar Kallekar is an Associate Software Engineer in Bengaluru, India with 2 years of experience building React.js, TypeScript, JavaScript, and Node.js web apps.",
  keywords: [
    "Omkar Kallekar",
    "React Developer",
    "React.js Developer",
    "Frontend Developer",
    "Full Stack Developer",
    "Software Engineer",
    "TypeScript Developer",
    "JavaScript Developer",
    "Node.js Developer",
    "React Developer in Bengaluru",
    "Frontend Developer in Bangalore",
    "Remote React Developer",
  ],
  authors: [{ name: "Omkar Kallekar", url: SITE_URL }],
  creator: "Omkar Kallekar",
  publisher: "Omkar Kallekar",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/images/profile-img.jpg",
  },
  openGraph: {
    title: "Omkar Kallekar | React.js, TypeScript & Full-Stack Developer",
    description:
      "Associate Software Engineer in Bengaluru with 2 years of experience specializing in React.js, TypeScript, JavaScript, Node.js, and Express.js.",
    url: `${SITE_URL}/`,
    siteName: "Omkar Kallekar Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Omkar Kallekar | React.js, TypeScript & Full-Stack Developer",
    description:
      "Associate Software Engineer in Bengaluru with 2 years of experience building scalable web applications with React.js, TypeScript, and Node.js.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const storedTheme = localStorage.getItem('theme');
                const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (storedTheme === 'dark' || (!storedTheme && systemPrefersDark)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          <Navbar />
          <ThemeContentWrapper>
            <main className="min-h-screen">{children}</main>
            <Footer />
          </ThemeContentWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
