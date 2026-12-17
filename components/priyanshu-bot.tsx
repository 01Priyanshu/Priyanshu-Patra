"use client"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCcw, Send, X, Sparkles, ArrowUpRight } from "lucide-react"
import { getImagePath } from "@/lib/utils"

interface PriyanshuBotProps {
  onNavigateSection?: (section: string) => void
}

interface BotActionLink {
  label: string
  section?: string
  href?: string
}

interface ChatMessage {
  id: string
  role: "bot" | "user"
  text: string
  action?: BotActionLink
}

interface KnowledgeEntry {
  id: string
  label: string
  group: "overview" | "experience" | "projects"
  keywords: string[]
  answer: string
  action?: BotActionLink
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  // QUICK OVERVIEW
  {
    id: "who",
    label: "Who is Priyanshu?",
    group: "overview",
    keywords: ["who", "priyanshu", "about", "intro", "introduce", "background", "bio"],
    answer:
      "Priyanshu Patra is a Data Science & Analytics graduate student at Arizona State University (M.S. in DSAE, Computing & Decision Analytics concentration, 3.63/4.0 GPA, expected May 2027). He bridges BI analytics (Power BI, Tableau, SQL, Excel), applied machine learning, database benchmarking, and multi-agent / multimodal AI systems.",
    action: { label: "Go to About", section: "about" },
  },
  {
    id: "journey",
    label: "Summarize his journey",
    group: "overview",
    keywords: ["journey", "story", "summary", "summarize", "timeline", "career", "path"],
    answer:
      "Priyanshu earned his B.Tech in Computer Science & Engineering from SRM (3.58/4.0 GPA) in 2024, completed four industry-backed virtual internships with IBM, EY-GDS, Shell, and Microsoft & SAP, and is now pursuing his M.S. in Data Science, Analytics & Engineering at ASU (3.63/4.0 GPA). At ASU he has supported 100 CSE 205 students as an Instructional Assistant and graded 205 CSE 511 students, while shipping projects across BI dashboards, PostgreSQL indexing (IndexMaxxer), multi-agent ranking (MA-Rank), and multimodal retrieval (MM-RQR).",
    action: { label: "View Education", section: "education" },
  },
  {
    id: "roles",
    label: "Roles he fits",
    group: "overview",
    keywords: ["role", "roles", "fit", "job", "position", "looking", "target", "data analyst", "data scientist", "ml engineer"],
    answer:
      "Priyanshu is a strong fit for Data Analyst, Business Intelligence Analyst, Data Scientist, Applied ML Engineer, and AI/Data Engineer roles. He is equally comfortable building executive Power BI / Tableau / Excel dashboards, writing complex SQL and tuning PostgreSQL indexes, and engineering Python / LangGraph / PyTorch ML pipelines.",
    action: { label: "Explore Skills", section: "skills" },
  },
  {
    id: "hire",
    label: "Why hire him?",
    group: "overview",
    keywords: ["why", "hire", "strength", "stand out", "unique", "impact", "value"],
    answer:
      "1) Proven end-to-end execution: from raw CSVs and FIPS-joined government datasets to deployed Cloud Run / Streamlit apps and Power BI / Tableau executive dashboards.\n2) Measured rigor: benchmarked PostgreSQL composite indexes (-29.2% read time), multi-agent ranking (0.80 Precision@10 vs 0.50 BM25), and automated NLP screening (~20% faster).\n3) Clear communicator: mentored 100 undergrads in Java/OOP and evaluated 205 grad students in distributed data processing at ASU.",
    action: { label: "Contact Priyanshu", section: "contact" },
  },
  {
    id: "availability",
    label: "Graduation & availability",
    group: "overview",
    keywords: ["start", "when", "available", "availability", "graduate", "graduation", "may 2027", "location", "tempe", "relocate"],
    answer:
      "Priyanshu is based in Tempe, AZ and is expected to graduate with his M.S. in Data Science, Analytics & Engineering from ASU in May 2027. He is open to internships, co-ops, and upcoming full-time Data Science, Analytics, BI, and ML opportunities. Reach him at patrapriyanshu22@gmail.com or +1 4806621078.",
    action: { label: "Contact Info", section: "contact" },
  },

  // EXPERIENCE & EDUCATION
  {
    id: "asu",
    label: "ASU Teaching & Grading",
    group: "experience",
    keywords: ["asu", "arizona", "teaching", "instructional", "assistant", "grader", "cse 205", "cse 511", "students", "100", "205"],
    answer:
      "At Arizona State University (Aug 2026 - Dec 2026), Priyanshu held two teaching roles:\n• Instructional Assistant (CSE 205: OOP & Data Structures): Supported 100 undergraduate students during office hours in Java, OOP, debugging, and Honorlock reviews.\n• Grader (CSE 511: Data Processing at Scale): Graded database & distributed processing submissions for 205 graduate students using automated test suites and reconciled all 205 assessment records.",
    action: { label: "View Experience", section: "experience" },
  },
  {
    id: "internships",
    label: "Internships",
    group: "experience",
    keywords: ["intern", "internship", "internships", "microsoft", "sap", "shell", "ey", "gds", "ibm", "edunet", "aicte", "work", "experience"],
    answer:
      "Priyanshu completed 4 AICTE Virtual Internships via Edunet Foundation:\n• Microsoft & SAP (Feb-Mar 2025): Built a Python/spaCy NLP resume screening pipeline & Flask REST API (~20% faster screening).\n• Shell (Dec 2024-Jan 2025): Built Helpmate, a multi-turn, multilingual NLP wellness chatbot.\n• EY-GDS (Sep-Nov 2024): Built a MERN + Recharts expense tracker with JWT & RBAC on AWS.\n• IBM (Aug-Oct 2023): Built a 2-mode (GUI/headless) Python keylogging security prototype.",
    action: { label: "View Experience", section: "experience" },
  },
  {
    id: "education",
    label: "Education & GPA",
    group: "experience",
    keywords: ["education", "degree", "masters", "bachelors", "gpa", "3.63", "3.58", "8.9", "srm", "coursework", "university"],
    answer:
      "• M.S. in Data Science, Analytics & Engineering (Computing & Decision Analytics), Arizona State University (Aug 2025 - May 2027) | GPA: 3.63/4.0. Coursework includes CSE 511 Data Processing at Scale, CSE 510 DBMS Implementation, CSE 576 NLP, DSE 506 Data-Driven Optimization, CSE 575 Statistical ML, CSE 572 Data Mining, and CSE 578 Data Visualization.\n• B.Tech in CSE, SRM Institute of Science & Technology (2020 - 2024) | GPA: 3.58/4.0 (CGPA: 8.9/10).",
    action: { label: "View Education", section: "education" },
  },
  {
    id: "skills",
    label: "Skills",
    group: "experience",
    keywords: ["skill", "skills", "stack", "tech", "tools", "python", "sql", "power bi", "tableau", "excel", "postgres", "postgresql", "pytorch", "docker", "fastapi", "flask"],
    answer:
      "Priyanshu's toolkit spans 6 areas:\n• Programming & Analysis: Python, SQL, Pandas, NumPy, Data Cleaning, EDA, Validation & Transformation.\n• BI & Viz: Power BI, Tableau, Excel, Power Pivot, DAX, Data Modeling, KPI Reporting, Matplotlib.\n• Stats & Math: Regression, A/B & Hypothesis Testing, Time Series, Linear Algebra, Optimization.\n• ML & AI: Scikit-learn, Random Forest, Gradient Boosting, PyTorch, TensorFlow, NLP, Info Retrieval, LangGraph.\n• Databases & Data Eng: PostgreSQL, MySQL, MongoDB, Neo4j, SQLite, HypoPG, Query Optimization, ETL.\n• Cloud & Tools: AWS, Azure, GCP, Docker, Git/GitHub, FastAPI, Flask, Streamlit.",
    action: { label: "View Skills", section: "skills" },
  },
  {
    id: "certifications",
    label: "Certifications",
    group: "experience",
    keywords: ["cert", "certs", "certificate", "certificates", "certification", "certifications", "salesforce", "crm", "hackerrank", "coursera", "aws"],
    answer:
      "Priyanshu holds 18 verified certifications including Power BI for Data Analysts (Microsoft Press / LinkedIn Learning, Jul 2026), Salesforce Essential Training & CRM Basics (Jul 2026), AWS Educate Intro to Generative AI (Apr 2026), Microsoft AI & ML Engineering (Coursera, Mar 2025), HackerRank SQL (Advanced) & Problem Solving (Intermediate), British Airways Data Science Simulation, and Oracle Database Foundations.",
    action: { label: "View Certificates", section: "education" },
  },

  // PROJECTS
  {
    id: "projects-overview",
    label: "Project overview",
    group: "projects",
    keywords: ["project", "projects", "overview", "portfolio", "built", "build", "work"],
    answer:
      "Priyanshu has 17 projects organized across 5 fields:\n• BI & Dashboards (4): E-Commerce Sales (Power BI), Call Centre KPIs (Excel/DAX), British Airways Reviews (Tableau), Food Insecurity (Excel).\n• Data Science & Databases (4): IndexMaxxer, Arizona Energy Intensity, E-Commerce Intelligence Platform, Wine Quality.\n• Agentic AI, NLP & IR (4): MA-Rank, MM-RQR, AI Data Analyst Agent, Helpmate.\n• Applied ML & Vision (3): Resume Screening, Diet Recommendation, OCR Food Allergen.\n• Full-Stack & Cloud (2): WeatherVibe, Finance Tracker.",
    action: { label: "Browse Projects", section: "projects" },
  },
  {
    id: "ma-rank",
    label: "MA-Rank",
    group: "projects",
    keywords: ["ma rank", "ma-rank", "resume screening", "langgraph", "neo4j", "precision@10", "multi-agent", "multi agent"],
    answer:
      "MA-Rank is a 5-agent LLM resume screening & skill-mining pipeline built with LangGraph, Neo4j knowledge graphs, and Streamlit (500 augmented resumes, 1,534 job postings). It combines parsing, normalization, graph writing, 7-dimension scoring, and consensus uncertainty flagging — achieving Precision@10 of 0.80 vs. 0.50 for BM25 (nDCG@10: 0.9743).",
    action: { label: "Live Streamlit App", href: "https://ma-rank.streamlit.app/" },
  },
  {
    id: "indexmaxxer",
    label: "IndexMaxxer",
    group: "projects",
    keywords: ["indexmaxxer", "index", "indexes", "postgresql", "postgres", "hypopg", "benchmark", "latency", "query"],
    answer:
      "IndexMaxxer is a PostgreSQL workload analyzer and experimental index advisor built with FastAPI, React, PostgreSQL 17, and HypoPG. Priyanshu contributed benchmark experiments, performance comparisons, graphs, and dashboard work — where the leading composite index orders(customer_id, order_date) reduced estimated cost by 63.7% and measured read time by 29.2% on the tested workload.",
    action: { label: "View IndexMaxxer Repo", href: "https://github.com/01Priyanshu/indexmaxxer" },
  },
  {
    id: "mm-rqr",
    label: "MM-RQR",
    group: "projects",
    keywords: ["mmr", "mm-rqr", "multimodal", "retrieval", "cse 576", "cse576", "guardrail", "mrmr", "ndcg", "rewriter"],
    answer:
      "MM-RQR (CSE 576 team research at ASU) explores multimodal vision-language query rewriting with a fixed retriever evaluated on MRMR using nDCG@10. Priyanshu implemented and evaluated an evidence-anchor guardrail for 3B and 7B rewriters with automated tests and comparison scripts across 88 MRMR Design and 80 Traffic queries to investigate lost names, rare terms, and numeric details.",
    action: { label: "View Research Repo", href: "https://github.com/HectorHernandez1/CSE576-project" },
  },
  {
    id: "analyst-agent",
    label: "AI Data Analyst",
    group: "projects",
    keywords: ["analyst", "data analyst agent", "gemini", "sqlite", "csv", "matplotlib", "cloud run"],
    answer:
      "AI Data Analyst Agent is a Flask web app deployed on Google Cloud Run that lets users upload any CSV, automatically profiles missing values and descriptive stats with Pandas, converts natural-language questions into SQL via Google Gemini, executes them on SQLite, and generates dark-themed Matplotlib charts alongside the exact SQL query.",
    action: { label: "Try Live App", href: "https://ai-data-analyst-agent-378676488889.us-east1.run.app/" },
  },
  {
    id: "bi-dashboards",
    label: "BI Dashboards",
    group: "projects",
    keywords: ["dashboard", "dashboards", "power bi", "tableau", "excel", "dax", "power pivot", "british airways", "call centre", "food insecurity", "ecommerce", "e-commerce"],
    answer:
      "Priyanshu built 4 dedicated BI & analytics dashboards:\n• E-Commerce Sales Dashboard (Power BI, DAX): 500 orders & 1,500 transactions modeled one-to-many.\n• Call Centre Performance (Excel, Power Pivot, DAX): 4-sheet model tracking volume, handle time, CSAT, and rep rankings.\n• British Airways Reviews (Tableau): 1,324 reviews analyzed across aircraft types, countries, and monthly trends.\n• Food Insecurity Dashboard (Excel, PivotTables): DC-MD-VA food bank coverage gap analysis.",
    action: { label: "View Dashboards", section: "projects" },
  },
  {
    id: "arizona-energy",
    label: "Arizona Energy",
    group: "projects",
    keywords: ["energy", "arizona", "urban", "rural", "nrel", "usda", "geopandas", "ols", "fips", "choropleth"],
    answer:
      "Urban vs. Rural Energy Intensity Analysis merges NREL and USDA datasets via county FIPS codes across all 15 Arizona counties, classifies regions using Rural-Urban Continuum Codes, applies two-sample t-tests and OLS regression, and builds GeoPandas choropleth maps showing transportation fuel as the dominant energy intensity driver.",
    action: { label: "Open Colab Notebook", href: "https://colab.research.google.com/drive/1TmBxNbwtYn8BBB0CGc_fwYx-E64ULyeK?usp=sharing" },
  },
]

const EXTRA_RULES: Array<{ keywords: string[]; answer: string; action?: BotActionLink }> = [
  {
    keywords: ["hello", "hi", "hey", "greetings"],
    answer:
      "Hey there! I'm Priyanshu Bot. Ask me about Priyanshu's ASU experience (100 CSE 205 students & 205 CSE 511 students), his internships, skills, 3.63 GPA, or projects like MA-Rank, IndexMaxxer, MM-RQR, and Power BI dashboards!",
  },
  {
    keywords: ["contact", "email", "phone", "number", "reach", "linkedin", "github"],
    answer:
      "You can reach Priyanshu at patrapriyanshu22@gmail.com or +1 4806621078 (Tempe, AZ). His profiles: linkedin.com/in/priyanshu-patra-01gg and github.com/01Priyanshu.",
    action: { label: "Go to Contact", section: "contact" },
  },
  {
    keywords: ["resume", "cv", "download", "pdf"],
    answer:
      "You can view or download Priyanshu's latest résumé PDF directly — it includes his ASU M.S. (3.63/4.0 GPA), ASU IA/Grader roles, internships, and core projects.",
    action: { label: "Open Résumé PDF", href: "/Priyanshu_Patra_Resume.pdf" },
  },
  {
    keywords: ["weathervibe", "weather", "finance tracker", "mern", "diet", "ocr", "allergen", "wine"],
    answer:
      "Beyond his flagship AI & BI work, Priyanshu has built WeatherVibe (glassmorphism live weather app on Cloud Run), Finance Tracker (MERN + Recharts + JWT on Vercel), Diet Recommendation System (FastAPI + Streamlit over 500K+ recipes), OCR Food Allergen Detection, and Wine Quality Analysis.",
    action: { label: "Browse All Projects", section: "projects" },
  },
]

function findBestAnswer(query: string): { text: string; action?: BotActionLink } {
  const q = query.toLowerCase().trim()
  if (!q) {
    return {
      text: "Try typing a question about Priyanshu's experience, GPA, skills, or projects — or tap any topic button!",
    }
  }

  let bestScore = 0
  let bestMatch: { text: string; action?: BotActionLink } | null = null

  const scoreItem = (keywords: string[], label = "") => {
    let score = 0
    if (label && q.includes(label.toLowerCase())) score += 5
    for (const kw of keywords) {
      if (q.includes(kw)) {
        score += kw.includes(" ") ? 3 : 2
      }
    }
    return score
  }

  for (const item of KNOWLEDGE_BASE) {
    const s = scoreItem(item.keywords, item.label)
    if (s > bestScore) {
      bestScore = s
      bestMatch = { text: item.answer, action: item.action }
    }
  }

  for (const extra of EXTRA_RULES) {
    const s = scoreItem(extra.keywords)
    if (s > bestScore) {
      bestScore = s
      bestMatch = { text: extra.answer, action: extra.action }
    }
  }

  if (bestMatch && bestScore >= 2) {
    return bestMatch
  }

  return {
    text: "I can answer questions from Priyanshu's résumé, ASU teaching/grading roles, internships (Microsoft & SAP, Shell, EY-GDS, IBM), 3.63 GPA, skills, certifications, and projects (MA-Rank, IndexMaxxer, MM-RQR, AI Data Analyst, BI Dashboards). Try tapping one of the topic pills or ask something specific like 'Tell me about IndexMaxxer' or 'What SQL/BI tools does he know?'",
  }
}

function RobotAvatar({ size = 36 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full bg-[#13212c] border border-cyan-400/40 flex items-center justify-center shrink-0 shadow-inner"
    >
      <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="20" y1="4" x2="20" y2="8" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="3.5" r="2" fill="#38bdf8" />
        <rect x="9" y="8" width="22" height="16" rx="5" fill="#e2e8f0" />
        <rect x="12" y="11.5" width="16" height="9" rx="3" fill="#0f172a" />
        <circle cx="16.5" cy="16" r="2" fill="#22d3ee" />
        <circle cx="23.5" cy="16" r="2" fill="#22d3ee" />
        <path d="M12 26 C12 24.5 13.2 24 20 24 C26.8 24 28 24.5 28 26 L29 33 C29 34.5 27.5 35 20 35 C12.5 35 11 34.5 11 33 Z" fill="#cbd5e1" />
        <text x="20" y="31.5" textAnchor="middle" fill="#0f172a" fontSize="6.5" fontWeight="bold" fontFamily="monospace">
          &lt;/&gt;
        </text>
      </svg>
    </div>
  )
}

export default function PriyanshuBot({ onNavigateSection }: PriyanshuBotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [showTopics, setShowTopics] = useState(true)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hi! I can answer questions about Priyanshu's experience, projects, skills, education, and journey. Pick a question or type your own.",
    },
  ])
  const scrollEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, isOpen])

  const handleSelectTopic = (entry: KnowledgeEntry) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: entry.label },
      { id: `b-${Date.now() + 1}`, role: "bot", text: entry.answer, action: entry.action },
    ])
    setShowTopics(false)
  }

  const handleSend = () => {
    const trimmed = input.trim()
    if (!trimmed) return
    const reply = findBestAnswer(trimmed)
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: trimmed },
      { id: `b-${Date.now() + 1}`, role: "bot", text: reply.text, action: reply.action },
    ])
    setInput("")
    setShowTopics(false)
  }

  const handleReset = () => {
    setMessages([
      {
        id: "welcome",
        role: "bot",
        text: "Hi! I can answer questions about Priyanshu's experience, projects, skills, education, and journey. Pick a question or type your own.",
      },
    ])
    setShowTopics(true)
    setInput("")
  }

  const overviewItems = KNOWLEDGE_BASE.filter((k) => k.group === "overview")
  const experienceItems = KNOWLEDGE_BASE.filter((k) => k.group === "experience")
  const projectItems = KNOWLEDGE_BASE.filter((k) => k.group === "projects")

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <motion.button
          type="button"
          onClick={() => setIsOpen(true)}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Open Priyanshu Bot"
          className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex items-center gap-2.5 rounded-full bg-[#0d141c]/95 hover:bg-[#13202d] text-white border border-cyan-400/40 px-3.5 py-2.5 shadow-xl shadow-black/40 backdrop-blur-md transition-colors cursor-hover"
        >
          <RobotAvatar size={30} />
          <div className="hidden sm:flex flex-col items-start leading-tight pr-1">
            <span className="text-xs font-semibold text-white flex items-center gap-1">
              Priyanshu Bot <Sparkles className="h-3 w-3 text-cyan-400" />
            </span>
            <span className="text-[10px] text-white/65">Ask about my journey</span>
          </div>
          <span className="sm:hidden text-xs font-semibold pr-1">Ask Bot</span>
        </motion.button>
      )}

      {/* Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[82vh] flex flex-col rounded-2xl bg-[#0c0f14]/95 border border-white/15 shadow-2xl shadow-black/70 backdrop-blur-xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#10161f]">
              <div className="flex items-center gap-3 min-w-0">
                <RobotAvatar size={38} />
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-[#f3e8d2] truncate">Priyanshu Bot</h4>
                  <p className="text-[11px] text-white/60 truncate">Answers from his résumé, projects &amp; story</p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset chat"
                  aria-label="Reset chat"
                  className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close"
                  aria-label="Close Priyanshu Bot"
                  className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-4 custom-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-teal-700/80 text-white rounded-br-sm"
                        : "bg-[#151b24] text-white/90 border border-white/10 rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                    {msg.action && (
                      <div className="mt-2 pt-2 border-t border-white/10">
                        {msg.action.section && onNavigateSection ? (
                          <button
                            type="button"
                            onClick={() => {
                              onNavigateSection(msg.action!.section!)
                              if (window.innerWidth < 768) setIsOpen(false)
                            }}
                            className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                          >
                            {msg.action.label} <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        ) : msg.action.href ? (
                          <a
                            href={msg.action.href.startsWith("/") ? getImagePath(msg.action.href) : msg.action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                          >
                            {msg.action.label} <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Quick Topic Pills */}
              {showTopics && (
                <div className="space-y-4 pt-1">
                  <div>
                    <p className="text-[10px] font-semibold tracking-widest uppercase text-white/50 mb-2">
                      Quick Overview
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {overviewItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectTopic(item)}
                          className="px-3 py-1.5 rounded-full text-xs text-white/90 bg-[#171d26] hover:bg-[#212b38] border border-white/15 hover:border-cyan-400/50 transition-all text-left"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold tracking-widest uppercase text-white/50 mb-2">
                      Experience &amp; Background
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {experienceItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectTopic(item)}
                          className="px-3 py-1.5 rounded-full text-xs text-white/90 bg-[#171d26] hover:bg-[#212b38] border border-white/15 hover:border-cyan-400/50 transition-all text-left"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold tracking-widest uppercase text-white/50 mb-2">
                      Projects
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {projectItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectTopic(item)}
                          className="px-3 py-1.5 rounded-full text-xs text-white/90 bg-[#171d26] hover:bg-[#212b38] border border-white/15 hover:border-cyan-400/50 transition-all text-left"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Toggle Topics Bar when collapsed */}
            {!showTopics && (
              <div className="px-4 py-1.5 border-t border-white/10 bg-[#0e131a] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setShowTopics(true)}
                  className="text-[11px] font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  + Show quick topic questions
                </button>
                <span className="text-[10px] text-white/40">Tap any topic or type below</span>
              </div>
            )}

            {/* Input Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="p-3 border-t border-white/10 bg-[#0d1218] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a project, role, skill..."
                className="flex-1 min-w-0 rounded-lg bg-[#141b24] border border-cyan-500/40 focus:border-cyan-400 focus:outline-none px-3 py-2 text-xs sm:text-sm text-white placeholder:text-white/45"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="px-3.5 py-2 rounded-lg bg-teal-700 hover:bg-teal-600 text-white text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 shrink-0"
              >
                <Send className="h-3.5 w-3.5 sm:hidden" />
                <span>Send</span>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
