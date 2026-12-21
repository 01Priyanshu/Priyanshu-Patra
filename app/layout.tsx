import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import ScrollProgress from "@/components/scroll-progress"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Priyanshu Patra | Data Analyst & Data Scientist",
  description:
    "Priyanshu Patra is a graduate student in Data Science, Analytics and Engineering at Arizona State University, specializing in data analytics, business intelligence, statistical modeling, database optimization and applied AI.",
  keywords: [
    "Priyanshu Patra",
    "Data Analyst",
    "Data Scientist",
    "Business Intelligence",
    "Arizona State University",
    "Power BI",
    "SQL",
    "Python",
    "Machine Learning",
  ],
  authors: [{ name: "Priyanshu Patra" }],
  openGraph: {
    title: "Priyanshu Patra | Data Analyst & Data Scientist",
    description:
      "Priyanshu Patra is a graduate student in Data Science, Analytics and Engineering at Arizona State University, specializing in data analytics, business intelligence, statistical modeling, database optimization and applied AI.",
    url: "https://01priyanshu.github.io/Priyanshu-Patra",
    siteName: "Priyanshu Patra Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Priyanshu Patra | Data Analyst & Data Scientist",
    description:
      "MS Data Science, Analytics and Engineering candidate at Arizona State University specializing in data analytics, BI, database optimization, and applied AI.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <ScrollProgress />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
