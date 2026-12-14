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
  Phone,
  MapPin,
  GraduationCap,
  BookOpen,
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

  // Sample project data
  const projects = [
    // ===== BUSINESS INTELLIGENCE & DASHBOARDS =====
    {
      title: "E-Commerce Sales Dashboard",
      description:
        "Power BI dashboard analyzing e-commerce sales performance by state, category, payment mode, and monthly profit trends. Built with DAX measures and interactive slicers.",
      image: "/images/ecommerce-sales-dashboard.png",
      tags: ["Power BI", "DAX"],
      category: "bi",
      github: "https://github.com/01Priyanshu/Ecommerce-sales-analysis",
      demo: "https://github.com/01Priyanshu/Ecommerce-sales-analysis",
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
      title: "British Airways Reviews Dashboard",
      description:
        "Tableau dashboard analyzing 1,300+ customer reviews, covering ratings, aircraft type, country, and monthly trends, with interactive filters.",
      image: "/images/british-airways-dashboard.png",
      tags: ["Tableau"],
      category: "bi",
      github: "https://github.com/01Priyanshu/british-airways-reviews-tableau",
      demo: "https://github.com/01Priyanshu/british-airways-reviews-tableau",
    },
    {
      title: "Closing the Gap - Food Insecurity Dashboard",
      description:
        "Excel dashboard analyzing food insecurity and food bank coverage gaps across DC, Maryland, and Virginia (2014–2015) using PivotTables and a filled map.",
      image: "/images/food-insecurity-dashboard.png",
      tags: ["Excel", "Pivot Tables"],
      category: "bi",
      github: "https://github.com/01Priyanshu/CAFB-food-insecurity-dashboard",
      demo: "https://github.com/01Priyanshu/CAFB-food-insecurity-dashboard",
    },
    // ===== DATA SCIENCE & DATABASE SYSTEMS =====
    {
      title: "IndexMaxxer - PostgreSQL Workload & Index Advisor",
      description:
        "PostgreSQL workload analysis and experimental index advisor built with FastAPI, React, and HypoPG. Contributed benchmark experiments, comparisons, and dashboard visuals; the leading composite index cut estimated cost by 63.7% and measured read time by 29.2%.",
      image: "/images/indexmaxxer.jpg",
      tags: ["Python", "PostgreSQL", "HypoPG", "FastAPI", "React"],
      category: "data-science",
      github: "https://github.com/01Priyanshu/indexmaxxer",
      demo: "https://github.com/01Priyanshu/indexmaxxer",
    },
    {
      title: "Urban vs Rural Energy Intensity Analysis",
      description:
        "Merged NREL and USDA datasets to engineer an Energy Intensity Index across Arizona. Built OLS regression models identifying transportation fuel as the dominant driver and generated choropleth maps for actionable EV policy recommendations.",
      image: "/images/energy-intensity.png",
      tags: ["Python", "Pandas", "GeoPandas", "Matplotlib"],
      category: "data-science",
      github: "https://github.com/01Priyanshu/Urban-vs.-Rural-Energy-Intensity-and-Efficiency",
      demo: "https://colab.research.google.com/drive/1TmBxNbwtYn8BBB0CGc_fwYx-E64ULyeK?usp=sharing",
    },
    {
      title: "E-Commerce Intelligence & Recommendation Platform",
      description:
        "Built an end-to-end ML-powered e-commerce analytics and recommendation system with 5 production models, automated ETL pipelines, Streamlit dashboards, and FastAPI prediction endpoints.",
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
      title: "MA Rank - Multi Agent Resume Screening System",
      description:
        "Built a five-agent LLM pipeline (parsing, normalization, graph writing, ranking, consensus) using LangGraph and Neo4j. Achieved Precision@10 of 0.80 vs. 0.50 for BM25 (nDCG@10: 0.9743) across 500 resumes and 1,534 job postings.",
      image: "/images/ma-rank.png",
      tags: ["Python", "LangGraph", "Neo4j", "NLP", "Streamlit"],
      category: "ai-ir",
      github: "https://github.com/01Priyanshu/MA-Rank-Multi-Agent-Resume-Screening-and-Skill-Mining-System",
      demo: "https://ma-rank.streamlit.app/",
    },
    {
      title: "MM-RQR - Multimodal Reasoning-Intensive Retrieval",
      description:
        "Team research (CSE 576, ASU) on vision-language query rewriting with a fixed retriever on MRMR (nDCG@10). Implemented and evaluated an evidence-anchor guardrail for 3B and 7B rewriters with automated tests across 88 Design and 80 Traffic queries.",
      image: "/images/mmr-retrieval.jpg",
      tags: ["Python", "Vision-Language", "Info Retrieval", "GRPO"],
      category: "ai-ir",
      github: "https://github.com/HectorHernandez1/CSE576-project",
      demo: "https://github.com/HectorHernandez1/CSE576-project",
    },
    {
      title: "AI Data Analyst Agent",
      description:
        "Built and deployed an AI-powered data analysis agent that converts natural language questions into SQL queries, auto-generates visualizations, and delivers actionable business insights from any CSV dataset. Deployed on Google Cloud Run.",
      image: "/images/ai-data-analyst-agent.jpg",
      tags: ["Python", "Google Gemini API", "Flask", "Pandas", "SQLite", "Matplotlib"],
      category: "ai-ir",
      github: "https://github.com/01Priyanshu/ai-data-analyst-agent",
      demo: "https://ai-data-analyst-agent-378676488889.us-east1.run.app/",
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
    // ===== APPLIED ML & COMPUTER VISION =====
    {
      title: "AI-Powered Resume Screening System",
      description:
        "Built an AI-powered resume screening system to automate and rank job applicants based on predefined criteria, improving processing efficiency by 20%.",
      image: "/images/resume-screening.png",
      tags: ["Machine Learning", "Python", "NLP", "AI"],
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
      description:
        "Developed a full-stack web application to track and analyze personal finances using the MERN stack, Recharts visualizations, and JWT authentication.",
      image: "/images/finance-tracker.png",
      tags: ["MERN Stack", "React", "MongoDB", "Recharts"],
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
            className="fixed bottom-4 right-4 md:bottom-6 md:right-4 z-40 p-3 rounded-full bg-background/85 backdrop-blur-md border border-primary/30 hover:bg-primary/20 shadow-lg shadow-primary/10 transition-colors cursor-hover"
          >
            <ArrowUp className="h-5 w-5 text-primary" />
          </motion.button>
        )}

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
                          className="text-xl text-muted-foreground code-font typing-effect"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.8, delay: 0.4 }}
                        >
                          Data Analyst | Data Science & Machine Learning Engineer
                        </motion.p>
                      </div>
                      <motion.div
                        className="max-w-[600px]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                      >
                        <TypingAnimation text="Data Analyst & Data Science Engineer (M.S. at ASU, 4.0 GPA) working across statistical modeling, applied ML, database performance, and information retrieval." />

                        <div className="flex flex-col sm:flex-row gap-4 mt-6">
                          <Button
                            asChild
                            className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20 glow-on-hover liquid-button"
                          >
                            <a
                              href={getImagePath("/Priyanshu_Patra_Resume.pdf")}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Download className="mr-2 h-4 w-4" />
                              Download CV
                            </a>
                          </Button>
                          <Button
                            onClick={() => handleSectionChange("contact")}
                            variant="outline"
                            className="border-primary hover:bg-primary/10 transition-all duration-300"
                          >
                            <Mail className="mr-2 h-4 w-4" />
                            Contact Me
                          </Button>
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
                      <div className="space-y-4 text-center">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-gradient">About Me</h2>
                        <div className="space-y-4 text-muted-foreground md:text-lg leading-relaxed">
                          <p>
                            Hi, I&apos;m Priyanshu Patra! I&apos;m currently pursuing my Master&apos;s in Data Science, Analytics and Engineering at Arizona State University, specializing in Computing and Decision Analytics, with a 4.0 GPA.
                          </p>
                          <p>
                            I&apos;m passionate about Data Science, Machine Learning, Artificial Intelligence, and Business Analytics. I enjoy transforming complex data into meaningful insights, building intelligent systems, and solving real-world problems. My projects span multi-agent AI systems, multimodal retrieval, database optimization, statistical analysis, and interactive dashboards.
                          </p>
                          <p>
                            My experience as an Instructional Assistant and Grader at ASU has strengthened my technical, analytical, and communication skills. I&apos;m a curious learner who enjoys exploring emerging technologies, taking on new challenges, and building solutions that make a meaningful impact.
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
      <h1>Hello, I'm Priyanshu Patra</h1>
      <p>I am a results-driven Computer Science Engineer specializing in Data Science, Artificial Intelligence, and Full-Stack Development. My work reflects a blend of analytical thinking, problem-solving, and creativity, ensuring impactful outcomes across every project.</p>

      <h2>Professional Background</h2>
      <p>Currently pursuing a Master of Science in Data Science, Analytics and Engineering (Computing & Decision Analytics) at Arizona State University (GPA: 4.0/4.0), I serve as an Instructional Assistant for CSE 205 and Grader for CSE 511. My work spans multi-agent ranking (MA-Rank), PostgreSQL indexing experiments (IndexMaxxer), and multimodal retrieval (MM-RQR).</p>

      <h2>Technical Expertise</h2>
      <ul>
          <li>Machine Learning, NLP & Information Retrieval</li>
          <li>Data Science, Analytics & BI Dashboards</li>
          <li>PostgreSQL, Neo4j & Database Performance</li>
          <li>FastAPI, Flask, Streamlit & Full-Stack Dev</li>
          <li>Cloud Computing, Docker & Model Evaluation</li>
      </ul>

      <h2>Achievements & Certifications</h2>
      <p>I hold certifications including AWS Educate Introduction to Generative AI, Microsoft AI & ML Engineering, and SQL (Advanced) by HackerRank. My achievements include building data and retrieval systems and serving as an Instructional Assistant and Grader at Arizona State University.</p>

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
                                  Master of Science in Data Science, Analytics and Engineering (DSAE)
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  Concentration: Computing & Decision Analytics
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  Arizona State University, Tempe, AZ, USA • Aug 2025 – Expected May 2027
                                </div>
                                <p className="text-sm font-medium text-primary">GPA: 4.0/4.0</p>
                              </div>
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              <span className="font-medium text-primary">Relevant Coursework:</span> DSE 501 – Statistics for Data Analysts, CSE 511 – Data Processing at Scale, CSE 510 – Database Management System Implementation, CSE 576 – Topics in Natural Language Processing, DSE 506 – Computing for Data-Driven Optimization, CSE 578 – Data Visualization, CSE 575 – Statistical Machine Learning, CSE 572 – Data Mining, CSE 543 – Information Assurance and Security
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
                                  Bachelor of Technology in Computer Science and Engineering (CSE)
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  SRM Institute of Science and Technology, Chennai, India • Sep 2020 – May 2024
                                </div>
                                <p className="text-sm font-medium text-primary">GPA: 3.58/4.0 (CGPA: 8.9/10)</p>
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
                            <p className="text-sm font-medium text-primary">Instructional Assistant, CSE 205: Object Oriented Programming & Data Structures</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/20 text-primary border border-primary/30">Aug 2026 - Dec 2026</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">Tempe, AZ, USA</Badge>
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Guided undergraduate students through Java, object-oriented programming principles, and core data structures during weekly office hours and course discussions.
                          </li>
                          <li>
                            Helped students debug Java programs, trace logic errors, and work through implementation roadblocks on coding assignments.
                          </li>
                          <li>
                            Reviewed assignment specs one-on-one and walked through clear problem-solving strategies to help students build independent debugging habits.
                          </li>
                          <li>
                            Supported day-to-day instructional operations, including Honorlock exam reviews and coordinating grading and course logistics with the teaching team.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Java
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            OOP
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Data Structures
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Debugging
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Mentorship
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
                            <p className="text-sm font-medium text-primary">Grader, CSE 511: Data Processing at Scale</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/20 text-primary border border-primary/30">Aug 2026 - Dec 2026</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">Tempe, AZ, USA</Badge>
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Evaluated graduate-level database and distributed data processing assignments using course rubrics to deliver consistent, constructive feedback.
                          </li>
                          <li>
                            Validated database programming submissions against automated test suites, investigated unexpected outputs, and documented discrepancies against grading criteria.
                          </li>
                          <li>
                            Reconciled attendance and assessment records across the course roster, tracking down inconsistencies and coordinating corrections with instructional staff.
                          </li>
                          <li>
                            Collaborated closely with the instructor and teaching team to resolve grading questions and complete evaluations on schedule.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Automated Testing
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Database Systems
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Data Processing at Scale
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Record Reconciliation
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
                              Edunet Foundation, Microsoft & SAP Initiative
                            </h3>
                            <p className="text-sm font-medium text-primary">AICTE Virtual Intern</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">Feb 2025 – Mar 2025</Badge>
                            <CertificatePreview
                              title="Microsoft & SAP Internship Certificate"
                              imagePath="/images/microsoft-sap-certificate.png"
                            />
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Developed an NLP-based resume screening and candidate ranking pipeline using Python and spaCy to score applicants against role requirements.
                          </li>
                          <li>
                            Built a Flask REST API to serve the screening model and return structured match scores for uploaded resumes.
                          </li>
                          <li>
                            Standardized text extraction and preprocessing for incoming resume files, helping reduce manual screening time by ~20% in project testing.
                          </li>
                          <li>
                            Joined technical workshops and mentor reviews with Microsoft and SAP engineers, refining the ranking logic and presenting the final workflow.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Python
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            spaCy
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            NLP
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Flask REST API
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
                            <p className="text-sm font-medium text-primary">AI Intern</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">Dec 2024 – Jan 2025</Badge>
                            <CertificatePreview
                              title="Shell Internship Certificate"
                              imagePath="/placeholder.svg?height=500&width=800&text=Shell Certificate"
                            />
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Built Helpmate, an NLP-driven wellness and health chatbot designed to answer user queries and provide personalized health guidance.
                          </li>
                          <li>
                            Improved intent classification and response quality through iterative prompt/data modeling so conversations stayed relevant and natural.
                          </li>
                          <li>
                            Worked through weekly mentor check-ins to address edge cases and UX flow, then presented the completed chatbot to Shell industry reviewers.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            AI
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
                              Edunet Foundation, EY-GDS Initiative
                            </h3>
                            <p className="text-sm font-medium text-primary">AICTE Virtual Intern</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">Sep 2024 – Nov 2024</Badge>
                            <CertificatePreview
                              title="EY GDS Internship Certificate"
                              imagePath="/images/ey-certificate.png"
                            />
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Built a full-stack personal expense tracking web app using the MERN stack (MongoDB, Express, React, Node.js) with interactive Recharts visualizations for spending summaries.
                          </li>
                          <li>
                            Implemented JWT authentication and role-based access control (RBAC) to isolate user data securely across an AWS-hosted deployment.
                          </li>
                          <li>
                            Designed RESTful backend endpoints and Redux state management so users could log transactions, categorize expenses, and monitor monthly budgets smoothly.
                          </li>
                          <li>
                            Delivered weekly sprint milestones and demoed UI/UX enhancements to EY industry mentors.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            MERN Stack
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Recharts
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            JWT & RBAC
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            AWS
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
                            <p className="text-sm font-medium text-primary">AI Intern</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">Aug 2023 – Oct 2023</Badge>
                            <CertificatePreview
                              title="IBM Internship Certificate"
                              imagePath="/images/ibm-certificate.png"
                            />
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Built a Python-based keystroke monitoring prototype to study how input logging operates and explore AI-assisted anomaly detection for endpoint security.
                          </li>
                          <li>
                            Researched keylogging mechanics, data capture workflows, and defensive security safeguards to better understand common threat vectors.
                          </li>
                          <li>
                            Completed all internship milestones ahead of schedule and presented the system architecture and findings in the final IBM SkillsBuild evaluation.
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
                        My technical toolkit for solving data science challenges.
                      </motion.p>
                    </div>
                  </div>
                  <div className="mx-auto grid max-w-6xl gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
                    {/* 1. Programming & Data Analysis */}
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="perspective-container"
                      whileHover={{ scale: 1.02 }}
                    >
                      <Card className="card-hover border-primary/10 glow-on-hover skill-card rotate-on-scroll card-3d cursor-hover h-full flex flex-col justify-between">
                        <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent rounded-t-lg pb-3">
                          <CardTitle className="flex items-center gap-2 text-lg">
                            <Code className="h-5 w-5 text-primary" />
                            Programming & Data Analysis
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4 flex-1 flex flex-col justify-between">
                          <div className="space-y-3">
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Python
                                </span>
                                <span className="text-muted-foreground">95%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "95%" }} transition={{ duration: 1, delay: 0.2 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> SQL
                                </span>
                                <span className="text-muted-foreground">92%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "92%" }} transition={{ duration: 1, delay: 0.3 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Pandas & NumPy
                                </span>
                                <span className="text-muted-foreground">95%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "95%" }} transition={{ duration: 1, delay: 0.4 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Cleaning, Validation &amp; EDA
                                </span>
                                <span className="text-muted-foreground">92%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "92%" }} transition={{ duration: 1, delay: 0.5 }} />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 pt-3 border-t border-primary/10">
                            {["Python", "SQL", "Pandas", "NumPy", "Data Cleaning", "EDA", "Data Validation", "Data Transformation"].map((tag) => (
                              <Badge key={tag} variant="outline" className="text-[10px] bg-primary/5 border-primary/20 text-foreground py-0 px-2">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* 2. Business Intelligence & Visualization */}
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="perspective-container"
                      whileHover={{ scale: 1.02 }}
                    >
                      <Card className="card-hover border-primary/10 glow-on-hover skill-card rotate-on-scroll card-3d cursor-hover h-full flex flex-col justify-between">
                        <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent rounded-t-lg pb-3">
                          <CardTitle className="flex items-center gap-2 text-lg">
                            <BarChart2 className="h-5 w-5 text-primary" />
                            BI & Visualization
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4 flex-1 flex flex-col justify-between">
                          <div className="space-y-3">
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Power BI & DAX
                                </span>
                                <span className="text-muted-foreground">92%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "92%" }} transition={{ duration: 1, delay: 0.2 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Tableau
                                </span>
                                <span className="text-muted-foreground">88%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "88%" }} transition={{ duration: 1, delay: 0.3 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Excel & Power Pivot
                                </span>
                                <span className="text-muted-foreground">94%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "94%" }} transition={{ duration: 1, delay: 0.4 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> KPI Reporting & Matplotlib
                                </span>
                                <span className="text-muted-foreground">90%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "90%" }} transition={{ duration: 1, delay: 0.5 }} />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 pt-3 border-t border-primary/10">
                            {["Power BI", "Tableau", "Excel", "Power Pivot", "DAX", "Data Modeling", "KPI Reporting", "Matplotlib"].map((tag) => (
                              <Badge key={tag} variant="outline" className="text-[10px] bg-primary/5 border-primary/20 text-foreground py-0 px-2">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* 3. Statistics & Mathematics */}
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="perspective-container"
                      whileHover={{ scale: 1.02 }}
                    >
                      <Card className="card-hover border-primary/10 glow-on-hover skill-card rotate-on-scroll card-3d cursor-hover h-full flex flex-col justify-between">
                        <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent rounded-t-lg pb-3">
                          <CardTitle className="flex items-center gap-2 text-lg">
                            <Zap className="h-5 w-5 text-primary" />
                            Statistics & Mathematics
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4 flex-1 flex flex-col justify-between">
                          <div className="space-y-3">
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Regression & Time Series
                                </span>
                                <span className="text-muted-foreground">92%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "92%" }} transition={{ duration: 1, delay: 0.2 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Hypothesis & A/B Testing
                                </span>
                                <span className="text-muted-foreground">88%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "88%" }} transition={{ duration: 1, delay: 0.3 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Linear Algebra & Calculus
                                </span>
                                <span className="text-muted-foreground">86%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "86%" }} transition={{ duration: 1, delay: 0.4 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Mathematical Optimization
                                </span>
                                <span className="text-muted-foreground">85%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "85%" }} transition={{ duration: 1, delay: 0.5 }} />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 pt-3 border-t border-primary/10">
                            {["Regression", "Hypothesis Testing", "A/B Testing", "Time Series Analysis", "Linear Algebra", "Calculus", "Optimization", "Statistical Analysis"].map((tag) => (
                              <Badge key={tag} variant="outline" className="text-[10px] bg-primary/5 border-primary/20 text-foreground py-0 px-2">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* 4. Machine Learning & Deep Learning */}
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      className="perspective-container"
                      whileHover={{ scale: 1.02 }}
                    >
                      <Card className="card-hover border-primary/10 glow-on-hover skill-card rotate-on-scroll card-3d cursor-hover h-full flex flex-col justify-between">
                        <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent rounded-t-lg pb-3">
                          <CardTitle className="flex items-center gap-2 text-lg">
                            <Brain className="h-5 w-5 text-primary" />
                            Machine Learning & NLP
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4 flex-1 flex flex-col justify-between">
                          <div className="space-y-3">
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Scikit-Learn & Ensembles
                                </span>
                                <span className="text-muted-foreground">92%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "92%" }} transition={{ duration: 1, delay: 0.2 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Neural Networks & PyTorch
                                </span>
                                <span className="text-muted-foreground">86%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "86%" }} transition={{ duration: 1, delay: 0.3 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> NLP & Transformers
                                </span>
                                <span className="text-muted-foreground">90%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "90%" }} transition={{ duration: 1, delay: 0.4 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Information Retrieval & Ranking
                                </span>
                                <span className="text-muted-foreground">88%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "88%" }} transition={{ duration: 1, delay: 0.5 }} />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 pt-3 border-t border-primary/10">
                            {["Scikit-learn", "Random Forest", "Gradient Boosting", "Neural Networks", "NLP", "Recommendation Systems", "TensorFlow", "PyTorch", "Information Retrieval", "Model Evaluation", "LangGraph"].map((tag) => (
                              <Badge key={tag} variant="outline" className="text-[10px] bg-primary/5 border-primary/20 text-foreground py-0 px-2">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* 5. Databases & Data Engineering */}
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      className="perspective-container"
                      whileHover={{ scale: 1.02 }}
                    >
                      <Card className="card-hover border-primary/10 glow-on-hover skill-card rotate-on-scroll card-3d cursor-hover h-full flex flex-col justify-between">
                        <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent rounded-t-lg pb-3">
                          <CardTitle className="flex items-center gap-2 text-lg">
                            <Database className="h-5 w-5 text-primary" />
                            Databases & Data Engineering
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4 flex-1 flex flex-col justify-between">
                          <div className="space-y-3">
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> PostgreSQL, MySQL & SQLite
                                </span>
                                <span className="text-muted-foreground">92%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "92%" }} transition={{ duration: 1, delay: 0.2 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> MongoDB & Neo4j
                                </span>
                                <span className="text-muted-foreground">88%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "88%" }} transition={{ duration: 1, delay: 0.3 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Query Optimization & HypoPG
                                </span>
                                <span className="text-muted-foreground">88%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "88%" }} transition={{ duration: 1, delay: 0.4 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> ETL & Data Warehousing
                                </span>
                                <span className="text-muted-foreground">86%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "86%" }} transition={{ duration: 1, delay: 0.5 }} />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 pt-3 border-t border-primary/10">
                            {["MySQL", "MongoDB", "Neo4j", "SQLite", "Stored Procedures", "PostgreSQL", "Query Optimization", "Performance Benchmarking", "HypoPG", "ETL Fundamentals", "Data Warehousing"].map((tag) => (
                              <Badge key={tag} variant="outline" className="text-[10px] bg-primary/5 border-primary/20 text-foreground py-0 px-2">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* 6. Cloud & Tools */}
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.6 }}
                      className="perspective-container"
                      whileHover={{ scale: 1.02 }}
                    >
                      <Card className="card-hover border-primary/10 glow-on-hover skill-card rotate-on-scroll card-3d cursor-hover h-full flex flex-col justify-between">
                        <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent rounded-t-lg pb-3">
                          <CardTitle className="flex items-center gap-2 text-lg">
                            <Server className="h-5 w-5 text-primary" />
                            Cloud & Developer Tools
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4 flex-1 flex flex-col justify-between">
                          <div className="space-y-3">
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Cloud (AWS / GCP / Azure)
                                </span>
                                <span className="text-muted-foreground">88%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "88%" }} transition={{ duration: 1, delay: 0.2 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Docker & Containers
                                </span>
                                <span className="text-muted-foreground">88%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "88%" }} transition={{ duration: 1, delay: 0.3 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> Git & GitHub CI/CD
                                </span>
                                <span className="text-muted-foreground">92%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "92%" }} transition={{ duration: 1, delay: 0.4 }} />
                              </div>
                            </div>
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> FastAPI, Flask & Streamlit
                                </span>
                                <span className="text-muted-foreground">90%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "90%" }} transition={{ duration: 1, delay: 0.5 }} />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 pt-3 border-t border-primary/10">
                            {["AWS", "Microsoft Azure", "GCP", "Git", "GitHub", "Docker", "Flask", "Streamlit", "FastAPI", "Jupyter Notebook"].map((tag) => (
                              <Badge key={tag} variant="outline" className="text-[10px] bg-primary/5 border-primary/20 text-foreground py-0 px-2">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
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
