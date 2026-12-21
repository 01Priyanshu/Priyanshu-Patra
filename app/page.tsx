"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  Github,
  Linkedin,
  Mail,
  BarChart2,
  Database,
  Brain,
  Code,
  Star,
  Award,
  Zap,
  Terminal,
  Server,
  Monitor,
  ChevronUp,
  ChevronDown,
  ArrowUp,
  Download,
  Eye,
  Phone,
  MapPin,
  GraduationCap,
  BookOpen,
  FolderCode,
  Menu,
  X,
} from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ContactForm from "@/components/contact-form"
import TypingAnimation from "@/components/typing-animation"
import SocialSidebar from "@/components/social-sidebar"
import CertificatesTimeline from "@/components/certificates-timeline"
import CertificatePreview from "@/components/certificate-preview"
import CodeEditor from "@/components/code-editor"

import ColorTransition from "@/components/color-transition"
import ParticlesBackground from "@/components/particles-background"
// Update the import section to include the ResumePreview component
import ProjectCard from "@/components/project-card"
import PriyanshuBot from "@/components/priyanshu-bot"
import { getImagePath } from "@/lib/utils"

export default function Home() {
  const [activeSection, setActiveSection] = useState("about")
  const [showScrollToTop, setShowScrollToTop] = useState(false)
  const [activeProjectField, setActiveProjectField] = useState("all")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Define the order of sections for navigation
  const sectionOrder = ["about", "education", "experience", "skills", "projects", "contact"]

  const projectFields = [
    { id: "bi", label: "Business Intelligence & Dashboards" },
    { id: "data-science", label: "Data Science & Database Systems" },
    { id: "ai-ir", label: "Agentic AI, NLP & Retrieval" },
    { id: "ml-cv", label: "Applied ML & Computer Vision" },
    { id: "web-cloud", label: "Full-Stack & Cloud Applications" },
  ]

  // Function to scroll to a specific section
  const scrollToSection = (section: string) => {
    setActiveSection(section)
    setMobileMenuOpen(false)
    const element = document.getElementById(section)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  // Function to navigate up or down between sections
  const navigateSection = (dir: "next" | "prev") => {
    const currentIndex = sectionOrder.indexOf(activeSection)

    if (dir === "next") {
      if (currentIndex < sectionOrder.length - 1) {
        scrollToSection(sectionOrder[currentIndex + 1])
      } else {
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" })
      }
    } else {
      if (currentIndex > 0) {
        scrollToSection(sectionOrder[currentIndex - 1])
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
    }
  }

  // Track active section and scroll-to-top visibility on vertical scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollToTop(window.scrollY > 300)

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection(sectionOrder[sectionOrder.length - 1])
        return
      }

      const scrollPosition = window.scrollY + window.innerHeight * 0.35
      for (let i = sectionOrder.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionOrder[i])
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionOrder[i])
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Function to handle section change
  const handleSectionChange = (section: string) => {
    scrollToSection(section)
  }

  // Featured and categorized projects data
  const projects = [
    // ===== DATA SCIENCE & DATABASE SYSTEMS =====
    {
      title: "IndexMaxxer - Database Workload Analyzer & Index Advisor",
      duration: "Aug 2026 - Dec 2026",
      problem: "Inefficient SQL queries and inadequate indexing increase database response times and resource consumption.",
      metrics: [
        { label: "63.7% lower est. query cost", kind: "Experimental" as const },
        { label: "29.2% lower composite read time", kind: "Experimental" as const },
        { label: "25.5% lower retail read time", kind: "Experimental" as const },
        { label: "1M orders & 541,909 txns", kind: "Scale" as const },
      ],
      description:
        "Contributed to PostgreSQL composite index experiments with HypoPG that cut estimated query cost by 63.7% and measured read time by 29.2% on evaluated workloads, plus benchmarks up to 1M orders and 541,909 retail transactions (-25.5% measured read time).",
      practicalValue:
        "Supports database query efficiency, indexing decisions, workload analysis, and reporting performance. Numbers reflect experimental team-level benchmark evaluations.",
      image: "/images/indexmaxxer.jpg",
      tags: ["Python", "SQL", "PostgreSQL", "HypoPG"],
      category: "data-science",
      github: "https://github.com/01Priyanshu/indexmaxxer",
      demo: "https://github.com/01Priyanshu/indexmaxxer",
    },
    {
      title: "Urban vs. Rural Energy Intensity Analysis",
      duration: "Aug 2025 - Dec 2025",
      problem: "Understanding regional differences in energy consumption and identifying areas with greater energy-efficiency needs.",
      metrics: [
        { label: "96% higher rural intensity (1,026 vs 524)", kind: "Finding" as const },
        { label: "~101% higher rural fuel use", kind: "Finding" as const },
        { label: "15 AZ counties (12 rural, 3 urban)", kind: "Scale" as const },
      ],
      description:
        "Integrated NREL and USDA datasets across 15 Arizona counties using Statsmodels and GeoPandas choropleth maps, finding 96% higher per-capita energy intensity (1,026 vs 524) and ~101% higher transportation fuel consumption across 12 rural vs 3 urban counties.",
      practicalValue:
        "Supports regional energy analysis, transportation planning, and targeted efficiency recommendations based on observed statistical associations rather than causal claims.",
      image: "/images/energy-intensity.png",
      tags: ["Python", "Pandas", "Statsmodels", "GeoPandas", "Matplotlib"],
      category: "data-science",
      github: "https://github.com/01Priyanshu/Urban-vs.-Rural-Energy-Intensity-and-Efficiency",
      demo: "https://colab.research.google.com/drive/1TmBxNbwtYn8BBB0CGc_fwYx-E64ULyeK?usp=sharing",
    },
    {
      title: "E-Commerce Intelligence & Recommendation Platform",
      description:
        "Built an end-to-end ML-powered e-commerce analytics and recommendation system with 5 models, automated ETL pipelines, Streamlit dashboards, and FastAPI prediction endpoints.",
      image: "/images/ecommerce-recommendation.jpg",
      tags: ["Python", "FastAPI", "Streamlit", "MLflow", "PostgreSQL"],
      category: "data-science",
      github: "https://github.com/01Priyanshu/Enterprise-E-Commerce-Intelligence-Recommendation-Platform",
      demo: "https://github.com/01Priyanshu/Enterprise-E-Commerce-Intelligence-Recommendation-Platform",
    },
    {
      title: "Wine Quality Analysis",
      description:
        "Performed exploratory data analysis and predictive modeling to identify key chemical properties driving wine quality.",
      image: "/images/wine-quality.png",
      tags: ["Data Analysis", "Machine Learning", "Python", "EDA"],
      category: "data-science",
      github: "https://github.com/01Priyanshu/AI-Mini-Project",
      demo: "https://github.com/01Priyanshu/AI-Mini-Project",
    },
    // ===== AGENTIC AI, NLP & RETRIEVAL =====
    {
      title: "AI Data Analyst Agent - Google & Kaggle Capstone",
      duration: "Jun 2026 - Jul 2026",
      problem: "Traditional data analysis often requires technical SQL skills and repetitive manual data exploration.",
      metrics: [
        { label: "5 automated profiling ops", kind: "Capability" as const },
        { label: "4 visualization types", kind: "Capability" as const },
        { label: "Natural language to SQL", kind: "Capability" as const },
      ],
      description:
        "Automated 5 data profiling operations (missing values, duplicates, types, unique counts, summary statistics) and translated natural language questions into executable SQL via Gemini and SQLite across 4 chart types. Deployed on Google Cloud Run.",
      practicalValue:
        "Enables nontechnical users to explore structured CSV datasets using plain language and reduces routine manual SQL querying.",
      image: "/images/ai-data-analyst-agent.jpg",
      tags: ["Python", "SQL", "Gemini API", "Flask", "Pandas", "SQLite", "GCP"],
      category: "ai-ir",
      github: "https://github.com/01Priyanshu/ai-data-analyst-agent",
      demo: "https://ai-data-analyst-agent-378676488889.us-east1.run.app/",
    },
    {
      title: "Multimodal Reasoning-Intensive Retrieval (MMR)",
      duration: "Aug 2026 - Dec 2026",
      problem: "AI-generated query rewriting can lose important textual or visual evidence, reducing retrieved document relevance.",
      metrics: [
        { label: "73.4% relative nDCG@10 gain (35.4 to 61.4)", kind: "Evaluation" as const },
        { label: "42,000+ benchmark documents", kind: "Scale" as const },
        { label: "168 design & traffic queries", kind: "Scale" as const },
      ],
      description:
        "Contributed to a 42,000+ document retrieval benchmark where team 7B query rewriting improved BM25 nDCG@10 by 73.4% (35.4 to 61.4). Personally built evidence-anchor validation and automated fallback across 168 design and traffic queries to preserve baseline performance when rewrites dropped key evidence.",
      practicalValue:
        "Improves reliability of AI search and knowledge retrieval systems while protecting against query-rewrite information loss.",
      image: "/images/mmr-retrieval.jpg",
      tags: ["Python", "NLP", "Machine Learning", "Information Retrieval"],
      category: "ai-ir",
      github: "https://github.com/HectorHernandez1/CSE576-project",
      demo: "https://github.com/HectorHernandez1/CSE576-project",
    },
    {
      title: "MA-Rank - Multi-Agent Resume Screening System",
      duration: "Feb 2026 - May 2026",
      problem: "Keyword-only resume screening can miss relevant transferable skills and semantic matches against job criteria.",
      metrics: [
        { label: "0.80 Precision@10 (vs 0.50 BM25)", kind: "Evaluation" as const },
        { label: "60% relative gain over BM25", kind: "Evaluation" as const },
        { label: "1,534 jobs & 500 resumes", kind: "Scale" as const },
      ],
      description:
        "Contributed to a multi-agent screening system combining semantic matching, skill extraction, and a Neo4j knowledge graph over 1,534 job postings and 500 augmented resumes - achieving 0.80 team Precision@10 vs 0.50 BM25 and 0.70 keyword matching.",
      practicalValue:
        "Contrasts lexical keyword lookup with graph-structured semantic candidate evaluation for more consistent screening.",
      image: "/images/ma-rank.png",
      tags: ["Python", "LangGraph", "Neo4j", "NLP", "Streamlit"],
      category: "ai-ir",
      github: "https://github.com/01Priyanshu/MA-Rank-Multi-Agent-Resume-Screening-and-Skill-Mining-System",
      demo: "https://ma-rank.streamlit.app/",
    },
    {
      title: "Annie AI - Local Voice Assistant and Workflow Automation",
      problem: "Desktop assistant workflows need dependable local wake-word capture, owner verification, and maintainable window state controls.",
      metrics: [
        { label: "Local Whisper & Ollama orchestration", kind: "Capability" as const },
        { label: "Automated pytest & GitHub Actions checks", kind: "Capability" as const },
      ],
      description:
        "Maintained personal assistant packaging (annie_core), avatar visibility and taskbar management refactors, wake-word profile configuration, and Whisper voice-owner checks atop the original desktop companion engine authored by Manas Khare (preserved in CREDITS.md and LICENSE).",
      practicalValue:
        "Delivers customizable local desktop automation with explicit open-source attribution separating original engine authorship from personal contributions.",
      image: "/images/annie-ai.svg",
      tags: ["Python", "Ollama", "Whisper", "GitHub Actions"],
      category: "ai-ir",
      github: "https://github.com/01Priyanshu/annie-ai",
      demo: "https://github.com/01Priyanshu/annie-ai",
    },
    {
      title: "Helpmate - Wellness Health Chatbot",
      description:
        "Developed an AI-driven chatbot providing health assistance and personalized wellness recommendations using NLP techniques.",
      image: "/images/helpmate-chatbot.png",
      tags: ["NLP", "AI", "Python", "Chatbot"],
      category: "ai-ir",
      github: "https://github.com/01Priyanshu/Helpmate-Chatbot",
      demo: "https://helpmate-chatbot.netlify.app/",
    },
    // ===== BUSINESS INTELLIGENCE & DASHBOARDS =====
    {
      title: "E-Commerce Sales Analysis Dashboard",
      duration: "Jun 2026 - Jul 2026",
      problem: "Scattered order and payment logs obscure category profitability, customer purchasing patterns, and regional sales performance.",
      metrics: [
        { label: "500 orders & 1,500 line items", kind: "Scale" as const },
        { label: "12-month sales & profit tracking", kind: "Capability" as const },
      ],
      description:
        "Built a Power BI data model analyzing 500 orders and 1,500 transaction line items across 12 months of revenue, profitability, customer purchasing, payment mode, and geographic trends using custom DAX KPIs.",
      practicalValue:
        "Equips business stakeholders with interactive sales reporting, margin monitoring, and operational KPI visibility.",
      image: "/images/ecommerce-sales-dashboard.png",
      tags: ["Power BI", "DAX", "Data Modeling"],
      category: "bi",
      github: "https://github.com/01Priyanshu/Ecommerce-sales-analysis",
      demo: "https://github.com/01Priyanshu/Ecommerce-sales-analysis",
    },
    {
      title: "British Airways Reviews Analysis",
      problem: "Service teams need clear visibility into dissatisfaction drivers across aircraft types, regions, and service dimensions.",
      metrics: [
        { label: "1,324 customer reviews analyzed", kind: "Scale" as const },
        { label: "752 non-recommended (~56.8%)", kind: "Finding" as const },
        { label: "7 service quality metrics", kind: "Capability" as const },
      ],
      description:
        "Created an interactive Tableau workbook evaluating 1,324 customer reviews across 7 service quality metrics, highlighting 752 non-recommended reviews (~56.8%) segmented by aircraft type, country, and monthly trends.",
      practicalValue:
        "Turns unstructured customer review ratings into actionable service performance diagnostics.",
      image: "/images/british-airways-dashboard.png",
      tags: ["Tableau", "Data Visualization", "Exploratory Data Analysis"],
      category: "bi",
      github: "https://github.com/01Priyanshu/british-airways-reviews-tableau",
      demo: "https://github.com/01Priyanshu/british-airways-reviews-tableau",
    },
    {
      title: "Call Centre Performance Dashboard",
      description:
        "Excel dashboard tracking call centre KPIs (call volume, avg handle time, customer satisfaction, agent performance) using a Power Pivot data model and DAX measures across 4 sheets.",
      image: "/images/call-centre-dashboard.png",
      tags: ["Excel", "Power Pivot", "DAX"],
      category: "bi",
      github: "https://github.com/01Priyanshu/CallCentre_Performance_Dashboard",
      demo: "https://github.com/01Priyanshu/CallCentre_Performance_Dashboard",
    },
    {
      title: "Closing the Gap - Food Insecurity Dashboard",
      description:
        "Excel dashboard analyzing food insecurity and food bank coverage gaps across DC, Maryland, and Virginia (2014-2015) using PivotTables and a filled map.",
      image: "/images/food-insecurity-dashboard.png",
      tags: ["Excel", "Pivot Tables"],
      category: "bi",
      github: "https://github.com/01Priyanshu/CAFB-food-insecurity-dashboard",
      demo: "https://github.com/01Priyanshu/CAFB-food-insecurity-dashboard",
    },
    // ===== APPLIED ML & COMPUTER VISION =====
    {
      title: "AI-Powered Resume Screening System",
      problem: "Manual candidate screening requires repetitive parsing across unstructured resumes.",
      description:
        "Built a Python-based NLP pipeline streamlining 3 manual screening stages and exposing candidate scores and rankings through a Flask REST API for structured comparison.",
      image: "/images/resume-screening.png",
      tags: ["Python", "NLP", "Flask", "REST API"],
      category: "ml-cv",
      github: "https://github.com/01Priyanshu/AI-Resume-Screening-and-Ranking-System",
      demo: "https://ai-resume-screening-omega.vercel.app/",
    },
    {
      title: "Diet Recommendation System",
      description:
        "Developed a personalized diet recommendation system using Nearest Neighbors cosine similarity, FastAPI, and Streamlit on 500K+ recipes.",
      image: "/images/diet-recommendation.png",
      tags: ["Machine Learning", "FastAPI", "Streamlit", "Python"],
      category: "ml-cv",
      github: "https://github.com/01Priyanshu/Diet-Recommendation-System",
      demo: "https://diet-recommendation-system.streamlit.app/",
    },
    {
      title: "OCR Based Food Allergen Detection and Recommendation System",
      description:
        "Designed a system to detect allergens from food labels using OCR and provide safe alternative recommendations.",
      image: "/images/food-allergen.png",
      tags: ["OCR", "Python", "Flask", "AI"],
      category: "ml-cv",
      github: "https://github.com/01Priyanshu/OCR-Based-Food-Allergen-Detection-and-Recommendation-System",
      demo: "https://github.com/01Priyanshu/OCR-Based-Food-Allergen-Detection-and-Recommendation-System",
    },
    // ===== FULL-STACK & CLOUD APPLICATIONS =====
    {
      title: "WeatherVibe - Live Weather Dashboard",
      description:
        "Designed and deployed a real-time weather dashboard featuring city search, 7-day forecast, UV index tracking, and animated glassmorphism UI. Deployed on Google Cloud Run.",
      image: "/images/weathervibe.jpg",
      tags: ["HTML", "CSS", "JavaScript", "Open-Meteo API"],
      category: "web-cloud",
      github: "https://github.com/01Priyanshu",
      demo: "https://github.com/01Priyanshu",
    },
    {
      title: "Finance Tracker",
      problem: "Individual income, expense, and budget workflows are often fragmented across disconnected tools.",
      metrics: [
        { label: "4 workflows consolidated into 1 app", kind: "Capability" as const },
        { label: "JWT & RBAC security controls", kind: "Capability" as const },
      ],
      description:
        "Consolidated 4 personal financial management workflows into 1 MERN and Recharts web application with JWT authentication and role-based access control for user-level data isolation.",
      image: "/images/finance-tracker.png",
      tags: ["MongoDB", "Express.js", "React", "Node.js", "Recharts"],
      category: "web-cloud",
      github: "https://github.com/01Priyanshu/Finance-Tracker-A-Smart-Personal-Finance-Management-System",
      demo: "https://finance-tracker-dev.vercel.app/",
    },
  ]

  // Background color transitions
  const backgroundColors = [
    "hsl(222, 47%, 11%)", // Default background
    "hsl(230, 47%, 13%)", // Slightly bluer
    "hsl(240, 47%, 15%)", // More purple
    "hsl(250, 47%, 13%)", // Deep purple
    "hsl(220, 47%, 11%)", // Back to default
  ]

  return (
    <div className="flex min-h-screen flex-col bg-background overflow-x-clip">

      {/* Color Transition Background */}
      <ColorTransition colors={backgroundColors} duration={20} />

      {/* Particles Background */}
      <ParticlesBackground />

      {/* Background Elements */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        {/* Aurora glow blobs */}
        <div className="aurora-glow" style={{ background: "hsl(0, 84%, 62%)", top: "10%", left: "15%" }} />
        <div className="aurora-glow" style={{ background: "hsl(270, 80%, 60%)", top: "60%", right: "10%", animationDelay: "3s" }} />
        <div className="aurora-glow" style={{ background: "hsl(25, 95%, 55%)", bottom: "20%", left: "40%", animationDelay: "6s" }} />
        <motion.div
          className="absolute inset-0 opacity-8"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,59,48,0.15) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
          animate={{
            scale: [1, 1.08, 1],
            rotate: [0, 3, 0],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,59,48,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,59,48,0.08) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
          animate={{
            x: [0, 20, 0],
            y: [0, 10, 0],
          }}
          transition={{
            duration: 30,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />
      </div>

      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 shadow-lg shadow-black/20">
        <div className="container px-4 md:px-6 flex h-16 items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <Link href="/" className="flex items-center gap-2 font-bold text-lg sm:text-xl group cursor-hover">
              <Terminal className="h-5 w-5 text-primary group-hover:animate-bounce-slow transition-colors shrink-0" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary animate-gradient bg-size-200 whitespace-nowrap">
                Priyanshu Patra
              </span>
            </Link>
          </motion.div>

          {/* Navigation */}
          <nav className="hidden md:flex gap-6">
            {sectionOrder.map((section, index) => (
              <motion.button
                key={section}
                onClick={() => handleSectionChange(section)}
                className={`nav-item text-sm font-medium transition-all duration-300 cursor-hover ${
                  activeSection === section ? "text-primary" : ""
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
                {activeSection === section && (
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-primary"
                    layoutId="underline"
                    style={{ width: "100%" }}
                  />
                )}
              </motion.button>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 sm:gap-4"
          >
            <Link
              href="https://github.com/01Priyanshu"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-125 magnetic-item cursor-hover"
            >
              <Github className="h-5 w-5 hover:text-primary transition-colors" />
              <span className="sr-only">GitHub</span>
            </Link>
            <Link
              href="https://www.linkedin.com/in/priyanshu-patra-01gg"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-125 magnetic-item cursor-hover"
            >
              <Linkedin className="h-5 w-5 hover:text-primary transition-colors" />
              <span className="sr-only">LinkedIn</span>
            </Link>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                className="hidden md:flex bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 neon-glow cursor-hover"
                onClick={() => handleSectionChange("contact")}
              >
                <Mail className="mr-2 h-4 w-4" />
                Contact Me
              </Button>
            </motion.div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden p-2 rounded-lg border border-primary/20 bg-primary/10 text-foreground hover:bg-primary/20 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </motion.div>
        </div>

        {/* Mobile / Tablet Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-background/95 backdrop-blur-xl px-4 py-4 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {sectionOrder.map((section) => (
                <button
                  key={section}
                  onClick={() => handleSectionChange(section)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium text-left transition-colors ${
                    activeSection === section
                      ? "bg-primary/20 text-primary border border-primary/30"
                      : "bg-primary/5 text-foreground hover:bg-primary/10"
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 relative">
        {/* Social Sidebar */}
        <SocialSidebar />

        {/* Up/Down Vertical Section Navigation Buttons & Indicators (Desktop & Tablet) */}
        <div className="hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2 rounded-full bg-background/70 backdrop-blur-md border border-primary/20 p-1.5 shadow-lg">
          <motion.button
            onClick={() => navigateSection("prev")}
            aria-label="Scroll to previous section"
            title="Previous section"
            className="p-2 rounded-full bg-primary/20 hover:bg-primary/40 transition-colors cursor-hover"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronUp className="h-5 w-5 text-primary" />
          </motion.button>

          <div className="flex flex-col items-center gap-2 py-1">
            {sectionOrder.map((section) => (
              <motion.button
                key={section}
                onClick={() => handleSectionChange(section)}
                aria-label={`Jump to ${section} section`}
                title={section.charAt(0).toUpperCase() + section.slice(1)}
                className={`w-2.5 h-2.5 rounded-full cursor-hover ${
                  activeSection === section ? "bg-primary" : "bg-primary/30 hover:bg-primary/60"
                }`}
                whileHover={{ scale: 1.25 }}
                whileTap={{ scale: 0.9 }}
                animate={activeSection === section ? { scale: [1, 1.25, 1] } : {}}
                transition={{ duration: 0.4 }}
              />
            ))}
          </div>

          <motion.button
            onClick={() => navigateSection("next")}
            aria-label="Scroll to next section"
            title="Next section"
            className="p-2 rounded-full bg-primary/20 hover:bg-primary/40 transition-colors cursor-hover"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronDown className="h-5 w-5 text-primary" />
          </motion.button>
        </div>

        {/* Compact Up/Down Navigation Pill (Mobile) */}
        <div className="flex md:hidden fixed bottom-4 left-4 z-40 flex-col items-center gap-1.5 rounded-full bg-background/85 backdrop-blur-md border border-primary/25 p-1 shadow-lg">
          <button
            type="button"
            onClick={() => navigateSection("prev")}
            aria-label="Scroll to previous section"
            className="p-2 rounded-full bg-primary/20 active:bg-primary/40 transition-colors"
          >
            <ChevronUp className="h-4 w-4 text-primary" />
          </button>
          <button
            type="button"
            onClick={() => navigateSection("next")}
            aria-label="Scroll to next section"
            className="p-2 rounded-full bg-primary/20 active:bg-primary/40 transition-colors"
          >
            <ChevronDown className="h-4 w-4 text-primary" />
          </button>
        </div>

        {/* Back to Top Button */}
        {showScrollToTop && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            title="Back to top"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-20 right-4 md:bottom-24 md:right-6 z-40 p-3 rounded-full bg-background/85 backdrop-blur-md border border-primary/30 hover:bg-primary/20 shadow-lg shadow-primary/10 transition-colors cursor-hover"
          >
            <ArrowUp className="h-5 w-5 text-primary" />
          </motion.button>
        )}

        {/* Interactive Portfolio Assistant Bot */}
        <PriyanshuBot onNavigateSection={handleSectionChange} />

        {/* Section Content - Vertical Scrolling */}
        <div className="relative w-full">
          {/* About/Hero Section */}
          <div id="about" className="scroll-mt-16">
            <div>
              <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-primary/10 via-background to-secondary/10 animate-gradient relative overflow-hidden">
                <div className="absolute inset-0 bg-grid"></div>
                <div className="absolute inset-0 bg-code opacity-30"></div>
                <div className="container px-4 md:px-6 relative z-10">
                  <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
                    <motion.div
                      className="flex flex-col justify-center space-y-4"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <div className="space-y-2">
                        <motion.h1
                          className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-gradient"
                          initial={{ opacity: 0, x: -50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                        >
                          Priyanshu Patra
                        </motion.h1>
                        <motion.p
                          className="text-lg sm:text-xl text-foreground/90 font-medium"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.8, delay: 0.4 }}
                        >
                          Data Analyst | Data Scientist | MS Data Science, Analytics and Engineering at Arizona State University
                        </motion.p>
                      </div>
                      <motion.div
                        className="max-w-[650px]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                      >
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                          I transform complex datasets into actionable insights through data analytics, business
                          intelligence, statistical modeling and intelligent automation. My work focuses on solving
                          practical problems, improving data quality and delivering measurable outcomes through Python,
                          SQL, Power BI and machine learning.
                        </p>

                        <div className="flex items-center gap-2.5 mt-4 text-sm font-medium text-emerald-400">
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
                          <span>Graduating May 2027 - Actively seeking full-time entry-level opportunities across the United States</span>
                        </div>

                        <div className="flex flex-wrap gap-3 mt-5">
                          <Button
                            onClick={() => handleSectionChange("projects")}
                            className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20 glow-on-hover liquid-button font-semibold"
                          >
                            <FolderCode className="mr-2 h-4 w-4" />
                            View Projects
                          </Button>
                          <Button
                            asChild
                            variant="outline"
                            className="border-primary/40 hover:border-primary hover:bg-primary/10 transition-all duration-300"
                          >
                            <a
                              href={getImagePath("/Priyanshu_Patra_Resume.pdf")}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              View Resume
                            </a>
                          </Button>
                          <Button
                            asChild
                            variant="outline"
                            className="border-primary/40 hover:border-primary hover:bg-primary/10 transition-all duration-300"
                          >
                            <a
                              href={getImagePath("/Priyanshu_Patra_Resume.pdf")}
                              download="Priyanshu_Patra_Resume.pdf"
                            >
                              <Download className="mr-2 h-4 w-4" />
                              Download Resume
                            </a>
                          </Button>
                          <Button
                            onClick={() => handleSectionChange("contact")}
                            variant="outline"
                            className="border-primary/40 hover:border-primary hover:bg-primary/10 transition-all duration-300"
                          >
                            <Mail className="mr-2 h-4 w-4" />
                            Contact
                          </Button>
                        </div>

                        <div className="flex items-center gap-5 mt-5">
                          <a
                            href="https://github.com/01Priyanshu"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 text-sm"
                          >
                            <Github className="h-5 w-5" />
                            <span>GitHub</span>
                          </a>
                          <a
                            href="https://www.linkedin.com/in/priyanshu-patra-01gg"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 text-sm"
                          >
                            <Linkedin className="h-5 w-5" />
                            <span>LinkedIn</span>
                          </a>
                        </div>
                      </motion.div>
                    </motion.div>
                    <motion.div
                      className="flex items-center justify-center"
                      initial={{ opacity: 0, scale: 0.8, rotateY: 30 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
                    >
                      <div className="relative flex items-center justify-center">
                        {/* Simple profile image with subtle ring */}
                        <div className="relative">
                          <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-primary/30 via-primary/20 to-primary/30" />
                          <div className="absolute -inset-1 rounded-full bg-background" />
                          <Image
                            src={getImagePath("/images/profile.jpg")}
                            width={220}
                            height={220}
                            alt="Profile"
                            className="rounded-full relative z-10"
                          />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </section>

              <section className="w-full py-12 md:py-24 lg:py-32 bg-background relative">
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/5 to-transparent"></div>
                <div className="absolute inset-0 bg-circuit opacity-30"></div>
                <div className="container px-4 md:px-6 relative z-10">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* About Me Column */}
                    <motion.div
                      className="flex flex-col space-y-4"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      <div className="space-y-4 text-left md:text-center">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-gradient">About Me</h2>
                        <div className="space-y-4 text-muted-foreground md:text-lg leading-relaxed">
                          <p>
                            I am currently pursuing a Master of Science in Data Science, Analytics and Engineering (Computing and Decision Analytics concentration) at Arizona State University with a 3.63/4.0 GPA, graduating in May 2027. Earlier, I completed my Bachelor of Technology in Computer Science and Engineering at SRM Institute of Science and Technology in May 2024.
                          </p>
                          <p>
                            Across university employment as an Instructional Assistant and Grader at ASU, project-based internships, and independent engineering projects, my focus has been turning messy data into reliable insights and measurable results. My interests center on data analysis, business intelligence, database optimization, statistical modeling, and practical AI applications.
                          </p>
                          <p>
                            Upon graduating in May 2027, I am seeking full-time entry-level roles across the United States in data analytics, business intelligence, data science, data engineering, and machine learning.
                          </p>
                        </div>
                      </div>

                      {/* Remove the "My Journey" section */}
                    </motion.div>

                    {/* Code Editor Column */}
                    <motion.div
                      className="flex flex-col space-y-4 min-w-0"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    >
                      <CodeEditor
                        filename="portfolio_generator.py"
                        code={`import webbrowser

def portfolio():
  html_content = '''
  <!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8">
      <title>Priyanshu Patra - Portfolio</title>
      <style>
          body { font-family: Arial, sans-serif; background-color: #f3f4f6; color: #1f2937; text-align: center; padding: 20px; }
          h1 { font-size: 3rem; font-weight: bold; margin-bottom: 20px; }
          h2 { font-size: 2rem; font-weight: bold; margin: 40px 0 20px; }
          p, li { font-size: 1.2rem; line-height: 1.8; }
          .btn { display: inline-block; padding: 10px 20px; margin: 20px; text-decoration: none; border-radius: 8px; }
          .btn-primary { background-color: #2563eb; color: white; }
          .btn-secondary { background-color: #374151; color: white; }
          ul { list-style-type: disc; text-align: left; display: inline-block; }
      </style>
  </head>
  <body>
      <h1>Priyanshu Patra</h1>
      <p>Data Analyst &amp; Data Scientist pursuing an MS in Data Science, Analytics and Engineering (Computing and Decision Analytics) at Arizona State University, graduating May 2027.</p>

      <h2>Applied Experience &amp; Projects</h2>
      <p>Instructional Assistant (CSE 205) and Grader (CSE 511) at ASU. Hands-on work across PostgreSQL query optimization (IndexMaxxer), regional energy analytics, AI Data Analyst Agent, and multimodal retrieval (MMR).</p>

      <h2>Core Toolkit</h2>
      <ul>
          <li>Python, SQL, Pandas, NumPy &amp; Data Validation</li>
          <li>Power BI, Tableau, Excel, DAX &amp; KPI Reporting</li>
          <li>PostgreSQL, Query Optimization, Snowflake &amp; dbt</li>
          <li>Statistical Modeling, Machine Learning &amp; NLP</li>
          <li>AWS, Azure, GCP, Databricks &amp; Docker</li>
      </ul>

      <h2>Credentials</h2>
      <p>Databricks Academy Fundamentals Accreditation, Power BI for Data Analysts (Microsoft Press), and Microsoft AI &amp; ML Engineering (Coursera).</p>

      <a href="#projects" class="btn btn-primary">View My Work</a>
      <a href="#contact" class="btn btn-secondary">Contact Me</a>
  </body>
  </html>
  '''

  with open("portfolio.html", "w") as file:
      file.write(html_content)

  webbrowser.open("portfolio.html")

portfolio()`}
                      />
                    </motion.div>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Education Section */}
          <div id="education" className="scroll-mt-16">
            <div>
              <section className="w-full py-12 md:py-24 lg:py-32 bg-background relative">
                <div className="absolute inset-0 bg-circuit opacity-30"></div>
                <div className="container px-4 md:px-6 relative z-10">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Education Column */}
                    <div className="flex flex-col justify-start space-y-4">
                      <div className="space-y-2">
                        <motion.h3
                          className="text-2xl font-bold tracking-tighter flex items-center gap-2"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Award className="h-6 w-6 text-primary" />
                          <span>Education</span>
                        </motion.h3>
                        <ul className="space-y-4">
                          <motion.li
                            className="flex flex-col gap-2 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent hover-light transition-all duration-300 hover:translate-x-2 animated-border cursor-hover"
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(255, 59, 48, 0.2)" }}
                          >
                            <div className="flex items-center gap-3">
                              <Image
                                src={getImagePath("/images/asu-logo.png")}
                                alt="Arizona State University"
                                width={50}
                                height={50}
                                className="rounded-md bg-white p-1"
                              />
                              <div>
                                <div className="font-semibold">
                                  Master of Science in Data Science, Analytics and Engineering
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  Concentration: Computing and Decision Analytics
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  Arizona State University, Tempe, AZ, USA | Aug 2025 - May 2027 (Currently pursuing)
                                </div>
                                <p className="text-sm font-medium text-primary">GPA: 3.63/4.0</p>
                              </div>
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              <span className="font-medium text-primary">Relevant Coursework:</span> Data Processing at Scale, Database Implementation, Statistical Machine Learning, Data Mining, Data Visualization, Applied Statistics, Natural Language Processing and Information Retrieval
                            </div>
                          </motion.li>
                          <motion.li
                            className="flex flex-col gap-2 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent hover-light transition-all duration-300 hover:translate-x-2 animated-border cursor-hover"
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(255, 59, 48, 0.2)" }}
                          >
                            <div className="flex items-center gap-3">
                              <Image
                                src={getImagePath("/images/srm-logo.png")}
                                alt="SRM Institute of Science and Technology"
                                width={50}
                                height={50}
                                className="rounded-md bg-white p-1"
                              />
                              <div>
                                <div className="font-semibold">
                                  Bachelor of Technology in Computer Science and Engineering
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  SRM Institute of Science and Technology, Chennai, India | Sep 2020 - May 2024
                                </div>
                                <p className="text-sm font-medium text-primary">GPA: 3.58/4.0</p>
                              </div>
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              <span className="font-medium text-primary">Relevant Coursework:</span> Data Structures and Algorithms, Database Management Systems (DBMS), Object-Oriented Programming (OOP), Computer Networks, Artificial Intelligence & Machine Learning, Web Development
                            </div>
                          </motion.li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <motion.h3
                          className="text-2xl font-bold tracking-tighter flex items-center gap-2"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.4 }}
                        >
                          <Zap className="h-6 w-6 text-accent" />
                          <span>Research Interests</span>
                        </motion.h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <motion.li
                            className="flex items-center gap-2 p-2 rounded-lg bg-primary/5 hover-light transition-all duration-300 hover:translate-x-1 neon-glow cursor-hover"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            whileHover={{ scale: 1.05 }}
                          >
                            <Brain className="h-4 w-4 text-primary" />
                            <span className="text-sm">Machine Learning</span>
                          </motion.li>
                          <motion.li
                            className="flex items-center gap-2 p-2 rounded-lg bg-primary/5 hover-light transition-all duration-300 hover:translate-x-1 neon-glow cursor-hover"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                            whileHover={{ scale: 1.05 }}
                          >
                            <BarChart2 className="h-4 w-4 text-primary" />
                            <span className="text-sm">Data Visualization</span>
                          </motion.li>
                          <motion.li
                            className="flex items-center gap-2 p-2 rounded-lg bg-primary/5 hover-light transition-all duration-300 hover:translate-x-1 neon-glow cursor-hover"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.7 }}
                            whileHover={{ scale: 1.05 }}
                          >
                            <Database className="h-4 w-4 text-primary" />
                            <span className="text-sm">Big Data</span>
                          </motion.li>
                          <motion.li
                            className="flex items-center gap-2 p-2 rounded-lg bg-primary/5 hover-light transition-all duration-300 hover:translate-x-1 neon-glow cursor-hover"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.8 }}
                            whileHover={{ scale: 1.05 }}
                          >
                            <Code className="h-4 w-4 text-primary" />
                            <span className="text-sm">NLP</span>
                          </motion.li>
                          <motion.li
                            className="flex items-center gap-2 p-2 rounded-lg bg-primary/5 hover-light transition-all duration-300 hover:translate-x-1 neon-glow cursor-hover"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.9 }}
                            whileHover={{ scale: 1.05 }}
                          >
                            <BookOpen className="h-4 w-4 text-primary" />
                            <span className="text-sm">Information Retrieval</span>
                          </motion.li>
                          <motion.li
                            className="flex items-center gap-2 p-2 rounded-lg bg-primary/5 hover-light transition-all duration-300 hover:translate-x-1 neon-glow cursor-hover"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 1.0 }}
                            whileHover={{ scale: 1.05 }}
                          >
                            <Server className="h-4 w-4 text-primary" />
                            <span className="text-sm">Database Systems</span>
                          </motion.li>
                        </ul>
                      </div>
                    </div>

                    {/* Certifications Column */}
                    <motion.div
                      className="flex flex-col justify-start"
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      <CertificatesTimeline />
                    </motion.div>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Experience Section */}
          <div id="experience" className="scroll-mt-16">
            <div>
              <section className="w-full py-12 md:py-24 lg:py-32 bg-background relative">
                <div className="absolute inset-0 bg-circuit opacity-30"></div>
                <div className="container px-4 md:px-6 relative z-10">
                  <div className="flex items-center gap-2 mb-6">
                    <Star className="h-6 w-6 text-primary" />
                    <h3 className="text-2xl font-bold">Professional Experience</h3>
                  </div>

                  <div className="mx-auto max-w-5xl space-y-8">
                    {/* Experience 1: ASU IA */}
                    <motion.div
                      className="relative pl-6 sm:pl-8 pb-8 border-l-2 border-primary/50 transition-all duration-300 hover:border-l-primary"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.05 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground transition-transform duration-300 hover:scale-110 shadow-lg shadow-primary/20">
                        <span className="text-xs font-bold">1</span>
                      </div>
                      <div className="space-y-2 transition-all duration-300 hover:translate-x-2 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent hover-light animated-border cursor-hover">
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <div>
                            <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                              <Star className="h-5 w-5 text-accent shrink-0" />
                              Arizona State University
                            </h3>
                            <p className="text-sm font-medium text-primary">Instructional Assistant - CSE 205: Object Oriented Programming &amp; Data Structures</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/20 text-primary border border-primary/30">Aug 2026 - Dec 2026</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">Tempe, AZ, USA</Badge>
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Resolved programming bottlenecks for approximately <strong>10 students weekly</strong> in a <strong>100-student</strong> course through Java debugging and root cause analysis, helping students complete technical assignments.
                          </li>
                          <li>
                            Provided <strong>10 hours</strong> of weekly technical support, identifying code defects and logic errors to facilitate independent troubleshooting and reinforce programming proficiency.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Java
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Data Structures
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Debugging
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Root Cause Analysis
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Technical Communication
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Problem Solving
                          </Badge>
                        </div>
                      </div>
                    </motion.div>

                    {/* Experience 2: ASU Grader */}
                    <motion.div
                      className="relative pl-6 sm:pl-8 pb-8 border-l-2 border-primary/50 transition-all duration-300 hover:border-l-primary"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground transition-transform duration-300 hover:scale-110 shadow-lg shadow-primary/20">
                        <span className="text-xs font-bold">2</span>
                      </div>
                      <div className="space-y-2 transition-all duration-300 hover:translate-x-2 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent hover-light animated-border cursor-hover">
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <div>
                            <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                              <Star className="h-5 w-5 text-accent shrink-0" />
                              Arizona State University
                            </h3>
                            <p className="text-sm font-medium text-primary">Grader - CSE 511: Data Processing at Scale</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/20 text-primary border border-primary/30">Aug 2026 - Dec 2026</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">Tempe, AZ, USA</Badge>
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Validated <strong>205 submissions</strong> across <strong>10 assignments</strong> using automated test suites, delivering grading results within <strong>2 days</strong> against a <strong>7-day</strong> deadline.
                          </li>
                          <li>
                            Identified approximately <strong>15 assessment discrepancies</strong> through systematic validation and data reconciliation, supporting accurate grading and reliable academic records.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            205 Submissions Graded
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            10 Assignments
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            5 Days Ahead of Deadline
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            ~15 Discrepancies Identified
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Data Validation
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Quality Assurance
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Automated Testing
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Database Systems
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Data Processing
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Analytical Reasoning
                          </Badge>
                        </div>
                      </div>
                    </motion.div>

                    {/* Experience 3: Microsoft & SAP */}
                    <motion.div
                      className="relative pl-6 sm:pl-8 pb-8 border-l-2 border-primary/50 transition-all duration-300 hover:border-l-primary"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.15 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground transition-transform duration-300 hover:scale-110 shadow-lg shadow-primary/20">
                        <span className="text-xs font-bold">3</span>
                      </div>
                      <div className="space-y-2 transition-all duration-300 hover:translate-x-2 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent hover-light animated-border cursor-hover">
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <div>
                            <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                              <Star className="h-5 w-5 text-accent shrink-0" />
                              Edunet Foundation, Microsoft &amp; SAP TechSaksham Initiative
                            </h3>
                            <p className="text-sm font-medium text-primary">AI Development Intern (Project-Based Internship)</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">Feb 2025 - Mar 2025</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">New Delhi, India</Badge>
                            <CertificatePreview
                              title="Microsoft & SAP Internship Certificate"
                              imagePath="/images/microsoft-sap-certificate.png"
                            />
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Streamlined <strong>3 manual screening stages</strong> through Python-based NLP automation, transforming unstructured resume data into standardized candidate evaluations.
                          </li>
                          <li>
                            Delivered <strong>2 structured analytical outputs</strong>, candidate scores and rankings, through a Flask REST API, enabling consistent comparisons and reducing repetitive screening steps.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Python
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Natural Language Processing
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Flask
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            REST API
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Data Processing
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Resume Screening
                          </Badge>
                        </div>
                      </div>
                    </motion.div>

                    {/* Experience 4: Shell */}
                    <motion.div
                      className="relative pl-6 sm:pl-8 pb-8 border-l-2 border-primary/50 transition-all duration-300 hover:border-l-primary"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground transition-transform duration-300 hover:scale-110 shadow-lg shadow-primary/20">
                        <span className="text-xs font-bold">4</span>
                      </div>
                      <div className="space-y-2 transition-all duration-300 hover:translate-x-2 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent hover-light animated-border cursor-hover">
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <div>
                            <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                              <Star className="h-5 w-5 text-accent shrink-0" />
                              Edunet Foundation in collaboration with Shell
                            </h3>
                            <p className="text-sm font-medium text-primary">AI Intern (Project-Based Internship)</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">Dec 2024 - Jan 2025</Badge>
                            <CertificatePreview
                              title="Shell Internship Certificate"
                              imagePath="/placeholder.svg?height=500&width=800&text=Shell Certificate"
                            />
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Built Helpmate, an NLP-driven wellness assistant chatbot supporting multi-turn conversation context and multi-language queries so users get relevant guidance without repeating themselves.
                          </li>
                          <li>
                            Tuned intent matching and response templates across a <strong>2-month</strong> build-and-test cycle, cutting off-topic answers and making day-to-day health Q&amp;A feel more natural.
                          </li>
                          <li>
                            Completed weekly mentor checkpoints to smooth out edge cases and presented the live assistant to Shell industry reviewers.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Multi-Turn & Multilingual
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            NLP
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Python
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Chatbot
                          </Badge>
                        </div>
                      </div>
                    </motion.div>

                    {/* Experience 5: EY GDS */}
                    <motion.div
                      className="relative pl-6 sm:pl-8 pb-8 border-l-2 border-primary/50 transition-all duration-300 hover:border-l-primary"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.25 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground transition-transform duration-300 hover:scale-110 shadow-lg shadow-primary/20">
                        <span className="text-xs font-bold">5</span>
                      </div>
                      <div className="space-y-2 transition-all duration-300 hover:translate-x-2 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent hover-light animated-border cursor-hover">
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <div>
                            <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                              <Star className="h-5 w-5 text-accent shrink-0" />
                              Edunet Foundation, EY GDS &amp; AICTE Initiative
                            </h3>
                            <p className="text-sm font-medium text-primary">Full Stack Development Intern (Project-Based Internship)</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">Sep 2024 - Nov 2024</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">New Delhi, India</Badge>
                            <CertificatePreview
                              title="EY GDS Internship Certificate"
                              imagePath="/images/ey-certificate.png"
                            />
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Consolidated <strong>4 financial management workflows</strong> into <strong>1 application</strong> using MERN and Recharts, enabling centralized income, expense, budget and financial performance monitoring.
                          </li>
                          <li>
                            Implemented <strong>2 security controls</strong>, JWT authentication and role-based access control, to protect financial records and maintain user-level data isolation.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            MongoDB
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Express.js
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            React
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Node.js
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Recharts
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            REST API
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            JWT Authentication
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Financial Data Visualization
                          </Badge>
                        </div>
                      </div>
                    </motion.div>

                    {/* Experience 6: IBM */}
                    <motion.div
                      className="relative pl-6 sm:pl-8 pb-8 border-l-2 border-primary/50 transition-all duration-300 hover:border-l-primary"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground transition-transform duration-300 hover:scale-110 shadow-lg shadow-primary/20">
                        <span className="text-xs font-bold">6</span>
                      </div>
                      <div className="space-y-2 transition-all duration-300 hover:translate-x-2 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent hover-light animated-border cursor-hover">
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <div>
                            <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                              <Star className="h-5 w-5 text-accent shrink-0" />
                              Edunet Foundation in collaboration with IBM
                            </h3>
                            <p className="text-sm font-medium text-primary">AI Intern (Project-Based Internship)</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">Aug 2023 - Oct 2023</Badge>
                            <CertificatePreview
                              title="IBM Internship Certificate"
                              imagePath="/images/ibm-certificate.png"
                            />
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Built a Python keystroke monitoring prototype with <strong>2 capture modes</strong> (GUI and headless background execution) to study input logging mechanics and AI-assisted anomaly detection.
                          </li>
                          <li>
                            Documented threat vectors and defensive endpoint security safeguards over the <strong>3-month</strong> IBM SkillsBuild track, helping demonstrate how unauthorized capture patterns can be spotted early.
                          </li>
                          <li>
                            Delivered all internship milestones ahead of schedule and presented the architecture and security findings in the final evaluation.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            AI
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Python
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Data Security
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            IBM SkillsBuild
                          </Badge>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Skills Section */}
          <div id="skills" className="scroll-mt-16">
            <div>
              <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-primary/5 to-secondary/5 relative code-bg">
                <div className="absolute inset-0 bg-dots"></div>
                <div className="container px-4 md:px-6 relative z-10">
                  <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                      <motion.h2
                        data-text="Technical Skills"
                        className="glitch text-3xl font-bold tracking-tighter sm:text-5xl text-gradient"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        Technical Skills
                      </motion.h2>
                      <motion.p
                        className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                      >
                        Tools and methods organized across demonstrated practical experience and foundational familiarity.
                      </motion.p>
                    </div>
                  </div>
                  <div className="mx-auto grid max-w-6xl gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
                    {[
                      {
                        title: "Programming & Data Analysis",
                        icon: <Code className="h-5 w-5 text-primary" />,
                        practical: ["Python", "SQL", "Java", "Pandas", "NumPy", "Exploratory Data Analysis", "Data Cleaning", "Data Transformation", "Data Validation"],
                        foundational: ["Data Profiling", "Root Cause Analysis", "Julia"],
                      },
                      {
                        title: "Business Intelligence & Visualization",
                        icon: <BarChart2 className="h-5 w-5 text-primary" />,
                        practical: ["Power BI", "Tableau", "Excel", "Power Query", "Power Pivot", "Pivot Tables", "DAX", "Data Modeling", "KPI Reporting", "Matplotlib"],
                        foundational: ["Looker"],
                      },
                      {
                        title: "Statistics & Machine Learning",
                        icon: <Zap className="h-5 w-5 text-primary" />,
                        practical: ["Regression Analysis", "Hypothesis Testing", "Time Series Analysis", "Scikit-learn", "Statsmodels", "Random Forest", "Gradient Boosting"],
                        foundational: ["A/B Testing", "Neural Networks", "TensorFlow", "PyTorch"],
                      },
                      {
                        title: "Artificial Intelligence & NLP",
                        icon: <Brain className="h-5 w-5 text-primary" />,
                        practical: ["Generative AI", "LLMs", "NLP", "LangGraph", "Information Retrieval", "Model Evaluation"],
                        foundational: ["Recommendation Systems"],
                      },
                      {
                        title: "Databases & Data Engineering",
                        icon: <Database className="h-5 w-5 text-primary" />,
                        practical: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Neo4j", "Query Optimization", "ETL/ELT"],
                        foundational: ["Snowflake", "dbt", "Stored Procedures", "Data Warehousing", "Pipeline Monitoring"],
                      },
                      {
                        title: "Cloud & Development Tools",
                        icon: <Server className="h-5 w-5 text-primary" />,
                        practical: ["Git", "Docker", "Flask", "FastAPI", "Streamlit", "Automated Testing"],
                        foundational: ["AWS", "Azure", "GCP", "Databricks"],
                      },
                    ].map((group, idx) => (
                      <motion.div
                        key={group.title}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 * (idx + 1) }}
                        className="perspective-container"
                        whileHover={{ scale: 1.02 }}
                      >
                        <Card className="card-hover border-primary/10 glow-on-hover skill-card rotate-on-scroll card-3d cursor-hover h-full flex flex-col justify-between">
                          <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent rounded-t-lg pb-3">
                            <CardTitle className="flex items-center gap-2 text-lg">
                              {group.icon}
                              {group.title}
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4 pt-4 flex-1 flex flex-col justify-between">
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-primary code-font mb-2">
                                Practical Experience
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {group.practical.map((skill) => (
                                  <Badge
                                    key={skill}
                                    className="text-xs bg-primary/15 hover:bg-primary/25 text-foreground border border-primary/25 py-0.5 px-2.5"
                                  >
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="pt-3 border-t border-primary/10">
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground code-font mb-2">
                                Foundational &amp; Applied Familiarity
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {group.foundational.map((skill) => (
                                  <Badge
                                    key={skill}
                                    variant="outline"
                                    className="text-[11px] bg-background/50 border-white/15 text-muted-foreground py-0.5 px-2"
                                  >
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Projects Section */}
          <div id="projects" className="scroll-mt-16">
            <div>
              <section className="w-full py-12 md:py-24 lg:py-32 bg-background relative">
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-secondary/5 to-transparent"></div>
                <div className="absolute inset-0 bg-code opacity-20"></div>
                <div className="container px-4 md:px-6 relative z-10">
                  <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                      <motion.h2
                        className="text-3xl font-bold tracking-tighter sm:text-5xl text-gradient"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        Featured Projects
                      </motion.h2>
                      <motion.p
                        className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                      >
                        A showcase of my data science and machine learning projects.
                      </motion.p>
                    </div>
                  </div>
                  {/* Field Filter Pills */}
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                    <Button
                      size="sm"
                      variant={activeProjectField === "all" ? "default" : "outline"}
                      onClick={() => setActiveProjectField("all")}
                      className={`rounded-full text-xs transition-all ${
                        activeProjectField === "all"
                          ? "bg-gradient-to-r from-primary to-accent text-white border-none shadow-md shadow-primary/20"
                          : "border-primary/20 hover:border-primary/50 hover:bg-primary/10"
                      }`}
                    >
                      All Fields ({projects.length})
                    </Button>
                    {projectFields.map((field) => {
                      const count = projects.filter((p) => p.category === field.id).length
                      const isSelected = activeProjectField === field.id
                      return (
                        <Button
                          key={field.id}
                          size="sm"
                          variant={isSelected ? "default" : "outline"}
                          onClick={() => setActiveProjectField(field.id)}
                          className={`rounded-full text-xs transition-all ${
                            isSelected
                              ? "bg-gradient-to-r from-primary to-accent text-white border-none shadow-md shadow-primary/20"
                              : "border-primary/20 hover:border-primary/50 hover:bg-primary/10"
                          }`}
                        >
                          {field.label} ({count})
                        </Button>
                      )
                    })}
                  </div>

                  <div className="mt-10 space-y-14">
                    {projectFields
                      .filter((field) => activeProjectField === "all" || activeProjectField === field.id)
                      .map((field) => {
                        const fieldProjects = projects.filter((p) => p.category === field.id)
                        return (
                          <div key={field.id} className="space-y-6">
                            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-primary/20 pb-2">
                              <h3 className="text-2xl font-bold text-primary">{field.label}</h3>
                              <span className="text-xs font-medium text-muted-foreground code-font">
                                {fieldProjects.length} {fieldProjects.length === 1 ? "project" : "projects"}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-2">
                              {fieldProjects.map((project, index) => (
                                <motion.div
                                  key={project.title}
                                  initial={{ opacity: 0, y: 20 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.4, delay: index * 0.08 }}
                                >
                                  <ProjectCard project={project} />
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        )
                      })}
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Contact Section */}
          <div id="contact" className="scroll-mt-16">
            <div>
              <section className="w-full py-12 md:py-24 lg:py-32 bg-background relative">
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-secondary/5 to-transparent"></div>
                <div className="absolute inset-0 bg-code opacity-20"></div>
                <div className="container px-4 md:px-6 relative z-10">
                  <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                      <motion.h2
                        className="text-3xl font-bold tracking-tighter sm:text-5xl text-gradient"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        Get In Touch
                      </motion.h2>
                      <motion.p
                        className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                      >
                        Have a project in mind or want to discuss collaboration opportunities? I'd love to hear from
                        you!
                      </motion.p>
                    </div>
                  </div>
                  <div className="mx-auto grid max-w-5xl gap-6 py-12 lg:grid-cols-2">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="perspective-container"
                      whileHover={{ scale: 1.02 }}
                    >
                      <Card className="card-hover border-primary/10 glow-on-hover card-3d cursor-hover">
                        <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent rounded-t-lg">
                          <CardTitle className="flex items-center gap-2">
                            <Mail className="h-5 w-5 text-primary" />
                            Contact Information
                          </CardTitle>
                          <CardDescription>Feel free to reach out through any of these channels.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-6">
                          <motion.div
                            className="flex items-center gap-3 transition-all duration-300 hover:translate-x-2 p-2 rounded-lg bg-primary/5 hover-light cursor-hover"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.25 }}
                            whileHover={{ x: 10, backgroundColor: "rgba(255, 59, 48, 0.15)" }}
                          >
                            <MapPin className="h-5 w-5 text-primary shrink-0" />
                            <span className="code-font text-sm sm:text-base">Tempe, AZ, USA</span>
                          </motion.div>
                          <motion.div
                            className="flex items-center gap-3 transition-all duration-300 hover:translate-x-2 p-2 rounded-lg bg-primary/5 hover-light cursor-hover"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                            whileHover={{ x: 10, backgroundColor: "rgba(255, 59, 48, 0.15)" }}
                          >
                            <Mail className="h-5 w-5 text-primary shrink-0" />
                            <a href="mailto:patrapriyanshu22@gmail.com" className="hover:text-primary transition-colors code-font text-sm sm:text-base break-all sm:break-normal">
                              patrapriyanshu22@gmail.com
                            </a>
                          </motion.div>
                          <motion.div
                            className="flex items-center gap-3 transition-all duration-300 hover:translate-x-2 p-2 rounded-lg bg-primary/5 hover-light cursor-hover"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.35 }}
                            whileHover={{ x: 10, backgroundColor: "rgba(255, 59, 48, 0.15)" }}
                          >
                            <Phone className="h-5 w-5 text-primary shrink-0" />
                            <a href="tel:+14806621078" className="hover:text-primary transition-colors code-font text-sm sm:text-base">
                              +1 4806621078
                            </a>
                          </motion.div>
                          <motion.div
                            className="flex items-center gap-3 transition-all duration-300 hover:translate-x-2 p-2 rounded-lg bg-primary/5 hover-light cursor-hover"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.4 }}
                            whileHover={{ x: 10, backgroundColor: "rgba(255, 59, 48, 0.15)" }}
                          >
                            <Linkedin className="h-5 w-5 text-primary shrink-0" />
                            <Link
                              href="https://www.linkedin.com/in/priyanshu-patra-01gg"
                              className="hover:text-primary transition-colors code-font text-sm sm:text-base break-all sm:break-normal"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              linkedin.com/in/priyanshu-patra-01gg
                            </Link>
                          </motion.div>
                          <motion.div
                            className="flex items-center gap-3 transition-all duration-300 hover:translate-x-2 p-2 rounded-lg bg-primary/5 hover-light cursor-hover"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.5 }}
                            whileHover={{ x: 10, backgroundColor: "rgba(255, 59, 48, 0.15)" }}
                          >
                            <Github className="h-5 w-5 text-primary shrink-0" />
                            <Link
                              href="https://github.com/01Priyanshu"
                              className="hover:text-primary transition-colors code-font text-sm sm:text-base break-all sm:break-normal"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              github.com/01Priyanshu
                            </Link>
                          </motion.div>
                        </CardContent>
                      </Card>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="perspective-container"
                      whileHover={{ scale: 1.02 }}
                    >
                      <ContactForm />
                    </motion.div>
                  </div>

                  {/* Footer - Only on contact page */}
                  <div className="mt-16 pt-8 border-t border-primary/10">
                    <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                      <p className="text-center text-sm leading-loose text-muted-foreground md:text-left code-font">
                        © 2026 Priyanshu Patra. All rights reserved.
                      </p>
                      <div className="flex items-center gap-4">
                        <motion.div whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.9 }}>
                          <Link
                            href="https://github.com/01Priyanshu"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-transform hover:scale-125 cursor-hover"
                          >
                            <Github className="h-5 w-5 hover:text-primary transition-colors" />
                            <span className="sr-only">GitHub</span>
                          </Link>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.9 }}>
                          <Link
                            href="https://www.linkedin.com/in/priyanshu-patra-01gg"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-transform hover:scale-125 cursor-hover"
                          >
                            <Linkedin className="h-5 w-5 hover:text-primary transition-colors" />
                            <span className="sr-only">LinkedIn</span>
                          </Link>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.9 }}>
                          <Link
                            href="mailto:patrapriyanshu22@gmail.com"
                            className="transition-transform hover:scale-125 cursor-hover"
                          >
                            <Mail className="h-5 w-5 hover:text-primary transition-colors" />
                            <span className="sr-only">Email</span>
                          </Link>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
