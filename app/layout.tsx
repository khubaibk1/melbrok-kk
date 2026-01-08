import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Melbrok Technologies | IT Services, AI Solutions, Web & App Development",
  description:
    "Melbrok Technologies is a leading IT company providing AI solutions, software development, web development, app development, cloud services, cybersecurity, and digital transformation. Trusted global technology partner for businesses.",
  keywords: [
    "Melbrok",
    "Melbrok Technologies",
    "Melbrok Tech",
    "Melbrok AI",
    "Melbrok Solutions",
    "Melbrok Labs",
    "Melbrok IT Company",
    "Melbrok Technology Solutions",
    "Melbrok Software House",
    "Melbrok Digital Agency",
    "Melbrook Technologies", 
    "Melbrook Tech",
    "Melbrok Pakistan",
    "Melbrok Dubai",

    // IT / Tech Terms
    "IT services",
    "IT solutions",
    "technology solutions",
    "software development",
    "web development company",
    "app development company",
    "mobile app development",
    "custom software development",
    "enterprise software",

    // AI keywords
    "AI company",
    "AI development",
    "machine learning solutions",
    "deep learning solutions",
    "AI automation",
    "AI consulting",
    "AI powered solutions",

    // Cybersecurity
    "cybersecurity services",
    "penetration testing",
    "security audits",
    "network security",
    "data protection",

    // Cloud & Infrastructure
    "cloud services",
    "cloud computing",
    "devops services",
    "cloud migration",

    // More digital solutions
    "digital transformation",
    "IT consulting",
    "SaaS development",
    "ecommerce development",
    "UI UX design",
    "system architecture",

    // General ranking support
    "best IT company",
    "top software house",
    "technology partner",
    "digital solutions provider"
  ],

   icons: {
    icon: "/favicon.ico", // Ensure you have this file in your 'public' folder
    shortcut: "/favicon.ico",
    apple: "https://www.melbrok.com/melbrok-icon.png", // Optional, for iPhones
  },
  openGraph: {
    title: "Melbrok Technologies - Leading IT & AI Solutions",
    description:
      "Melbrok Technologies delivers next-level IT services including AI solutions, web development, app development, cybersecurity, cloud computing, and enterprise technology.",
    url: "https://melbrok.com",
    siteName: "Melbrok Technologies",
     images: [
      {
        url: 'https://www.melbrok.com/melbrok-icon.png', // Ideally add an OG image too
        width: 1200,
        height: 630,
        alt: 'Melbrok Technologies Banner',
      },
    ],
    type: "website"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    }
  },
  generator: "v0.app"
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geist.className} bg-black text-white`}>{children}</body>
    </html>
  )
}
