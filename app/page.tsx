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

  // Portfolio projects organized by field
  const projects = [
    // ===== BUSINESS INTELLIGENCE & DASHBOARDS =====
    {
      title: "Retail360 - Enterprise Retail Business Intelligence",
      description:
        "Built an end-to-end dimensional star-schema warehouse (6 dimension tables) processing 1,000,000 synthetic transactions (250K orders, 100K customers) across 50 US states. Implemented DuckDB SQL validation (43/43 passing checks) and 36 DAX measures across 3 Power BI dashboards, achieving 77% Parquet storage reduction and 9.6-34.83x query acceleration over CSV.",
      metrics: ["1M line items (50 US states)", "43/43 SQL checks & 36 DAX", "77% storage reduction", "9.6-34.83x DuckDB speedup"],
      businessValue: "Delivering executive profitability, product margin, and multi-channel customer intelligence.",
      image: "/images/retail360.png",
      tags: ["Power BI", "DAX", "DuckDB", "Parquet"],
      category: "bi",
      github: "https://github.com/01Priyanshu/Retail360-Business-Intelligence",
      demo: "https://github.com/01Priyanshu/Retail360-Business-Intelligence",
    },
    {
      title: "E-Commerce Sales Dashboard",
      description:
        "Integrated 500 orders and 1,500 order line items across 12 months of sales activity using Power BI, DAX, and Power Query to analyze revenue, profitability, customer behavior, payment modes, and geographic performance.",
      metrics: ["500 orders", "1,500 line items", "12 months"],
      businessValue: "Helping stakeholders identify sales trends, profitable categories, and underperforming segments.",
      image: "/images/ecommerce-sales-dashboard.png",
      tags: ["Power BI", "DAX", "Power Query"],
      category: "bi",
      github: "https://github.com/01Priyanshu/Ecommerce-sales-analysis",
      demo: "https://github.com/01Priyanshu/Ecommerce-sales-analysis",
    },
    {
      title: "Call Centre Performance Dashboard",
      description:
        "Consolidated operational customer service data across 5 representatives, 3 cities, and 12 months across 4 worksheets, standardizing KPIs (call volume, avg handle time, CSAT, agent rankings) with Power Pivot and DAX.",
      metrics: ["5 representatives", "3 cities", "12 months", "4 worksheets"],
      businessValue: "Supporting workforce performance evaluation and customer service improvement decisions.",
      image: "/images/call-centre-dashboard.png",
      tags: ["Excel", "Power Pivot", "PivotTables", "DAX"],
      category: "bi",
      github: "https://github.com/01Priyanshu/CallCentre_Performance_Dashboard",
      demo: "https://github.com/01Priyanshu/CallCentre_Performance_Dashboard",
    },
    {
      title: "British Airways Reviews Dashboard",
      description:
        "Analyzed 1,324 customer reviews in Tableau across aircraft types, regions, and travel periods, surfacing 752 non-recommended reviews (~56.8%) across 7 customer experience rating categories.",
      metrics: ["1,324 reviews", "752 non-recommended (~56.8%)", "7 rating categories"],
      businessValue: "Helping identify customer pain points and opportunities for service quality improvement.",
      image: "/images/british-airways-dashboard.png",
      tags: ["Tableau", "Data Visualization", "EDA"],
      category: "bi",
      github: "https://github.com/01Priyanshu/british-airways-reviews-tableau",
      demo: "https://github.com/01Priyanshu/british-airways-reviews-tableau",
    },
    {
      title: "Closing the Gap - Food Insecurity Dashboard",
      description:
        "Analyzed DC, Maryland, and Virginia regional data (2014-2015) in Excel with PivotTables and maps, identifying a 59.3M lbs food distribution gap (93.3M lbs estimated need vs. 34M lbs distributed) across 15 underserved tracts and ~444,374 individuals.",
      metrics: ["59.3M lbs gap", "93.3M vs 34M lbs", "15 underserved tracts", "~444,374 individuals"],
      businessValue: "Supporting evidence-based distribution planning and identification of underserved communities.",
      image: "/images/food-insecurity-dashboard.png",
      tags: ["Excel", "PivotTables", "Geographic Analysis"],
      category: "bi",
      github: "https://github.com/01Priyanshu/CAFB-food-insecurity-dashboard",
      demo: "https://github.com/01Priyanshu/CAFB-food-insecurity-dashboard",
    },
    // ===== DATA SCIENCE & DATABASE SYSTEMS =====
    {
      title: "IndexMaxxer - PostgreSQL Workload & Index Advisor",
      description:
        "Benchmarked PostgreSQL single and composite indexing across up to 1M synthetic orders and 541,909 real UCI retail transactions: selected indexes cut frequency-weighted read latency by 31.6% (9.098 ms to 6.221 ms) with 60.2% less storage than naive 3-index sets, HypoPG composite candidates cut estimated cost by 63.7% (-29.2% read time), and retail invoice indexes cut read time by 25.5%.",
      metrics: ["31.6% lower weighted latency", "60.2% less index storage", "63.7% lower est. cost", "1M orders & 541,909 txns"],
      businessValue: "Evidence-based PostgreSQL index selection weighing read speedups against write & storage overhead.",
      image: "/images/indexmaxxer.jpg",
      tags: ["Python", "SQL", "PostgreSQL", "HypoPG"],
      category: "data-science",
      github: "https://github.com/01Priyanshu/indexmaxxer",
      demo: "https://github.com/01Priyanshu/indexmaxxer",
    },
    {
      title: "Urban vs Rural Energy Intensity and Efficiency",
      description:
        "Integrated NREL and USDA datasets across all 15 Arizona counties (12 rural, 3 urban), engineering an Energy Intensity Index (1,026 rural vs. 524 urban - 96% higher observed rural intensity) with OLS regression and GeoPandas choropleth visualizations.",
      metrics: ["15 AZ counties", "1,026 vs 524 index (descriptive)", "96% higher rural intensity", "2 data sources"],
      businessValue: "Identifying regional disparities and supporting evidence-based energy resource allocation.",
      image: "/images/energy-intensity.png",
      tags: ["Python", "Pandas", "Statsmodels", "GeoPandas"],
      category: "data-science",
      github: "https://github.com/01Priyanshu/Urban-vs.-Rural-Energy-Intensity-and-Efficiency",
      demo: "https://colab.research.google.com/drive/1TmBxNbwtYn8BBB0CGc_fwYx-E64ULyeK?usp=sharing",
    },
    {
      title: "RetailIntel - Retail Intelligence & Recommendation Platform",
      description:
        "Processed 1,067,371 real transaction lines at ~953,640 rows/sec into DuckDB/Parquet (69.9% smaller footprint, 17.2-40.2x faster & 94.2-97.5% lower query latency vs. Pandas). Modeled 5,852 customers (£17.07M gross value), improving segmentation silhouette by 35.1%, retention AP by 18.1% (1.73x lift), recommendation NDCG@10 by 61.3%, and WAPE by 10.67%, with 109 passing tests.",
      metrics: ["1.07M txns (~954K rows/sec)", "17.2-40.2x faster (-97.5% latency)", "+18.1% AP & +61.3% NDCG@10", "109 tests passing"],
      businessValue: "Accelerating cohort analytics while improving customer retention targeting, forecasting, and discovery.",
      image: "/images/ecommerce-recommendation.jpg",
      tags: ["Python", "DuckDB", "Parquet", "FastAPI"],
      category: "data-science",
      github: "https://github.com/01Priyanshu/RetailIntel",
      demo: "https://github.com/01Priyanshu/RetailIntel",
    },
    {
      title: "Wine Quality Analysis",
      description:
        "Analyzed 11 physicochemical features via EDA and correlation analysis, comparing 6 classification algorithms (Logistic Regression, Decision Tree, Random Forest, Extra Trees, XGBoost, LightGBM) with a best reported accuracy of 89%.",
      metrics: ["11 features", "6 models evaluated", "89% reported accuracy"],
      businessValue: "Supporting data-driven product quality assessment.",
      image: "/images/wine-quality.png",
      tags: ["Python", "Scikit-learn", "XGBoost", "LightGBM"],
      category: "data-science",
      github: "https://github.com/01Priyanshu/AI-Mini-Project",
      demo: "https://github.com/01Priyanshu/AI-Mini-Project",
    },
    // ===== AGENTIC AI, NLP & RETRIEVAL =====
    {
      title: "MA-Rank - Multi-Agent Resume Screening and Skill Mining System",
      description:
        "Built a 5-agent LLM screening pipeline integrating Neo4j knowledge graphs, semantic skill extraction, and 7 scoring dimensions across 500 augmented resumes and 1,534 job postings - achieving Precision@10 of 0.80 vs. 0.50 BM25 (+60% relative) with explainable deterioration analysis.",
      metrics: ["5 agents", "500 resumes & 1,534 jobs", "7 scoring dimensions", "+60% Precision@10 vs BM25"],
      businessValue: "Improving candidate relevance and enabling more transparent recruitment decisions.",
      image: "/images/ma-rank.png",
      tags: ["Python", "LangGraph", "Neo4j", "Streamlit"],
      category: "ai-ir",
      github: "https://github.com/01Priyanshu/MA-Rank-Multi-Agent-Resume-Screening-and-Skill-Mining-System",
      demo: "https://ma-rank.streamlit.app/",
    },
    {
      title: "MM-RQR - Multimodal Reasoning-Intensive Retrieval",
      description:
        "Contributed to a 42,776-document retrieval benchmark where 7B query rewriting improved BM25 knowledge-retrieval nDCG@10 by 73.4% (35.4 to 61.4). Personally built an evidence-anchor guardrail & fallback across 168 multimodal queries (88 Design, 80 Traffic) comparing 3B and 7B rewriters.",
      metrics: ["42,776 documents", "168 eval queries", "2 model sizes (3B/7B)", "73.4% team benchmark gain"],
      businessValue: "Improving information discovery and mitigating rewrite regressions in AI-powered search.",
      image: "/images/mmr-retrieval.jpg",
      tags: ["Python", "PyTorch", "Vision-Language", "BM25"],
      category: "ai-ir",
      github: "https://github.com/HectorHernandez1/CSE576-project",
      demo: "https://github.com/HectorHernandez1/CSE576-project",
    },
    {
      title: "AI Data Analyst Agent",
      description:
        "Engineered V2 with FastAPI, DuckDB, PostgreSQL, and LangGraph executing verified SQL instead of ungrounded LLM math - achieving 100% result accuracy (20/20) on benchmark suites, 485,240 rows/sec ingestion (1M records in 2.061s), sub-13 ms median query latency, and 146 passing tests (93% query engine & 96% PostgreSQL coverage) with Docker CI.",
      metrics: ["100% SQL accuracy (20/20)", "485,240 rows/sec (1M in 2.06s)", "Sub-13 ms query latency", "146 passing tests"],
      businessValue: "Enabling self-service natural-language analytics backed by deterministic SQL verification.",
      image: "/images/ai-data-analyst-v2.png",
      tags: ["Python", "FastAPI", "DuckDB", "LangGraph"],
      category: "ai-ir",
      github: "https://github.com/01Priyanshu/ai-data-analyst-agent",
      demo: "https://ai-data-analyst-agent-378676488889.us-east1.run.app/",
    },
    {
      title: "Annie - Local Desktop Voice Assistant & Pilot Engine",
      description:
        "Built Annie, a private local desktop AI voice assistant with a red orb interface and Pilot hands-free computer-control mode. Integrates local Whisper wake-word detection and voice-owner verification, Piper speech synthesis, Ollama (qwen3:4b-instruct) reasoning, action approval gates, and Esc-twice emergency stops (OpenUltron / OpenJarvis runtime).",
      metrics: ["Red Orb UI & Pilot Control", "Local Whisper & Owner Auth", "Ollama (qwen3:4b-instruct)", "Approval Gates & Emergency Stop"],
      businessValue: "Hands-free, privacy-first desktop voice automation running locally with explicit safety gates.",
      image: "/images/annie-ai.svg",
      tags: ["Python", "Whisper", "Ollama", "Tauri"],
      category: "ai-ir",
      github: "https://github.com/01Priyanshu/annie",
      demo: "https://github.com/01Priyanshu/annie",
    },
    {
      title: "Helpmate - Wellness Health Chatbot",
      description:
        "Developed a conversational wellness information assistant during a 2-month internship supporting multilingual interactions and conversational context within a responsive TypeScript and Tailwind CSS interface.",
      metrics: ["2 major capabilities (multilingual & context)", "2-month cycle"],
      businessValue: "Making informational wellness resources more accessible through natural language interaction.",
      image: "/images/helpmate-chatbot.png",
      tags: ["Conversational AI", "NLP", "TypeScript", "Vite"],
      category: "ai-ir",
      github: "https://github.com/01Priyanshu/Helpmate-Chatbot",
      demo: "https://helpmate-chatbot.netlify.app/",
    },
    // ===== APPLIED ML & COMPUTER VISION =====
    {
      title: "TalentLens - Evidence-Based Retrieval & Analytics Platform",
      description:
        "Extended into TalentLens V2 with Python, FastAPI, DuckDB, and React: built an evidence-aware NLP pipeline over 100,000 synthetic profiles and 564,721 skill annotations (2,654 profiles/sec, eliminating 210K false positives), achieving 49.59% higher hybrid NDCG@10 over BM25 (0.9727), 6.85x faster two-stage retrieval (4.34 ms), 183.56 req/s, and 95 passing tests.",
      metrics: ["100K profiles / 564K annotations", "+49.59% NDCG@10 vs BM25 (0.9727)", "6.85x faster (4.34 ms latency)", "3,040/3,040 API ok & 95 tests"],
      businessValue: "Eliminating unsupported keyword inflation through evidence-grounded semantic skill retrieval.",
      image: "/images/talentlens.png",
      tags: ["Python", "FastAPI", "DuckDB", "React"],
      category: "ml-cv",
      github: "https://github.com/01Priyanshu/TalentLens",
      demo: "https://github.com/01Priyanshu/TalentLens",
    },
    {
      title: "Diet Recommendation System",
      description:
        "Developed a content-based recipe recommendation system over 500,000+ recipes and nutritional attributes using nearest-neighbor cosine similarity, FastAPI backend endpoints, and an interactive Streamlit interface.",
      metrics: ["500K+ recipes", "2 integrated components (FastAPI & Streamlit)"],
      businessValue: "Simplifying personalized recipe discovery and demonstrating scalable similarity search.",
      image: "/images/diet-recommendation.png",
      tags: ["Python", "Scikit-learn", "FastAPI", "Streamlit"],
      category: "ml-cv",
      github: "https://github.com/01Priyanshu/Diet-Recommendation-System",
      demo: "https://diet-recommendation-system.streamlit.app/",
    },
    {
      title: "OCR-Based Food Allergen Detection and Recommendation System",
      description:
        "Built a 4-stage document-processing pipeline with Python, Tesseract OCR, Flask, SQLAlchemy, and NLP covering image text extraction, preprocessing, allergen matching, and alternative product recommendations.",
      metrics: ["4 processing stages"],
      businessValue: "Simplifying ingredient-label review and helping users flag potential allergens for verification.",
      image: "/images/food-allergen.png",
      tags: ["Python", "Tesseract OCR", "Flask", "NLP"],
      category: "ml-cv",
      github: "https://github.com/01Priyanshu/OCR-Based-Food-Allergen-Detection-and-Recommendation-System",
      demo: "https://github.com/01Priyanshu/OCR-Based-Food-Allergen-Detection-and-Recommendation-System",
    },
    // ===== FULL-STACK & CLOUD APPLICATIONS =====
    {
      title: "WeatherVibe - Weather Forecast Application",
      description:
        "Integrated live weather REST APIs to deliver location-based search, 7-day forecast trends, and environmental indicators within a responsive JavaScript glassmorphism web interface.",
      metrics: ["7-day forecast coverage"],
      businessValue: "Converting external weather API data into accessible and user-friendly insights.",
      image: "/images/weathervibe.jpg",
      tags: ["JavaScript", "HTML", "CSS", "REST APIs"],
      category: "web-cloud",
      github: "https://github.com/01Priyanshu",
      demo: "https://github.com/01Priyanshu",
    },
    {
      title: "LedgerLens - Financial Intelligence, Reconciliation & Risk Platform",
      description:
        "Extended Finance Tracker into LedgerLens V2 using Python, FastAPI, DuckDB, PostgreSQL, and React: processed 1,002,500 synthetic transactions across 10,000 accounts at 822,040 rows/sec (1.22s ETL), detecting 10,000/10,000 defects (100% P/R), cutting query latency by 97.47% (39.56x), reaching 89.12% NLP macro F1 (95.8% acc), 4.32% forecast WAPE, and 111 passing tests.",
      metrics: ["1M+ txns (822K rows/sec)", "39.56x speedup (-97.47% latency)", "100% defect P/R & 89.12% F1", "4.32% WAPE & 111 tests"],
      businessValue: "Enabling automated ledger reconciliation, contextual risk scoring, and high-throughput financial analytics.",
      image: "/images/ledgerlens.png",
      tags: ["Python", "FastAPI", "DuckDB", "React"],
      category: "web-cloud",
      github: "https://github.com/01Priyanshu/LedgerLens",
      demo: "https://github.com/01Priyanshu/LedgerLens",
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
                          Data Science | Data Analytics | Machine Learning | Business Intelligence
                        </motion.p>
                      </div>
                      <motion.div
                        className="max-w-[650px]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                      >
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                          MS Data Science, Analytics &amp; Engineering candidate at Arizona State University, graduating in
                          May 2027. Passionate about transforming complex data into actionable insights, building
                          intelligent systems, and solving real-world problems through analytics, machine learning, and
                          data engineering.
                        </p>

                        <div className="flex items-center gap-2.5 mt-4 text-sm font-medium text-emerald-400">
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
                          <span>Open to Spring 2027 Internships &amp; Full-Time Opportunities from May 2027</span>
                        </div>

                        <div className="flex flex-wrap gap-3 mt-5">
                          <Button
                            asChild
                            className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20 glow-on-hover liquid-button font-semibold"
                          >
                            <a
                              href={getImagePath("/Priyanshu_Patra_Resume.pdf?v=20261223")}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Download className="mr-2 h-4 w-4" />
                              Download Resume
                            </a>
                          </Button>
                          <Button
                            onClick={() => handleSectionChange("projects")}
                            variant="outline"
                            className="border-primary/40 hover:border-primary hover:bg-primary/10 transition-all duration-300"
                          >
                            <FolderCode className="mr-2 h-4 w-4" />
                            View Projects
                          </Button>
                          <Button
                            onClick={() => handleSectionChange("contact")}
                            variant="outline"
                            className="border-primary/40 hover:border-primary hover:bg-primary/10 transition-all duration-300"
                          >
                            <Mail className="mr-2 h-4 w-4" />
                            Contact Me
                          </Button>
                        </div>

                        <div className="flex items-center gap-5 mt-5">
                          <a
                            href="https://github.com/01Priyanshu"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            <Github className="h-5 w-5" />
                          </a>
                          <a
                            href="https://www.linkedin.com/in/priyanshu-patra-01gg"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            <Linkedin className="h-5 w-5" />
                          </a>
                          <a
                            href="mailto:patrapriyanshu22@gmail.com"
                            aria-label="Email"
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            <Mail className="h-5 w-5" />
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
                      <div className="space-y-4 text-center">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-gradient">About Me</h2>
                        <div className="space-y-4 text-muted-foreground md:text-lg leading-relaxed">
                          <p>
                            Hi, I&apos;m Priyanshu Patra! I&apos;m currently pursuing my Master&apos;s in Data Science, Analytics and Engineering at Arizona State University, specializing in Computing and Decision Analytics.
                          </p>
                          <p>
                            I&apos;m passionate about Data Science, Machine Learning, Artificial Intelligence, and Business Analytics. I enjoy transforming complex data into meaningful insights, building intelligent systems, and solving real-world problems. My projects span multi-agent AI systems, multimodal retrieval, database optimization, statistical analysis, and interactive dashboards.
                          </p>
                          <p>
                            My experience as an Instructional Assistant and Grader at ASU, alongside my internships through Edunet Foundation and AICTE (in collaboration with Microsoft &amp; SAP TechSaksham, Shell, EY GDS, and IBM SkillsBuild), has strengthened my technical, analytical, and communication skills. I&apos;m a curious learner who enjoys exploring emerging technologies, taking on new challenges, and building solutions that make a meaningful impact.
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
      <p>Currently pursuing a Master of Science in Data Science, Analytics and Engineering (Computing & Decision Analytics) at Arizona State University, I serve as an Instructional Assistant for CSE 205 and Grader for CSE 511. My work spans multi-agent ranking (MA-Rank), PostgreSQL indexing experiments (IndexMaxxer), and multimodal retrieval (MM-RQR).</p>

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
                                <p className="text-sm font-medium text-primary">GPA: 3.63/4.0</p>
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
                            <p className="text-sm font-medium text-primary">Instructional Assistant | CSE 205 - Object-Oriented Programming and Data Structures</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/20 text-primary border border-primary/30">August 2026 - December 2026</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">Tempe, AZ, USA</Badge>
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Provided technical and instructional support to a cohort of <strong>100 undergraduate students</strong>, personally assisting approximately <strong>10 students weekly</strong> with Java, data structures, debugging, and algorithmic problem-solving.
                          </li>
                          <li>
                            Investigated logic errors, failing test cases, and implementation issues through structured troubleshooting, helping students identify root causes and independently resolve technical problems.
                          </li>
                          <li>
                            Dedicated <strong>10 hours weekly</strong> to instructional support, assignment clarification, exam monitoring, and coordination with faculty to maintain consistent academic operations.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            100 Students Enrolled
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            10 Students Assisted Weekly
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            10 Hours/Week
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Technical Troubleshooting
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Root Cause Analysis
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Quality Assurance
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Java &amp; Data Structures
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
                            <p className="text-sm font-medium text-primary">Grader | CSE 511 - Data Processing at Scale</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/20 text-primary border border-primary/30">August 2026 - December 2026</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">Tempe, AZ, USA</Badge>
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Evaluated approximately <strong>205 technical submissions</strong> across <strong>10 assignments</strong>, validating database queries, data processing implementations, and analytical outputs against standardized evaluation criteria.
                          </li>
                          <li>
                            Consistently completed grading within <strong>2 days</strong> against a <strong>7-day deadline</strong>, delivering feedback up to <strong>5 days ahead of schedule</strong>.
                          </li>
                          <li>
                            Identified and resolved approximately <strong>15 grading and data discrepancies</strong> through automated test suites, structured investigation, and record reconciliation to maintain consistency in academic reporting.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            205 Submissions Evaluated
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            10 Assignments
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            2-Day Turnaround (5 Days Ahead)
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            ~15 Discrepancies Resolved
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Data Validation
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            SQL &amp; Database Systems
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Automated Testing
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
                            <p className="text-sm font-medium text-primary">AI Development Intern</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">February 2025 - March 2025</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">New Delhi, India</Badge>
                            <CertificatePreview
                              title="Microsoft & SAP Internship Certificate"
                              imagePath="/images/microsoft-sap-certificate.png"
                            />
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Automated <strong>3 stages</strong> of resume evaluation, including text extraction, relevance scoring, and candidate ranking, using Python and natural language processing.
                          </li>
                          <li>
                            Developed a Flask REST API to transform unstructured resume data into structured analytical outputs, supporting standardized scoring and repeatable evaluation.
                          </li>
                          <li>
                            Applied data preprocessing, feature extraction, and information retrieval techniques during a <strong>4-week</strong> project-based internship focused on AI-driven recruitment analytics.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            3 Automated Stages
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            4-Week Program
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Information Retrieval
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Python &amp; NLP
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            REST API Development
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
                            <Badge className="bg-primary/10 text-foreground">December 2024 - January 2025</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">New Delhi, India</Badge>
                            <CertificatePreview
                              title="Shell Internship Certificate"
                              imagePath="/placeholder.svg?height=500&width=800&text=Shell Certificate"
                            />
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Developed Helpmate, a conversational wellness assistant supporting multilingual queries and contextual conversations to make informational resources more accessible.
                          </li>
                          <li>
                            Refined conversational workflows, response handling, and user interactions over a <strong>2-month development cycle</strong>, incorporating mentor feedback into application improvements.
                          </li>
                          <li>
                            Translated project requirements into a functional application and demonstrated its capabilities during the internship evaluation.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            2-Month Development Cycle
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            Multilingual &amp; Contextual AI
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            NLP
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Conversational AI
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
                            <p className="text-sm font-medium text-primary">Full Stack Development Intern</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">September 2024 - November 2024</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">New Delhi, India</Badge>
                            <CertificatePreview
                              title="EY GDS Internship Certificate"
                              imagePath="/images/ey-certificate.png"
                            />
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Integrated <strong>4 financial management workflows</strong>, including income tracking, expense management, budget monitoring, and financial performance analysis, within a MERN-based application.
                          </li>
                          <li>
                            Transformed transaction data into interactive financial reports and spending visualizations using Recharts, supporting expense analysis and budget monitoring.
                          </li>
                          <li>
                            Implemented JWT authentication and role-based access control to support secure financial data management and authorized user access.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            4 Financial Workflows
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            12-Week Internship
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Financial Analytics
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Interactive Reporting
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Data Security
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
                              Edunet Foundation, IBM SkillsBuild Initiative
                            </h3>
                            <p className="text-sm font-medium text-primary">AI Intern</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">August 2023 - October 2023</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">New Delhi, India</Badge>
                            <CertificatePreview
                              title="IBM Internship Certificate"
                              imagePath="/images/ibm-certificate.png"
                            />
                          </div>
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground text-sm">
                          <li>
                            Investigated cybersecurity and data privacy risks through a controlled Python-based security research prototype.
                          </li>
                          <li>
                            Documented security considerations, potential vulnerabilities, and defensive safeguards throughout a <strong>3-month internship</strong>.
                          </li>
                          <li>
                            Presented technical findings and project documentation, demonstrating an understanding of information security and responsible data handling.
                          </li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/20 text-primary border border-primary/30">
                            3-Month Internship
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Python
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Data Security
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Risk Assessment
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Information Security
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
                            {["Python", "SQL", "Java", "Julia", "Pandas", "NumPy", "Exploratory Data Analysis (EDA)", "Data Cleaning", "Data Transformation", "Data Validation", "Data Profiling", "Root Cause Analysis"].map((tag) => (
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
                            Business Intelligence &amp; Visualization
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
                            {["Power BI", "Tableau", "Excel", "Power Query", "Power Pivot", "Pivot Tables", "DAX", "Data Modeling", "KPI Reporting", "Matplotlib", "Looker"].map((tag) => (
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
                            Statistics &amp; Machine Learning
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
                            {["Regression Analysis", "Hypothesis Testing", "A/B Testing", "Time Series Analysis", "Scikit-learn", "Statsmodels", "Random Forest", "Gradient Boosting", "Neural Networks", "TensorFlow", "PyTorch", "Linear Algebra", "Calculus", "Optimization"].map((tag) => (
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
                            Artificial Intelligence &amp; NLP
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
                            {["Generative AI", "LLMs", "NLP", "LangGraph", "Information Retrieval", "Recommendation Systems", "Model Evaluation", "Transformers"].map((tag) => (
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
                            {["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Neo4j", "Snowflake", "dbt", "Stored Procedures", "Query Optimization", "ETL/ELT", "Data Warehousing", "Pipeline Monitoring", "Performance Benchmarking", "HypoPG"].map((tag) => (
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
                            Cloud &amp; Development Tools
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
                            {["AWS", "Azure", "GCP", "Databricks", "Git", "Docker", "Flask", "FastAPI", "Streamlit", "Automated Testing", "GitHub", "Jupyter Notebook"].map((tag) => (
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
