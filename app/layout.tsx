import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import PersonSchema from "@/components/PersonSchema";

const siteUrl = "https://rouzbehattar.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Rouzbeh Attar Madraki | Full-Stack Software Engineer",
    template: "%s | Rouzbeh Attar Madraki",
  },

  description:
    "Rouzbeh Attar Madraki | Full-Stack Software Engineer specializing in Next.js, React, Laravel, PHP, MySQL, responsive web applications, and REST API development.",

  applicationName: "Rouzbeh Attar Madraki Portfolio",

  alternates: {
    canonical: "/",
  },

  keywords: [
    "Ruzbe Attar",
    "Rouzbeh Attar",
    "Rouzbeh Attar Madraki",
    "Rouzbeh Attar Software Engineer",
    "Rouzbeh Attar Full Stack Developer",
    "Full Stack Developer",
    "Software Engineer",
    "Next.js Developer",
    "React Developer",
    "Laravel Developer",
    "PHP Developer",
    "MySQL",
    "REST API Development",
  ],

  authors: [{ name: "Rouzbeh Attar Madraki" }],
  creator: "Rouzbeh Attar Madraki",
  publisher: "Rouzbeh Attar Madraki",

  openGraph: {
    type: "website",
    url: "/",
    siteName: "Rouzbeh Attar Madraki",
    title: "Rouzbeh Attar Madraki | Full-Stack Software Engineer",
    description:
      "Explore the portfolio, projects, and technical work of Rouzbeh Attar Madraki.",
  },

  twitter: {
    card: "summary",
    title: "Rouzbeh Attar Madraki | Software Engineer",
    description:
      "Full-Stack Software Engineer specializing in Next.js, React, Laravel, and PHP.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <PersonSchema />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
