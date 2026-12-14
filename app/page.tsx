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
  Instagram,
  ChevronRight,
  ChevronLeft,
  Download,
  Phone,
  MapPin,
  GraduationCap,
  BookOpen,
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

import SectionTransition from "@/components/section-transition"
import ColorTransition from "@/components/color-transition"
import ParticlesBackground from "@/components/particles-background"
// Update the import section to include the ResumePreview component
import ProjectCard from "@/components/project-card"
import { getImagePath } from "@/lib/utils"

export default function Home() {
  const [activeSection, setActiveSection] = useState("about")
  const [direction, setDirection] = useState(0)
  const [showScrollToTop, setShowScrollToTop] = useState(false)

  // Define the order of sections for navigation
  const sectionOrder = ["about", "education", "experience", "skills", "projects", "contact"]

  // Function to navigate to the next or previous section
  const navigateSection = (dir: "next" | "prev") => {
    const currentIndex = sectionOrder.indexOf(activeSection)
    let newIndex

    if (dir === "next") {
      newIndex = (currentIndex + 1) % sectionOrder.length
      setDirection(1)
    } else {
      newIndex = currentIndex === 0 ? sectionOrder.length - 1 : currentIndex - 1
      setDirection(-1)
    }

    setActiveSection(sectionOrder[newIndex])
  }

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        navigateSection("next")
      } else if (e.key === "ArrowLeft") {
        navigateSection("prev")
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeSection])

  // Show scroll to top button after scrolling down
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollToTop(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Function to handle section change
  const handleSectionChange = (section) => {
    const currentIndex = sectionOrder.indexOf(activeSection)
    const newIndex = sectionOrder.indexOf(section)

    setDirection(newIndex > currentIndex ? 1 : -1)
    setActiveSection(section)
  }

  // Sample project data
  const projects = [
    // ===== DATA ANALYST / DATA SCIENCE PROJECTS =====
    {
      title: "E-Commerce Sales Dashboard",
      description:
        "Power BI dashboard analyzing e-commerce sales performance by state, category, payment mode, and monthly profit trends. Built with DAX measures and interactive slicers.",
      image: "/images/ecommerce-sales-dashboard.png",
      tags: ["Power BI", "DAX"],
      category: "data",
      github: "https://github.com/01Priyanshu/Ecommerce-sales-analysis",
      demo: "https://github.com/01Priyanshu/Ecommerce-sales-analysis",
    },
    {
      title: "Call Centre Performance Dashboard",
      description:
        "Excel dashboard tracking call centre KPIs (call volume, avg handle time, customer satisfaction, agent performance) using a Power Pivot data model and DAX measures across 4 sheets.",
      image: "/images/call-centre-dashboard.png",
      tags: ["Excel", "Power Pivot", "DAX"],
      category: "data",
      github: "https://github.com/01Priyanshu/CallCentre_Performance_Dashboard",
      demo: "https://github.com/01Priyanshu/CallCentre_Performance_Dashboard",
    },
    {
      title: "British Airways Reviews Dashboard",
      description:
        "Tableau dashboard analyzing 1,300+ customer reviews, covering ratings, aircraft type, country, and monthly trends, with interactive filters.",
      image: "/images/british-airways-dashboard.png",
      tags: ["Tableau"],
      category: "data",
      github: "https://github.com/01Priyanshu/british-airways-reviews-tableau",
      demo: "https://github.com/01Priyanshu/british-airways-reviews-tableau",
    },
    {
      title: "Closing the Gap — Food Insecurity Dashboard",
      description:
        "Excel dashboard analyzing food insecurity and food bank coverage gaps across DC, Maryland, and Virginia (2014–2015) using PivotTables and a filled map.",
      image: "/images/food-insecurity-dashboard.png",
      tags: ["Excel", "Pivot Tables"],
      category: "data",
      github: "https://github.com/01Priyanshu/CAFB-food-insecurity-dashboard",
      demo: "https://github.com/01Priyanshu/CAFB-food-insecurity-dashboard",
    },
    {
      title: "IndexMaxxer — PostgreSQL Workload & Index Advisor",
      description:
        "PostgreSQL workload analysis and experimental index advisor built with FastAPI, React, and HypoPG. Contributed benchmark experiments, comparisons, and dashboard visuals; the leading composite index cut estimated cost by 63.7% and measured read time by 29.2%.",
      image: "/images/indexmaxxer.jpg",
      tags: ["Python", "PostgreSQL", "HypoPG", "FastAPI", "React"],
      category: "data",
      github: "https://github.com/01Priyanshu/indexmaxxer",
      demo: "https://github.com/01Priyanshu/indexmaxxer",
    },
    {
      title: "Urban vs Rural Energy Intensity Analysis",
      description:
        "Merged NREL and USDA datasets to engineer an Energy Intensity Index across Arizona. Built OLS regression models identifying transportation fuel as the dominant driver and generated choropleth maps for actionable EV policy recommendations.",
      image: "/images/energy-intensity.png",
      tags: ["Python", "Pandas", "GeoPandas", "Matplotlib"],
      category: "data",
      github: "https://github.com/01Priyanshu/Urban-vs.-Rural-Energy-Intensity-and-Efficiency",
      demo: "https://colab.research.google.com/drive/1TmBxNbwtYn8BBB0CGc_fwYx-E64ULyeK?usp=sharing",
    },
    {
      title: "WeatherVibe — Live Weather Dashboard",
      description:
        "Designed and deployed a real-time weather dashboard featuring city search, 7-day forecast, UV index tracking, and animated glassmorphism UI. Deployed on Google Cloud Run.",
      image: "/images/weathervibe.jpg",
      tags: ["HTML", "CSS", "JavaScript", "Open-Meteo API"],
      category: "data",
      github: "https://github.com/01Priyanshu",
      demo: "https://github.com/01Priyanshu",
    },
    {
      title: "Finance Tracker",
      description:
        "Developed a full-stack web application to track and analyze personal finances using the MERN stack, Recharts visualizations, and JWT authentication.",
      image: "/images/finance-tracker.png",
      tags: ["MERN Stack", "React", "MongoDB", "Recharts"],
      category: "data",
      github: "https://github.com/01Priyanshu/Finance-Tracker-A-Smart-Personal-Finance-Management-System",
      demo: "https://finance-tracker-dev.vercel.app/",
    },
    {
      title: "E-Commerce Intelligence & Recommendation Platform",
      description:
        "Built an end-to-end ML-powered e-commerce analytics and recommendation system with 5 production models, automated ETL pipelines, Streamlit dashboards, and FastAPI prediction endpoints.",
      image: "/images/ecommerce-recommendation.jpg",
      tags: ["Python", "FastAPI", "Streamlit", "MLflow", "PostgreSQL"],
      category: "data",
      github: "https://github.com/01Priyanshu/Enterprise-E-Commerce-Intelligence-Recommendation-Platform",
      demo: "https://github.com/01Priyanshu/Enterprise-E-Commerce-Intelligence-Recommendation-Platform",
    },
    {
      title: "Wine Quality Analysis",
      description:
        "Performed exploratory data analysis and predictive modeling to identify key chemical properties driving wine quality.",
      image: "/images/wine-quality.png",
      tags: ["Data Analysis", "Machine Learning", "Python", "EDA"],
      category: "data",
      github: "https://github.com/01Priyanshu/AI-Mini-Project",
      demo: "https://github.com/01Priyanshu/AI-Mini-Project",
    },
    // ===== AI & AGENTIC SYSTEMS PROJECTS =====
    {
      title: "MA Rank - Multi Agent Resume Screening System",
      description:
        "Built a five-agent LLM pipeline (parsing, normalization, graph writing, ranking, consensus) using LangGraph and Neo4j. Achieved Precision@10 of 0.80 vs. 0.50 for BM25 (nDCG@10: 0.9743) across 500 resumes and 1,534 job postings.",
      image: "/images/ma-rank.png",
      tags: ["Python", "LangGraph", "Neo4j", "NLP", "Streamlit"],
      category: "ai",
      github: "https://github.com/01Priyanshu/MA-Rank-Multi-Agent-Resume-Screening-and-Skill-Mining-System",
      demo: "https://ma-rank.streamlit.app/",
    },
    {
      title: "MM-RQR — Multimodal Reasoning-Intensive Retrieval",
      description:
        "Team research (CSE 576, ASU) on vision-language query rewriting with a fixed retriever on MRMR (nDCG@10). Implemented and evaluated an evidence-anchor guardrail for 3B and 7B rewriters with automated tests across 88 Design and 80 Traffic queries.",
      image: "/images/mmr-retrieval.jpg",
      tags: ["Python", "Vision-Language", "Info Retrieval", "GRPO"],
      category: "ai",
      github: "https://github.com/HectorHernandez1/CSE576-project",
      demo: "https://github.com/HectorHernandez1/CSE576-project",
    },
    {
      title: "AI Data Analyst Agent",
      description:
        "Built and deployed an AI-powered data analysis agent that converts natural language questions into SQL queries, auto-generates visualizations, and delivers actionable business insights from any CSV dataset. Deployed on Google Cloud Run.",
      image: "/images/ai-data-analyst-agent.jpg",
      tags: ["Python", "Google Gemini API", "Flask", "Pandas", "SQLite", "Matplotlib"],
      category: "ai",
      github: "https://github.com/01Priyanshu/ai-data-analyst-agent",
      demo: "https://ai-data-analyst-agent-378676488889.us-east1.run.app/",
    },
    {
      title: "AI-Powered Resume Screening System",
      description:
        "Built an AI-powered resume screening system to automate and rank job applicants based on predefined criteria, improving processing efficiency by 20%.",
      image: "/images/resume-screening.png",
      tags: ["Machine Learning", "Python", "NLP", "AI"],
      category: "ai",
      github: "https://github.com/01Priyanshu/AI-Resume-Screening-and-Ranking-System",
      demo: "https://ai-resume-screening-omega.vercel.app/",
    },
    {
      title: "Helpmate - Wellness Health Chatbot",
      description:
        "Developed an AI-driven chatbot providing health assistance and personalized wellness recommendations using NLP techniques.",
      image: "/images/helpmate-chatbot.png",
      tags: ["NLP", "AI", "Python", "Chatbot"],
      category: "ai",
      github: "https://github.com/01Priyanshu/Helpmate-Chatbot",
      demo: "https://helpmate-chatbot.netlify.app/",
    },
    {
      title: "Diet Recommendation System",
      description:
        "Developed a personalized diet recommendation system using Nearest Neighbors cosine similarity, FastAPI, and Streamlit on 500K+ recipes.",
      image: "/images/diet-recommendation.png",
      tags: ["Machine Learning", "FastAPI", "Streamlit", "Python"],
      category: "ai",
      github: "https://github.com/01Priyanshu/Diet-Recommendation-System",
      demo: "https://diet-recommendation-system.streamlit.app/",
    },
    {
      title: "OCR Based Food Allergen Detection and Recommendation System",
      description:
        "Designed a system to detect allergens from food labels using OCR and provide safe alternative recommendations.",
      image: "/images/food-allergen.png",
      tags: ["OCR", "Python", "Flask", "AI"],
      category: "ai",
      github: "https://github.com/01Priyanshu/OCR-Based-Food-Allergen-Detection-and-Recommendation-System",
      demo: "https://github.com/01Priyanshu/OCR-Based-Food-Allergen-Detection-and-Recommendation-System",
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
    <div className="flex min-h-screen flex-col bg-background overflow-hidden">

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
        <div className="container flex h-16 items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <Link href="/" className="flex items-center gap-2 font-bold text-xl group cursor-hover">
              <Terminal className="h-5 w-5 text-primary group-hover:animate-bounce-slow transition-colors" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary animate-gradient bg-size-200">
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
            className="flex items-center gap-4"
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
            <Link
              href="https://x.com/priyanshu_thone"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-125 magnetic-item cursor-hover"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 hover:text-primary transition-colors"
              >
                <path d="M4 4l11.733 16h4.267l-11.733 -16z"></path>
                <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path>
              </svg>
              <span className="sr-only">X (formerly Twitter)</span>
            </Link>
            <Link
              href="https://www.instagram.com/the_priyanshu_patra/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-125 magnetic-item cursor-hover"
            >
              <Instagram className="h-5 w-5 hover:text-primary transition-colors" />
              <span className="sr-only">Instagram</span>
            </Link>
            {/* Find the section with the Download CV button and replace it with this code: */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                className="hidden md:flex bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 neon-glow cursor-hover"
                onClick={() => handleSectionChange("contact")}
              >
                <Mail className="mr-2 h-4 w-4" />
                Contact Me
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </header>

      <main className="flex-1 relative">
        {/* Social Sidebar */}
        <SocialSidebar />

        {/* Section Navigation Buttons */}
        <div className="fixed left-4 top-1/2 transform -translate-y-1/2 z-40 flex flex-col gap-4">
          <motion.button
            onClick={() => navigateSection("prev")}
            className="p-2 rounded-full bg-primary/20 hover:bg-primary/40 transition-colors cursor-hover"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="h-6 w-6 text-primary" />
          </motion.button>
        </div>

        <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40 flex flex-col gap-4">
          <motion.button
            onClick={() => navigateSection("next")}
            className="p-2 rounded-full bg-primary/20 hover:bg-primary/40 transition-colors cursor-hover"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="h-6 w-6 text-primary" />
          </motion.button>
        </div>

        {/* Section Indicators */}
        <div className="fixed left-1/2 bottom-8 transform -translate-x-1/2 z-40 flex gap-2">
          {sectionOrder.map((section) => (
            <motion.button
              key={section}
              onClick={() => handleSectionChange(section)}
              className={`w-3 h-3 rounded-full cursor-hover ${
                activeSection === section ? "bg-primary" : "bg-primary/30"
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              animate={activeSection === section ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.5 }}
            />
          ))}
        </div>

        {/* Section Content */}
        <div className="relative w-full h-[calc(100vh-4rem)] overflow-hidden">
          {/* About/Hero Section */}
          <SectionTransition isActive={activeSection === "about"} direction={direction}>
            <div className="h-full overflow-y-auto overflow-x-hidden custom-scrollbar">
              <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-r from-primary/10 via-background to-secondary/10 animate-gradient relative overflow-hidden">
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
                            My experience as an Instructional Assistant and Grader at ASU has strengthened my technical, analytical, and communication skills. I&apos;m a curious learner who enjoys exploring emerging technologies, taking on new challenges, and building solutions that make a meaningful impact. Beyond technology, I enjoy playing badminton.
                          </p>
                        </div>
                      </div>

                      {/* Remove the "My Journey" section */}
                    </motion.div>

                    {/* Code Editor Column */}
                    <motion.div
                      className="flex flex-col space-y-4"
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
          </SectionTransition>

          {/* Education Section */}
          <SectionTransition isActive={activeSection === "education"} direction={direction}>
            <div className="h-full overflow-y-auto overflow-x-hidden custom-scrollbar">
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
                        <ul className="grid grid-cols-2 gap-2">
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
          </SectionTransition>

          {/* Experience Section */}
          <SectionTransition isActive={activeSection === "experience"} direction={direction}>
            <div className="h-full overflow-y-auto overflow-x-hidden custom-scrollbar">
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
                      className="relative pl-8 pb-8 border-l-2 border-primary/50 transition-all duration-300 hover:border-l-primary"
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
                            <h3 className="text-xl font-bold flex items-center gap-2">
                              <Star className="h-5 w-5 text-accent" />
                              Arizona State University
                            </h3>
                            <p className="text-sm font-medium text-primary">Instructional Assistant, CSE 205: Object Oriented Programming & Data Structures</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-primary/20 text-primary border border-primary/30">Sep 2026 – Present</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">Tempe, AZ</Badge>
                          </div>
                        </div>
                        <p className="text-muted-foreground">
                          Guide CSE 205 students through Java, object-oriented programming, data structures and debugging during office hours and course discussions. Clarify assignment requirements, support problem-solving, and assist with instructional activities, including Honorlock review.
                        </p>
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
                      className="relative pl-8 pb-8 border-l-2 border-primary/50 transition-all duration-300 hover:border-l-primary"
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
                            <h3 className="text-xl font-bold flex items-center gap-2">
                              <Star className="h-5 w-5 text-accent" />
                              Arizona State University
                            </h3>
                            <p className="text-sm font-medium text-primary">Grader, CSE 511: Data Processing at Scale</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-primary/20 text-primary border border-primary/30">Aug 2026 – Present</Badge>
                            <Badge variant="outline" className="text-xs text-muted-foreground">Tempe, AZ</Badge>
                          </div>
                        </div>
                        <p className="text-muted-foreground">
                          Evaluate assignments and assessments for graduate-level CSE 511: Data Processing at Scale, applying course rubrics to provide consistent grading and constructive feedback. Collaborate with the instructor and teaching team to resolve grading questions and complete evaluations on schedule.
                        </p>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Data Processing at Scale
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Distributed Systems
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Big Data
                          </Badge>
                          <Badge className="bg-primary/10 hover:bg-primary/20 text-foreground border-none transition-colors">
                            Course Assessment
                          </Badge>
                        </div>
                      </div>
                    </motion.div>

                    {/* Experience 3: Microsoft & SAP */}
                    <motion.div
                      className="relative pl-8 pb-8 border-l-2 border-primary/50 transition-all duration-300 hover:border-l-primary"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.15 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground transition-transform duration-300 hover:scale-110 shadow-lg shadow-primary/20">
                        <span className="text-xs font-bold">3</span>
                      </div>
                      <div className="space-y-2 transition-all duration-300 hover:translate-x-2 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent hover-light animated-border cursor-hover">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-bold flex items-center gap-2">
                              <Star className="h-5 w-5 text-accent" />
                              Edunet Foundation, Microsoft & SAP Initiative
                            </h3>
                            <p className="text-sm font-medium text-primary">AICTE Virtual Intern</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">Feb 2025 – Mar 2025</Badge>
                            <CertificatePreview
                              title="Microsoft & SAP Internship Certificate"
                              imagePath="/images/microsoft-sap-certificate.png"
                            />
                          </div>
                        </div>
                        <p className="text-muted-foreground">
                          Developed an NLP-based resume screening pipeline using Python and spaCy for candidate scoring and ranking during a mentor-guided virtual internship. Built a Flask REST API to serve the screening model and return resume scores.
                        </p>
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
                      className="relative pl-8 pb-8 border-l-2 border-primary/50 transition-all duration-300 hover:border-l-primary"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground transition-transform duration-300 hover:scale-110 shadow-lg shadow-primary/20">
                        <span className="text-xs font-bold">4</span>
                      </div>
                      <div className="space-y-2 transition-all duration-300 hover:translate-x-2 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent hover-light animated-border cursor-hover">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-bold flex items-center gap-2">
                              <Star className="h-5 w-5 text-accent" />
                              Edunet Foundation in collaboration with Shell
                            </h3>
                            <p className="text-sm font-medium text-primary">AI Intern</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">Dec 2024 – Jan 2025</Badge>
                            <CertificatePreview
                              title="Shell Internship Certificate"
                              imagePath="/placeholder.svg?height=500&width=800&text=Shell Certificate"
                            />
                          </div>
                        </div>
                        <p className="text-muted-foreground">
                          Developed Helpmate – an AI-driven Wellness Health Chatbot for health assistance and recommendations. Optimized chatbot responses using data modeling techniques for improved user interaction. Incorporated mentor feedback and presented the final project to industry experts.
                        </p>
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
                      className="relative pl-8 pb-8 border-l-2 border-primary/50 transition-all duration-300 hover:border-l-primary"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.25 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground transition-transform duration-300 hover:scale-110 shadow-lg shadow-primary/20">
                        <span className="text-xs font-bold">5</span>
                      </div>
                      <div className="space-y-2 transition-all duration-300 hover:translate-x-2 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent hover-light animated-border cursor-hover">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-bold flex items-center gap-2">
                              <Star className="h-5 w-5 text-accent" />
                              Edunet Foundation, EY-GDS Initiative
                            </h3>
                            <p className="text-sm font-medium text-primary">AICTE Virtual Intern</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">Sep 2024 – Nov 2024</Badge>
                            <CertificatePreview
                              title="EY GDS Internship Certificate"
                              imagePath="/images/ey-certificate.png"
                            />
                          </div>
                        </div>
                        <p className="text-muted-foreground">
                          Built an expense tracking application using the MERN stack and Recharts, providing visual summaries of recorded expenses during a mentor-guided virtual internship. Implemented JWT authentication and role-based access control to separate user data in an AWS-hosted application.
                        </p>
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
                      className="relative pl-8 pb-8 border-l-2 border-primary/50 transition-all duration-300 hover:border-l-primary"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground transition-transform duration-300 hover:scale-110 shadow-lg shadow-primary/20">
                        <span className="text-xs font-bold">6</span>
                      </div>
                      <div className="space-y-2 transition-all duration-300 hover:translate-x-2 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent hover-light animated-border cursor-hover">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-bold flex items-center gap-2">
                              <Star className="h-5 w-5 text-accent" />
                              Edunet Foundation in collaboration with IBM
                            </h3>
                            <p className="text-sm font-medium text-primary">AI Intern</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-primary/10 text-foreground">Aug 2023 – Oct 2023</Badge>
                            <CertificatePreview
                              title="IBM Internship Certificate"
                              imagePath="/images/ibm-certificate.png"
                            />
                          </div>
                        </div>
                        <p className="text-muted-foreground">
                          Developed a Keylogger to securely monitor and record keystrokes using AI-driven solutions. Researched keylogging techniques, enhancing knowledge of AI applications in data security. Completed milestones ahead of schedule and delivered a final presentation showcasing system capabilities.
                        </p>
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
          </SectionTransition>

          {/* Skills Section */}
          <SectionTransition isActive={activeSection === "skills"} direction={direction}>
            <div className="h-full overflow-y-auto overflow-x-hidden custom-scrollbar">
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
                                  <span className="text-primary mr-1.5">&gt;</span> Data Cleaning & EDA
                                </span>
                                <span className="text-muted-foreground">90%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "90%" }} transition={{ duration: 1, delay: 0.5 }} />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 pt-3 border-t border-primary/10">
                            {["Python", "SQL", "Pandas", "NumPy", "Data Cleaning", "EDA"].map((tag) => (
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
                            {["Power BI", "Tableau", "Excel", "Power Pivot", "DAX", "Data Modeling", "KPIs"].map((tag) => (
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
                            {["Regression", "Hypothesis Testing", "A/B Testing", "Time Series", "Statsmodels", "Optimization"].map((tag) => (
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
                            {["Scikit-learn", "PyTorch", "TensorFlow", "NLP", "Info Retrieval", "LangGraph", "Evaluation"].map((tag) => (
                              <Badge key={tag} variant="outline" className="text-[10px] bg-primary/5 border-primary/20 text-foreground py-0 px-2">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* 5. Databases & Data Modeling */}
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
                            Databases & Architecture
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4 flex-1 flex flex-col justify-between">
                          <div className="space-y-3">
                            <div className="space-y-1 progress-bar-animated">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium code-font flex items-center">
                                  <span className="text-primary mr-1.5">&gt;</span> PostgreSQL & MySQL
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
                                  <span className="text-primary mr-1.5">&gt;</span> MongoDB (NoSQL)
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
                                  <span className="text-primary mr-1.5">&gt;</span> Neo4j (Graph DB)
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
                                  <span className="text-primary mr-1.5">&gt;</span> Indexing & Query Tuning
                                </span>
                                <span className="text-muted-foreground">88%</span>
                              </div>
                              <div className="h-1.5 w-full bg-secondary/10 rounded-full overflow-hidden">
                                <motion.div className="progress-value h-full bg-gradient-to-r from-primary/80 to-accent/80 rounded-full" initial={{ width: 0 }} animate={{ width: "88%" }} transition={{ duration: 1, delay: 0.5 }} />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 pt-3 border-t border-primary/10">
                            {["PostgreSQL", "MySQL", "MongoDB", "Neo4j", "HypoPG", "Stored Procedures", "ETL"].map((tag) => (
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
                            {["AWS", "Azure", "GCP", "Docker", "Git", "FastAPI", "Flask", "Streamlit"].map((tag) => (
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
          </SectionTransition>

          {/* Projects Section */}
          <SectionTransition isActive={activeSection === "projects"} direction={direction}>
            <div className="h-full overflow-y-auto overflow-x-hidden custom-scrollbar">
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
                  <div className="mt-12 space-y-16">
                    {/* Data Analyst / Data Science Projects */}
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold border-b border-primary/20 pb-2 text-primary inline-block">Data Analyst / Data Science</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-4">
                        {projects
                          .filter((p) => p.category === "data")
                          .map((project, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                              <ProjectCard project={project} />
                            </motion.div>
                          ))}
                      </div>
                    </div>
                    {/* AI / Agentic Projects */}
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold border-b border-primary/20 pb-2 text-primary inline-block">AI & Agentic Systems</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-4">
                        {projects
                          .filter((p) => p.category === "ai")
                          .map((project, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                              <ProjectCard project={project} />
                            </motion.div>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </SectionTransition>

          {/* Contact Section */}
          <SectionTransition isActive={activeSection === "contact"} direction={direction}>
            <div className="h-full overflow-y-auto overflow-x-hidden custom-scrollbar">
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
                            <MapPin className="h-5 w-5 text-primary" />
                            <span className="code-font">Tempe, AZ, USA</span>
                          </motion.div>
                          <motion.div
                            className="flex items-center gap-3 transition-all duration-300 hover:translate-x-2 p-2 rounded-lg bg-primary/5 hover-light cursor-hover"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                            whileHover={{ x: 10, backgroundColor: "rgba(255, 59, 48, 0.15)" }}
                          >
                            <Mail className="h-5 w-5 text-primary" />
                            <a href="mailto:patrapriyanshu22@gmail.com" className="hover:text-primary transition-colors code-font">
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
                            <Phone className="h-5 w-5 text-primary" />
                            <a href="tel:+16232008862" className="hover:text-primary transition-colors code-font">
                              +1(623)-200-8862
                            </a>
                          </motion.div>
                          <motion.div
                            className="flex items-center gap-3 transition-all duration-300 hover:translate-x-2 p-2 rounded-lg bg-primary/5 hover-light cursor-hover"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.4 }}
                            whileHover={{ x: 10, backgroundColor: "rgba(255, 59, 48, 0.15)" }}
                          >
                            <Linkedin className="h-5 w-5 text-primary" />
                            <Link
                              href="https://www.linkedin.com/in/priyanshu-patra-01gg"
                              className="hover:text-primary transition-colors code-font"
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
                            <Github className="h-5 w-5 text-primary" />
                            <Link
                              href="https://github.com/01Priyanshu"
                              className="hover:text-primary transition-colors code-font"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              github.com/01Priyanshu
                            </Link>
                          </motion.div>
                          <motion.div
                            className="flex items-center gap-3 transition-all duration-300 hover:translate-x-2 p-2 rounded-lg bg-primary/5 hover-light cursor-hover"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.6 }}
                            whileHover={{ x: 10, backgroundColor: "rgba(255, 59, 48, 0.15)" }}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-5 w-5 text-primary"
                            >
                              <path d="M4 4l11.733 16h4.267l-11.733 -16z"></path>
                              <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path>
                            </svg>
                            <Link
                              href="https://x.com/priyanshu_thone"
                              className="hover:text-primary transition-colors code-font"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              x.com/priyanshu_thone
                            </Link>
                          </motion.div>
                          <motion.div
                            className="flex items-center gap-3 transition-all duration-300 hover:translate-x-2 p-2 rounded-lg bg-primary/5 hover-light cursor-hover"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.7 }}
                            whileHover={{ x: 10, backgroundColor: "rgba(255, 59, 48, 0.15)" }}
                          >
                            <Instagram className="h-5 w-5 text-primary" />
                            <Link
                              href="https://www.instagram.com/the_priyanshu_patra/"
                              className="hover:text-primary transition-colors code-font"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              instagram.com/the_priyanshu_patra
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
                            href="https://x.com/priyanshu_thone"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-transform hover:scale-125 cursor-hover"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-5 w-5 hover:text-primary transition-colors"
                            >
                              <path d="M4 4l11.733 16h4.267l-11.733 -16z"></path>
                              <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path>
                            </svg>
                            <span className="sr-only">X (formerly Twitter)</span>
                          </Link>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.9 }}>
                          <Link
                            href="https://www.instagram.com/the_priyanshu_patra/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-transform hover:scale-125 cursor-hover"
                          >
                            <Instagram className="h-5 w-5 hover:text-primary transition-colors" />
                            <span className="sr-only">Instagram</span>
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
          </SectionTransition>
        </div>
      </main>
    </div>
  )
}
