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
      "Priyanshu Patra is a Data Science & Analytics graduate student at Arizona State University (M.S. in DSAE, Computing & Decision Analytics concentration, 3.63/4.0 GPA, expected May 2027). He bridges BI analytics (Power BI, Tableau, SQL, Excel), applied machine learning, database benchmarking, and multi-agent / multimodal AI systems.",
    action: { label: "Go to About", section: "about" },
  },
  {
    id: "journey",
    label: "Summarize his journey",
    group: "overview",
    keywords: ["journey", "story", "summary", "summarize", "timeline", "career", "path"],
    answer:
      "Priyanshu earned his B.Tech in Computer Science & Engineering from SRM (3.58/4.0 GPA) in May 2024, completed four Edunet Foundation & AICTE virtual internships (Microsoft & SAP TechSaksham, Shell, EY GDS, IBM SkillsBuild), and is pursuing his M.S. in Data Science, Analytics & Engineering at ASU (3.63/4.0 GPA, expected May 2027). At ASU he supported 100 CSE 205 students as Instructional Assistant and graded ~205 CSE 511 submissions as Grader while building IndexMaxxer, Retail360, RetailIntel, AI Data Analyst Agent V2, MA-Rank, MM-RQR, TalentLens V2, and LedgerLens V2.",
    action: { label: "View Education", section: "education" },
  },
  {
    id: "roles",
    label: "Roles he fits",
    group: "overview",
    keywords: ["role", "roles", "fit", "job", "position", "looking", "target", "data analyst", "data scientist", "data engineer", "ml engineer", "bi"],
    answer:
      "Priyanshu is targeting full-time entry-level roles across the United States in Data Analytics, Business Intelligence, Data Science, Data Engineering, and Applied AI / ML. He works comfortably across Power BI, Tableau, Excel, SQL, DuckDB, PostgreSQL, Python, FastAPI, LangGraph, and PyTorch.",
    action: { label: "Explore Skills", section: "skills" },
  },
  {
    id: "hire",
    label: "Why hire him?",
    group: "overview",
    keywords: ["why", "hire", "strength", "stand out", "unique", "impact", "value"],
    answer:
      "1) End-to-end execution across BI & Data Engineering: built the 1M-row Retail360 Power BI star schema (77% storage reduction, 9.6-34.83x DuckDB speedup) and RetailIntel over 1.07M real transactions (94.2-97.5% latency cut).\n2) Benchmarked systems & AI rigor: IndexMaxxer (-31.6% weighted query latency, -60.2% storage), AI Data Analyst V2 (100% SQL accuracy, 485K rows/sec), MA-Rank (0.80 Precision@10 vs 0.50 BM25), and TalentLens/LedgerLens V2.\n3) Dependable communication: mentored ~10 students weekly in a 100-student CSE 205 cohort and delivered ~205 CSE 511 evaluations in 2 days vs a 7-day deadline.",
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
      "At Arizona State University (Aug 2026 - Dec 2026), Priyanshu held two teaching roles:\n- Instructional Assistant (CSE 205: OOP & Data Structures): Supported 100 enrolled undergrads (~10 assisted weekly, 10 hrs/week) in Java, data structures, debugging, and root cause troubleshooting.\n- Grader (CSE 511: Data Processing at Scale): Evaluated ~205 submissions across 10 assignments within 2 days vs. a 7-day deadline (5 days early) and resolved ~15 grading/data discrepancies.",
    action: { label: "View Experience", section: "experience" },
  },
  {
    id: "internships",
    label: "Internships",
    group: "experience",
    keywords: ["intern", "internship", "internships", "talentlens", "ledgerlens", "microsoft", "sap", "techsaksham", "shell", "ey", "gds", "ibm", "edunet", "aicte", "work", "experience"],
    answer:
      "Priyanshu completed 4 internships via Edunet Foundation (New Delhi, India):\n- Microsoft & SAP TechSaksham Initiative (Feb-Mar 2025): Automated 3 stages of resume evaluation (extraction, relevance scoring, ranking) using Python & NLP, exposed via a Flask REST API during a 4-week internship (later extended into TalentLens V2).\n- Shell Collaboration (Dec 2024-Jan 2025): Built Helpmate, a multilingual & contextual conversational wellness assistant over a 2-month cycle.\n- EY GDS & AICTE Initiative (Sep-Nov 2024): Integrated 4 financial management workflows in MERN with Recharts reporting and JWT + RBAC security controls over a 12-week internship (later extended into LedgerLens V2).\n- IBM SkillsBuild Initiative (Aug-Oct 2023): Conducted a 3-month Python cybersecurity & privacy research prototype.",
    action: { label: "View Experience", section: "experience" },
  },
  {
    id: "education",
    label: "Education & GPA",
    group: "experience",
    keywords: ["education", "degree", "masters", "bachelors", "gpa", "3.63", "3.58", "8.9", "srm", "coursework", "university"],
    answer:
      "- M.S. in Data Science, Analytics & Engineering (Computing & Decision Analytics), Arizona State University (Aug 2025 - Expected May 2027) | GPA: 3.63/4.0. Coursework includes DSE 501, CSE 511 Data Processing at Scale, CSE 510 DBMS Implementation, CSE 576 NLP, DSE 506 Optimization, CSE 578 Data Visualization, CSE 575 Statistical ML, CSE 572 Data Mining, and CSE 543 Security.\n- B.Tech in CSE, SRM Institute of Science & Technology (Sep 2020 - May 2024) | GPA: 3.58/4.0 (CGPA: 8.9/10).",
    action: { label: "View Education", section: "education" },
  },
  {
    id: "skills",
    label: "Skills",
    group: "experience",
    keywords: ["skill", "skills", "stack", "tech", "tools", "python", "sql", "java", "julia", "duckdb", "parquet", "power bi", "tableau", "excel", "looker", "postgres", "postgresql", "snowflake", "dbt", "databricks", "pytorch", "docker", "fastapi", "flask", "react"],
    answer:
      "Priyanshu's toolkit spans 6 categories:\n- Programming & Data Analysis: Python, SQL, Java, Julia, Pandas, NumPy, EDA, Data Cleaning, Transformation, Validation, Profiling, Data Reconciliation, Root Cause Analysis.\n- Business Intelligence & Visualization: Power BI, Tableau, Excel, Power Query, Power Pivot, Pivot Tables, DAX, Data Modeling, Dimensional Modeling, KPI Reporting, Matplotlib, Looker.\n- Statistics & Machine Learning: Regression Analysis, Hypothesis Testing, A/B Testing, Time Series Analysis, Scikit-learn, Statsmodels, Random Forest, Gradient Boosting, Anomaly Detection, Neural Networks, TensorFlow, PyTorch.\n- Artificial Intelligence & NLP: Generative AI, LLMs, NLP, AI Agents, LangGraph, Information Retrieval, Recommendation Systems, Model Evaluation.\n- Databases & Data Engineering: PostgreSQL, MySQL, DuckDB, MongoDB, SQLite, Neo4j, Snowflake, dbt, Parquet, Stored Procedures, Query Optimization, ETL/ELT, Data Warehousing, Pipeline Monitoring.\n- Cloud & Development Tools: AWS, Azure, GCP, Databricks, Git, GitHub Actions, Docker, Flask, FastAPI, Streamlit, React, REST APIs, Automated Testing, CI/CD.",
    action: { label: "View Skills", section: "skills" },
  },
  {
    id: "certifications",
    label: "Certifications",
    group: "experience",
    keywords: ["cert", "certs", "certificate", "certificates", "certification", "certifications", "databricks", "kaggle", "google", "salesforce", "crm", "hackerrank", "coursera", "aws"],
    answer:
      "Priyanshu holds 20 verified certifications including Databricks Fundamentals Accreditation (Databricks Academy, Dec 2026), Kaggle & Google 5-Day AI Agents: Intensive Vibe Coding Course (Jul 2026), Power BI for Data Analysts (Microsoft Press / LinkedIn Learning, Jul 2026), Salesforce Essential Training & CRM Basics (Jul 2026), AWS Educate Intro to Generative AI (Apr 2026), Microsoft AI & ML Engineering (Coursera, Mar 2025), HackerRank SQL (Advanced) & Problem Solving (Intermediate), British Airways Data Science Simulation, and Oracle Database Foundations.",
    action: { label: "View Certificates", section: "education" },
  },

  // PROJECTS
  {
    id: "projects-overview",
    label: "Project overview",
    group: "projects",
    keywords: ["project", "projects", "overview", "portfolio", "built", "build", "work"],
    answer:
      "Priyanshu has 19 projects organized across 5 fields:\n- BI & Dashboards (5): Retail360 Enterprise Retail BI (1M txns, 77% storage cut, 9.6-34.83x DuckDB speedup), E-Commerce Sales, Call Centre KPIs, British Airways Reviews, Food Insecurity.\n- Data Science & Databases (4): IndexMaxxer (31.6% latency & 60.2% storage cut), RetailIntel (1.07M txns, +61.3% NDCG@10), Arizona Energy Intensity, Wine Quality.\n- Agentic AI, NLP & IR (5): MA-Rank, MM-RQR, AI Data Analyst Agent (100% SQL accuracy, 485K rows/sec), Annie AI, Helpmate.\n- Applied ML & Vision (3): TalentLens V2 (100K profiles, 4.34 ms retrieval), Diet Recommendation, OCR Food Allergen.\n- Full-Stack & Cloud (2): WeatherVibe, LedgerLens V2 (822K rows/sec ETL, 39.56x query speedup).",
    action: { label: "Browse Projects", section: "projects" },
  },
  {
    id: "ma-rank",
    label: "MA-Rank",
    group: "projects",
    keywords: ["ma rank", "ma-rank", "resume screening", "langgraph", "neo4j", "precision@10", "multi-agent", "multi agent"],
    answer:
      "MA-Rank is a 5-agent LLM resume screening & skill-mining pipeline built with LangGraph, Neo4j knowledge graphs, and Streamlit (500 augmented resumes, 1,534 job postings). It combines parsing, normalization, graph writing, 7-dimension scoring, and consensus checks - achieving Precision@10 of 0.80 vs. 0.50 for BM25 (+60% relative gain).",
    action: { label: "Live Streamlit App", href: "https://ma-rank.streamlit.app/" },
  },
  {
    id: "indexmaxxer",
    label: "IndexMaxxer",
    group: "projects",
    keywords: ["indexmaxxer", "index", "indexes", "postgresql", "postgres", "hypopg", "benchmark", "latency", "query"],
    answer:
      "IndexMaxxer is a PostgreSQL workload analyzer & index advisor tested across 1M synthetic orders and 541,909 real UCI retail transactions: selected indexes reduced weighted read latency by 31.6% with 60.2% less storage than naive 3-index sets, HypoPG composite candidates cut estimated cost by 63.7% (-29.2% read time), and retail invoice indexes cut read time by 25.5%.",
    action: { label: "View IndexMaxxer Repo", href: "https://github.com/01Priyanshu/indexmaxxer" },
  },
  {
    id: "mm-rqr",
    label: "MM-RQR",
    group: "projects",
    keywords: ["mmr", "mm-rqr", "multimodal", "retrieval", "cse 576", "cse576", "guardrail", "mrmr", "ndcg", "rewriter"],
    answer:
      "MM-RQR evaluates vision-language query rewriting on a 42,776-document benchmark where team 7B rewriting improved BM25 knowledge-retrieval nDCG@10 by 73.4% (35.4 to 61.4). Separately, Priyanshu built an evidence-anchor guardrail and fallback across 168 multimodal queries (88 Design, 80 Traffic) comparing 3B and 7B rewriters.",
    action: { label: "View Research Repo", href: "https://github.com/HectorHernandez1/CSE576-project" },
  },
  {
    id: "analyst-agent",
    label: "AI Data Analyst",
    group: "projects",
    keywords: ["analyst", "data analyst agent", "duckdb", "fastapi", "langgraph", "docker", "gemini", "sqlite", "csv", "matplotlib", "cloud run"],
    answer:
      "AI Data Analyst Agent V2 (Python, FastAPI, DuckDB, PostgreSQL, LangGraph) generates and validates SQL against live datasets - achieving 100% accuracy (20/20) on benchmark suites, 485,240 rows/sec ingestion throughput (1M rows in 2.061s), sub-13 ms median query latency, and 146 passing tests with Docker CI.",
    action: { label: "View GitHub Repo", href: "https://github.com/01Priyanshu/ai-data-analyst-agent" },
  },
  {
    id: "bi-dashboards",
    label: "BI Dashboards",
    group: "projects",
    keywords: ["dashboard", "dashboards", "retail360", "power bi", "tableau", "excel", "dax", "power pivot", "british airways", "call centre", "food insecurity", "ecommerce", "e-commerce"],
    answer:
      "Priyanshu built 5 BI & analytics dashboards:\n- Retail360 Enterprise Retail BI (Power BI, DAX, DuckDB, Parquet): 1,000,000 transactions (250K orders) across 50 US states, 43/43 SQL checks, 36 DAX measures, 77% Parquet storage reduction & 9.6-34.83x query acceleration.\n- E-Commerce Sales (Power BI, DAX), Call Centre Performance (Excel, Power Pivot, DAX), British Airways Reviews (Tableau, 1,324 reviews), and Food Insecurity (Excel, 59.3M lbs gap).",
    action: { label: "View Retail360 Repo", href: "https://github.com/01Priyanshu/Retail360-Business-Intelligence" },
  },
  {
    id: "arizona-energy",
    label: "Arizona Energy",
    group: "projects",
    keywords: ["energy", "arizona", "urban", "rural", "nrel", "usda", "geopandas", "ols", "fips", "choropleth"],
    answer:
      "Urban vs. Rural Energy Intensity integrates NREL and USDA datasets across all 15 Arizona counties (12 rural, 3 urban), reporting a descriptive Energy Intensity Index of 1,026 rural vs. 524 urban (~96% higher observed rural intensity) alongside OLS regression and GeoPandas visualizations.",
    action: { label: "Open Colab Notebook", href: "https://colab.research.google.com/drive/1TmBxNbwtYn8BBB0CGc_fwYx-E64ULyeK?usp=sharing" },
  },
  {
    id: "retail360",
    label: "Retail360 BI",
    group: "projects",
    keywords: ["retail360", "star schema", "data warehouse", "dimensional", "us states", "parquet", "power bi"],
    answer:
      "Retail360 is an enterprise retail BI warehouse (Nov - Dec 2026) processing 1,000,000 synthetic transactions (250K orders, 100K customers) across 50 US states and 6 dimension tables, featuring 43/43 DuckDB SQL validations, 36 DAX measures across 3 Power BI dashboards, 77% Parquet storage reduction, and 9.6-34.83x query acceleration over CSV.",
    action: { label: "View Retail360 Repo", href: "https://github.com/01Priyanshu/Retail360-Business-Intelligence" },
  },
  {
    id: "retailintel",
    label: "RetailIntel",
    group: "projects",
    keywords: ["retailintel", "recommendation", "retention", "wape", "silhouette", "churn", "ecommerce intelligence"],
    answer:
      "RetailIntel processes 1,067,371 real retail transactions at ~953,640 rows/sec into DuckDB & Parquet (69.9% smaller storage, 17.2-40.2x faster & 94.2-97.5% latency reduction vs Pandas). Across 5,852 customers (£17.07M gross value), it improves segmentation silhouette by 35.1%, retention AP by 18.1% (1.73x lift), recommendation NDCG@10 by 61.3%, and WAPE by 10.67%, with 109 passing tests.",
    action: { label: "View RetailIntel Repo", href: "https://github.com/01Priyanshu/RetailIntel" },
  },
  {
    id: "talentlens",
    label: "TalentLens V2",
    group: "projects",
    keywords: ["talentlens", "resume screening", "skill extraction", "false positive", "bm25", "two-stage"],
    answer:
      "TalentLens V2 (extended from Microsoft & SAP TechSaksham project) uses Python, FastAPI, DuckDB, and React to run an evidence-aware NLP pipeline over 100,000 synthetic profiles and 564,721 skill annotations (eliminating 210K false positives), boosting hybrid NDCG@10 by 49.59% over BM25 (0.9727) with 6.85x faster retrieval (4.34 ms), 183.56 req/s, and 95 passing tests.",
    action: { label: "View TalentLens Repo", href: "https://github.com/01Priyanshu/TalentLens" },
  },
  {
    id: "ledgerlens",
    label: "LedgerLens V2",
    group: "projects",
    keywords: ["ledgerlens", "finance tracker", "reconciliation", "anomaly detection", "cash flow", "macro f1"],
    answer:
      "LedgerLens V2 (extended from EY GDS Finance Tracker) uses Python, FastAPI, DuckDB, PostgreSQL, and React to process 1,002,500 transactions across 10,000 accounts at 822,040 rows/sec (1.22s ETL), detecting 10,000/10,000 defects (100% P/R), achieving 39.56x DuckDB speedup (-97.47% latency), 89.12% NLP macro F1, 4.32% forecast WAPE, and 111 passing tests.",
    action: { label: "View LedgerLens Repo", href: "https://github.com/01Priyanshu/LedgerLens" },
  },
  {
    id: "annie-ai",
    label: "Annie AI",
    group: "projects",
    keywords: ["annie", "voice", "assistant", "ollama", "whisper", "avatar", "wake", "taskbar"],
    answer:
      "Annie AI is a local desktop voice companion built upon the original engine by Manas Khare (CREDITS.md & LICENSE preserved). In PR #1 (8 commits across 6 files), Priyanshu reduced configured silence thresholds by 40% (1.5s to 0.9s; max silence 3s to 1.8s), added 3 regression tests, and refined speech recognition & avatar taskbar handling.",
    action: { label: "View PR #1 Contribution", href: "https://github.com/01Priyanshu/annie/pull/1" },
  },
]

const EXTRA_RULES: Array<{ keywords: string[]; answer: string; action?: BotActionLink }> = [
  {
    keywords: ["hello", "hi", "hey", "greetings"],
    answer:
      "Hey there! I'm Priyanshu AI. Ask me about Priyanshu's ASU experience (100 CSE 205 students & ~205 CSE 511 submissions), his internships, skills, 3.63 GPA, Databricks/Kaggle/Microsoft certs, or projects like Retail360, RetailIntel, IndexMaxxer, AI Data Analyst V2, TalentLens, LedgerLens, MA-Rank, and MM-RQR!",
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
      "You can view or download Priyanshu's latest résumé PDF directly - it includes his ASU M.S. (3.63/4.0 GPA), ASU IA & Grader roles, TalentLens & LedgerLens internships, IndexMaxxer, AI Data Analyst V2, RetailIntel, Retail360, and Databricks/Microsoft credentials.",
    action: { label: "Open Résumé PDF", href: "/Priyanshu_Patra_Resume.pdf?v=20261223" },
  },
  {
    keywords: ["weathervibe", "weather", "diet", "ocr", "allergen", "wine", "helpmate"],
    answer:
      "Beyond his flagship AI, BI & Data Engineering platforms, Priyanshu has built Helpmate (multilingual/contextual wellness chatbot), Diet Recommendation System (FastAPI + Streamlit over 500K+ recipes), OCR Food Allergen Detection, WeatherVibe, and Wine Quality Analysis (89% accuracy across 6 models).",
    action: { label: "Browse All Projects", section: "projects" },
  },
]

function findBestAnswer(query: string): { text: string; action?: BotActionLink } {
  const q = query.toLowerCase().trim()
  if (!q) {
    return {
      text: "Try typing a question about Priyanshu's experience, GPA, skills, certifications, or projects - or tap any topic button!",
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
    text: "I can answer questions from Priyanshu's résumé, ASU IA/Grader roles, Edunet internships, 3.63 GPA, 6 skill categories, Databricks/Kaggle/Microsoft certs, and projects (Retail360, RetailIntel, IndexMaxxer, AI Data Analyst V2, TalentLens, LedgerLens, MA-Rank, MM-RQR, Annie AI). Try tapping a topic tab or asking about a specific project or skill!",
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
