"use client"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCcw, Send, X, Sparkles, ArrowUpRight, Bot, ChevronDown, MessageSquare } from "lucide-react"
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
      "Priyanshu Patra is pursuing an M.S. in Data Science, Analytics and Engineering (Computing and Decision Analytics concentration, 3.63/4.0 GPA, expected May 2027) at Arizona State University. His work focuses on data analytics, business intelligence, database optimization, statistical modeling, and practical AI systems.",
    action: { label: "Go to About", section: "about" },
  },
  {
    id: "journey",
    label: "Summarize his journey",
    group: "overview",
    keywords: ["journey", "story", "summary", "summarize", "timeline", "career", "path"],
    answer:
      "Priyanshu completed his B.Tech in Computer Science and Engineering at SRM Institute of Science and Technology (3.58/4.0 GPA) in May 2024, completed project-based internships administered by Edunet Foundation (Microsoft & SAP TechSaksham, Shell, EY GDS & AICTE, IBM), and is now pursuing his M.S. at ASU (3.63/4.0 GPA). At ASU he served as Instructional Assistant for CSE 205 and Grader for CSE 511 while shipping projects across PostgreSQL optimization, Arizona energy intensity analysis, AI Data Analyst Agent, and multimodal retrieval.",
    action: { label: "View Education", section: "education" },
  },
  {
    id: "roles",
    label: "Roles he fits",
    group: "overview",
    keywords: ["role", "roles", "fit", "job", "position", "looking", "target", "data analyst", "data scientist", "ml engineer", "bi"],
    answer:
      "Priyanshu is seeking full-time entry-level roles across the United States starting after his May 2027 graduation in Data Analytics, Business Intelligence, Data Science, Data Engineering, and AI / Machine Learning.",
    action: { label: "Explore Skills", section: "skills" },
  },
  {
    id: "hire",
    label: "Why hire him?",
    group: "overview",
    keywords: ["why", "hire", "strength", "stand out", "unique", "impact", "value"],
    answer:
      "1) Problem-to-outcome focus: delivers practical analytics across Power BI, Tableau, Excel, Python, SQL, and PostgreSQL.\n2) Verifiable benchmarks: IndexMaxxer experiments (-63.7% est. query cost, -29.2% composite read time), Arizona county energy intensity analysis (+96% observed rural intensity), and MMR retrieval guardrail across 168 evaluation queries.\n3) Reliable execution: validated 205 CSE 511 submissions 5 days ahead of deadline and supported a 100-student CSE 205 cohort at ASU.",
    action: { label: "Contact Priyanshu", section: "contact" },
  },
  {
    id: "availability",
    label: "Graduation & availability",
    group: "overview",
    keywords: ["start", "when", "available", "availability", "graduate", "graduation", "may 2027", "location", "tempe", "us", "united states"],
    answer:
      "Priyanshu is based in Tempe, AZ and is graduating in May 2027 with his M.S. in Data Science, Analytics and Engineering from ASU. He is actively seeking full-time entry-level opportunities across the United States. Reach him at patrapriyanshu22@gmail.com or +1(480)-662-1078.",
    action: { label: "Contact Info", section: "contact" },
  },

  // EXPERIENCE & EDUCATION
  {
    id: "asu",
    label: "ASU Teaching & Grading",
    group: "experience",
    keywords: ["asu", "arizona", "teaching", "instructional", "assistant", "grader", "cse 205", "cse 511", "students", "100", "205", "discrepancies"],
    answer:
      "At Arizona State University (Aug 2026 - Dec 2026), Priyanshu held two roles:\n- Instructional Assistant (CSE 205: OOP & Data Structures): Resolved programming bottlenecks for ~10 students weekly in a 100-student course and provided 10 hours/week of debugging support.\n- Grader (CSE 511: Data Processing at Scale): Validated 205 submissions across 10 assignments using automated test suites within 2 days vs. a 7-day deadline, identifying ~15 assessment discrepancies.",
    action: { label: "View Experience", section: "experience" },
  },
  {
    id: "internships",
    label: "Internships",
    group: "experience",
    keywords: ["intern", "internship", "internships", "microsoft", "sap", "techsaksham", "shell", "ey", "gds", "aicte", "ibm", "edunet", "work", "experience"],
    answer:
      "Priyanshu completed project-based internships administered by Edunet Foundation:\n- Microsoft & SAP TechSaksham Initiative (Feb 2025 - Mar 2025): AI Development Intern streamlining 3 manual screening stages via Python NLP and delivering 2 structured outputs (scores & rankings) through a Flask REST API.\n- EY GDS & AICTE Initiative (Sep 2024 - Nov 2024): Full Stack Development Intern consolidating 4 financial workflows into 1 MERN + Recharts app with JWT & RBAC security controls.\n- Additional Edunet project tracks with Shell (Dec 2024 - Jan 2025) and IBM (Aug 2023 - Oct 2023).",
    action: { label: "View Experience", section: "experience" },
  },
  {
    id: "education",
    label: "Education & GPA",
    group: "experience",
    keywords: ["education", "degree", "masters", "bachelors", "gpa", "3.63", "3.58", "srm", "coursework", "university"],
    answer:
      "- M.S. in Data Science, Analytics and Engineering (Computing and Decision Analytics), Arizona State University (Aug 2025 - May 2027, currently pursuing) | GPA: 3.63/4.0. Coursework: Data Processing at Scale, Database Implementation, Statistical Machine Learning, Data Mining, Data Visualization, Applied Statistics, NLP and Information Retrieval.\n- B.Tech in Computer Science and Engineering, SRM Institute of Science and Technology (Sep 2020 - May 2024) | GPA: 3.58/4.0.",
    action: { label: "View Education", section: "education" },
  },
  {
    id: "skills",
    label: "Skills",
    group: "experience",
    keywords: ["skill", "skills", "stack", "tech", "tools", "python", "sql", "power bi", "tableau", "excel", "postgresql", "snowflake", "dbt", "pytorch", "docker", "databricks"],
    answer:
      "Priyanshu's technical toolkit covers 6 areas:\n- Programming & Data Analysis: Python, SQL, Java, Julia, Pandas, NumPy, EDA, Data Cleaning, Transformation, Validation, Profiling, Root Cause Analysis.\n- BI & Visualization: Power BI, Tableau, Excel, Power Query, Power Pivot, Pivot Tables, DAX, Data Modeling, KPI Reporting, Matplotlib, Looker.\n- Statistics & ML: Regression Analysis, Hypothesis Testing, A/B Testing, Time Series Analysis, Scikit-learn, Statsmodels, Random Forest, Gradient Boosting, Neural Networks, TensorFlow, PyTorch.\n- AI & NLP: Generative AI, LLMs, NLP, LangGraph, Information Retrieval, Recommendation Systems, Model Evaluation.\n- Databases & Data Engineering: PostgreSQL, MySQL, MongoDB, SQLite, Neo4j, Snowflake, dbt, Stored Procedures, Query Optimization, ETL/ELT, Data Warehousing, Pipeline Monitoring.\n- Cloud & Tools: AWS, Azure, GCP, Databricks, Git, Docker, Flask, FastAPI, Streamlit, Automated Testing.",
    action: { label: "View Skills", section: "skills" },
  },
  {
    id: "certifications",
    label: "Certifications",
    group: "experience",
    keywords: ["cert", "certs", "certificate", "certificates", "certification", "certifications", "databricks", "power bi", "coursera", "hackerrank", "aws", "salesforce"],
    answer:
      "Featured resume credentials:\n- Databricks Fundamentals Accreditation (Databricks Academy, Dec 2026)\n- Power BI for Data Analysts (Microsoft Press, Jul 2026)\n- Microsoft AI & ML Engineering (Coursera, Mar 2025)\nAdditional verified credentials include Salesforce Essential Training, CRM Basics, AWS Educate Intro to Generative AI, HackerRank SQL (Advanced), and Oracle Database Foundations.",
    action: { label: "View Certificates", section: "education" },
  },

  // PROJECTS
  {
    id: "projects-overview",
    label: "Project overview",
    group: "projects",
    keywords: ["project", "projects", "overview", "portfolio", "built", "build", "work"],
    answer:
      "Featured projects highlight measurable results across analytics, databases, BI, and applied AI:\n- Data Science & Databases: IndexMaxxer, Urban vs. Rural Energy Intensity Analysis, E-Commerce Intelligence Platform, Wine Quality Analysis.\n- Agentic AI & IR: AI Data Analyst Agent (Google & Kaggle Capstone), MMR (Multimodal Retrieval), MA-Rank, Annie AI, Helpmate.\n- BI & Dashboards: E-Commerce Sales (Power BI), British Airways Reviews (Tableau), Call Centre Performance (Excel), Food Insecurity.\n- Applied ML & Cloud: AI Resume Screening, Diet Recommendation, OCR Food Allergen, WeatherVibe, Finance Tracker.",
    action: { label: "Browse Projects", section: "projects" },
  },
  {
    id: "ma-rank",
    label: "MA-Rank",
    group: "projects",
    keywords: ["ma rank", "ma-rank", "resume screening", "langgraph", "neo4j", "precision@10", "multi-agent", "multi agent"],
    answer:
      "MA-Rank (Feb 2026 - May 2026) is a multi-agent resume screening system using Python, LangGraph, Neo4j, NLP, and Streamlit over 1,534 job descriptions and 500 augmented resumes. On the evaluated ranking task, the team achieved 0.80 Precision@10 vs. 0.50 for BM25 (60% relative gain) and 0.70 for keyword matching.",
    action: { label: "Live Streamlit App", href: "https://ma-rank.streamlit.app/" },
  },
  {
    id: "indexmaxxer",
    label: "IndexMaxxer",
    group: "projects",
    keywords: ["indexmaxxer", "index", "indexes", "postgresql", "postgres", "hypopg", "benchmark", "latency", "query"],
    answer:
      "IndexMaxxer (Aug 2026 - Dec 2026) is a PostgreSQL workload analyzer and index advisor using Python, SQL, PostgreSQL, and HypoPG. In experimental team-level benchmarks across up to 1M orders and 541,909 retail transactions, composite index evaluation reduced estimated query cost by 63.7%, composite read time by 29.2%, and retail benchmark read time by 25.5%.",
    action: { label: "View IndexMaxxer Repo", href: "https://github.com/01Priyanshu/indexmaxxer" },
  },
  {
    id: "mm-rqr",
    label: "MMR Retrieval",
    group: "projects",
    keywords: ["mmr", "mm-rqr", "multimodal", "retrieval", "cse 576", "cse576", "guardrail", "mrmr", "ndcg", "rewriter"],
    answer:
      "Multimodal Reasoning-Intensive Retrieval (Aug 2026 - Dec 2026) evaluates query rewriting over a 42,000+ document corpus, where team 7B rewriting improved BM25 knowledge-retrieval nDCG@10 by 73.4% (35.4 to 61.4). Priyanshu implemented evidence-anchor validation and automated fallback logic across 168 design and traffic queries to preserve original retrieval quality when rewrites dropped evidence.",
    action: { label: "View Research Repo", href: "https://github.com/HectorHernandez1/CSE576-project" },
  },
  {
    id: "analyst-agent",
    label: "AI Data Analyst Agent",
    group: "projects",
    keywords: ["analyst", "data analyst agent", "gemini", "sqlite", "csv", "matplotlib", "cloud run"],
    answer:
      "AI Data Analyst Agent - Google & Kaggle Capstone (Jun 2026 - Jul 2026) automates 5 data profiling operations (missing values, duplicates, types, unique values, descriptive stats), translates natural-language questions into executable SQL via Gemini and SQLite across 4 visualization types, and runs on GCP Cloud Run.",
    action: { label: "Try Live App", href: "https://ai-data-analyst-agent-378676488889.us-east1.run.app/" },
  },
  {
    id: "bi-dashboards",
    label: "BI Dashboards",
    group: "projects",
    keywords: ["dashboard", "dashboards", "power bi", "tableau", "excel", "dax", "power pivot", "british airways", "call centre", "food insecurity", "ecommerce", "e-commerce"],
    answer:
      "Priyanshu built 4 BI & analytics dashboards:\n- E-Commerce Sales Dashboard (Power BI, DAX, Jun - Jul 2026): 500 orders and 1,500 transaction line items across 12 months of revenue, profit, and geographic trends.\n- British Airways Reviews Analysis (Tableau): 1,324 reviews across 7 service quality metrics showing 752 non-recommended reviews (~56.8%).\n- Call Centre Performance (Excel, Power Pivot, DAX) and Food Insecurity Dashboard (Excel).",
    action: { label: "View Dashboards", section: "projects" },
  },
  {
    id: "arizona-energy",
    label: "Arizona Energy Analysis",
    group: "projects",
    keywords: ["energy", "arizona", "urban", "rural", "nrel", "usda", "geopandas", "ols", "fips", "choropleth"],
    answer:
      "Urban vs. Rural Energy Intensity Analysis (Aug 2025 - Dec 2025) integrates NREL and USDA data across 15 Arizona counties (12 rural, 3 urban), observing 96% higher rural per-capita energy intensity (index 1,026 vs 524) and ~101% higher rural transportation fuel consumption as analytical findings supporting targeted efficiency planning.",
    action: { label: "Open Colab Notebook", href: "https://colab.research.google.com/drive/1TmBxNbwtYn8BBB0CGc_fwYx-E64ULyeK?usp=sharing" },
  },
  {
    id: "annie-ai",
    label: "Annie AI",
    group: "projects",
    keywords: ["annie", "voice", "assistant", "ollama", "whisper", "avatar", "actions"],
    answer:
      "Annie AI is a local desktop voice companion built upon the original open-source engine authored by Manas Khare (attribution preserved in CREDITS.md and LICENSE). Priyanshu maintains personal packaging (annie_core), avatar visibility/taskbar state refactors, wake-word defaults, Whisper voice-owner checks, and automated GitHub Actions workflows.",
    action: { label: "View Annie AI Repo", href: "https://github.com/01Priyanshu/annie-ai" },
  },
]

const EXTRA_RULES: Array<{ keywords: string[]; answer: string; action?: BotActionLink }> = [
  {
    keywords: ["hello", "hi", "hey", "greetings"],
    answer:
      "Hey there! I'm Priyanshu AI. Ask me about Priyanshu's M.S. at ASU (3.63/4.0 GPA, May 2027), his IA/Grader roles, internships, Databricks/Power BI/Microsoft credentials, or projects like IndexMaxxer, Energy Analysis, AI Data Analyst Agent, and MMR.",
  },
  {
    keywords: ["contact", "email", "phone", "number", "reach", "linkedin", "github"],
    answer:
      "You can reach Priyanshu at patrapriyanshu22@gmail.com or +1(480)-662-1078 (Tempe, AZ). His profiles: linkedin.com/in/priyanshu-patra-01gg and github.com/01Priyanshu.",
    action: { label: "Go to Contact", section: "contact" },
  },
  {
    keywords: ["resume", "cv", "download", "pdf"],
    answer:
      "You can view or download Priyanshu's latest résumé PDF directly - covering his ASU M.S. (3.63/4.0 GPA, May 2027), ASU IA & Grader roles, Edunet internships, technical skills, and Databricks/Microsoft credentials.",
    action: { label: "Open Resume PDF", href: "/Priyanshu_Patra_Resume.pdf" },
  },
  {
    keywords: ["weathervibe", "weather", "finance tracker", "mern", "diet", "ocr", "allergen", "wine"],
    answer:
      "Other portfolio projects include WeatherVibe (glassmorphism weather dashboard on Cloud Run), Finance Tracker (MERN + Recharts + JWT/RBAC), Diet Recommendation System (FastAPI + Streamlit over 500K+ recipes), OCR Food Allergen Detection, and Wine Quality Analysis.",
    action: { label: "Browse All Projects", section: "projects" },
  },
]

function findBestAnswer(query: string): { text: string; action?: BotActionLink } {
  const q = query.toLowerCase().trim()
  if (!q) {
    return {
      text: "Try typing a question about Priyanshu's experience, GPA, skills, or projects - or tap any topic button!",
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

function BotEmblem({ size = 36 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="relative rounded-xl bg-gradient-to-br from-primary/25 via-background to-accent/25 border border-primary/40 flex items-center justify-center shrink-0 shadow-md shadow-primary/20"
    >
      <svg viewBox="0 0 36 36" className="w-5 h-5" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="ppBotGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF3B30" />
            <stop offset="100%" stopColor="#FF9500" />
          </linearGradient>
        </defs>
        <path
          d="M18 3L30 10V26L18 33L6 26V10L18 3Z"
          stroke="url(#ppBotGrad)"
          strokeWidth="2.2"
          fill="rgba(255,59,48,0.08)"
        />
        <circle cx="18" cy="18" r="4" fill="url(#ppBotGrad)" />
        <path d="M18 7V12M18 24V29M9 13L13.5 15.5M22.5 20.5L27 23M27 13L22.5 15.5M13.5 20.5L9 23" stroke="url(#ppBotGrad)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-background" />
    </div>
  )
}

export default function PriyanshuBot({ onNavigateSection }: PriyanshuBotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [showTopics, setShowTopics] = useState(true)
  const [activeTab, setActiveTab] = useState<"overview" | "experience" | "projects">("overview")
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hey! I'm Priyanshu's portfolio assistant. Explore quick prompts by category below or ask anything about his M.S. at ASU, roles, tech stack, or projects.",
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
        text: "Hey! I'm Priyanshu's portfolio assistant. Explore quick prompts by category below or ask anything about his M.S. at ASU, roles, tech stack, or projects.",
      },
    ])
    setActiveTab("overview")
    setShowTopics(true)
    setInput("")
  }

  const tabItems = KNOWLEDGE_BASE.filter((k) => k.group === activeTab)

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <motion.button
          type="button"
          onClick={() => setIsOpen(true)}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Open Priyanshu AI Assistant"
          className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 group flex items-center gap-3 rounded-2xl bg-background/95 hover:bg-background border border-primary/40 hover:border-primary px-3.5 py-2.5 shadow-xl shadow-primary/20 backdrop-blur-xl transition-all cursor-hover"
        >
          <BotEmblem size={34} />
          <div className="hidden sm:flex flex-col items-start leading-tight pr-1">
            <span className="text-xs font-bold tracking-tight text-gradient flex items-center gap-1.5">
              Priyanshu AI <Sparkles className="h-3 w-3 text-accent" />
            </span>
            <span className="text-[10px] text-muted-foreground code-font">Ask about journey &amp; work</span>
          </div>
          <span className="sm:hidden text-xs font-semibold text-foreground pr-0.5 flex items-center gap-1">
            <MessageSquare className="h-3.5 w-3.5 text-primary" />
            AI
          </span>
        </motion.button>
      )}

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[82vh] flex flex-col rounded-2xl bg-background/95 border border-primary/30 shadow-2xl shadow-primary/20 backdrop-blur-2xl overflow-hidden"
          >
            {/* Top Accent Gradient Bar */}
            <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-primary shrink-0" />

            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-primary/15 bg-gradient-to-r from-primary/10 via-background to-accent/10">
              <div className="flex items-center gap-3 min-w-0">
                <BotEmblem size={38} />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-gradient truncate">Priyanshu AI</h4>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/15 border border-primary/30 text-primary code-font">
                      Guide
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground truncate">
                    Résumé, ASU journey &amp; live project explorer
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Minimize"
                  aria-label="Minimize Priyanshu AI"
                  className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Stream */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 custom-scrollbar bg-grid">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                >
                  {msg.role === "bot" && (
                    <span className="text-[10px] text-primary/80 code-font mb-1 ml-1 flex items-center gap-1">
                      <Bot className="h-3 w-3" /> pp.assistant
                    </span>
                  )}
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-primary to-accent text-white font-medium rounded-br-sm shadow-md shadow-primary/20"
                        : "bg-card/90 text-foreground/95 border border-primary/20 rounded-tl-sm shadow-sm"
                    }`}
                  >
                    {msg.text}
                    {msg.action && (
                      <div className="mt-2.5 pt-2 border-t border-primary/15">
                        {msg.action.section && onNavigateSection ? (
                          <button
                            type="button"
                            onClick={() => {
                              onNavigateSection(msg.action!.section!)
                              if (window.innerWidth < 768) setIsOpen(false)
                            }}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/10 hover:bg-primary/20 border border-primary/30 text-xs font-medium text-primary transition-colors"
                          >
                            {msg.action.label} <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        ) : msg.action.href ? (
                          <a
                            href={msg.action.href.startsWith("/") ? getImagePath(msg.action.href) : msg.action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/10 hover:bg-primary/20 border border-primary/30 text-xs font-medium text-primary transition-colors"
                          >
                            {msg.action.label} <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Tabbed Quick Prompts Card */}
              {showTopics && (
                <div className="rounded-xl border border-primary/20 bg-card/80 backdrop-blur-md p-3 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="grid grid-cols-3 gap-1 flex-1 p-1 rounded-lg bg-background/80 border border-primary/15">
                      {(
                        [
                          { id: "overview", label: "Overview" },
                          { id: "experience", label: "Experience" },
                          { id: "projects", label: "Projects" },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={`py-1.5 px-2 rounded-md text-[11px] font-semibold transition-all ${
                            activeTab === tab.id
                              ? "bg-gradient-to-r from-primary to-accent text-white shadow-sm"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-1.5">
                    {tabItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectTopic(item)}
                        className="group flex items-center justify-between w-full px-3 py-2 rounded-lg text-xs text-foreground/90 bg-background/70 hover:bg-primary/10 border border-primary/15 hover:border-primary/45 transition-all text-left"
                      >
                        <span className="font-medium">{item.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Quick Topics Toggle Strip */}
            <div className="px-4 py-1.5 border-t border-primary/15 bg-card/60 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setShowTopics((prev) => !prev)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:text-accent transition-colors"
              >
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showTopics ? "rotate-180" : ""}`} />
                {showTopics ? "Hide quick topics" : "Browse quick topics"}
              </button>
              <span className="text-[10px] text-muted-foreground code-font">100% client-side</span>
            </div>

            {/* Input Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="p-3 border-t border-primary/20 bg-background/95 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about ASU, SQL, MA-Rank, skills..."
                className="flex-1 min-w-0 rounded-xl bg-card/90 border border-primary/25 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/40 px-3.5 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white shadow-md shadow-primary/25 transition-all shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
