"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Calendar, GraduationCap, Briefcase as Certificate } from "lucide-react"
import CertificatePreview from "./certificate-preview"

export default function CertificatesTimeline() {
  const certificates = [
    {
      id: 20,
      title: "Databricks Fundamentals Accreditation",
      issuer: "Databricks Academy",
      date: "Dec 2026",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/images/databricks-fundamentals.png",
      description:
        "Completed the Databricks Fundamentals Accreditation course from Databricks Academy on December 17, 2026.",
    },
    {
      id: 19,
      title: "5-Day AI Agents: Intensive Vibe Coding Course",
      issuer: "Kaggle & Google",
      date: "Jul 2026",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/images/kaggle-google-ai-agents.png",
      description:
        "Earned the badge on July 30, 2026 for completing the 5-Day AI Agents: Intensive Vibe Coding Course by Kaggle and Google.",
    },
    {
      id: 16,
      title: "Power BI for Data Analysts by Microsoft Press",
      issuer: "LinkedIn Learning",
      date: "Jul 2026",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/images/powerbi-data-analysts.png",
      description:
        "Completed the 8-hour Complete Guide to Power BI for Data Analysts by Microsoft Press on LinkedIn Learning, covering Data Analysis and Microsoft Power BI.",
    },
    {
      id: 17,
      title: "Salesforce Essential Training",
      issuer: "LinkedIn Learning",
      date: "Jul 2026",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/images/salesforce-essential-training.png",
      description:
        "Completed LinkedIn Learning training covering Salesforce.com and Customer Relationship Management (CRM) workflows.",
    },
    {
      id: 18,
      title: "CRM Basics: Unlock Business Growth through Relationships",
      issuer: "LinkedIn Learning",
      date: "Jul 2026",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/images/crm-basics-linkedin.jpg",
      description:
        "Completed PMI Authorized Training Partner course on LinkedIn Learning covering Customer Relationship Management (CRM) fundamentals.",
    },
    {
      id: 1,
      title: "AWS Educate Introduction to Generative AI",
      issuer: "AWS",
      date: "Apr 2026",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/images/aws-generative-ai.png",
      description:
        "Completed AWS Educate training on Introduction to Generative AI, covering foundational concepts of generative AI, machine learning models, and practical applications.",
    },
    {
      id: 2,
      title: "The Ultimate Job Ready Data Science Course",
      issuer: "CodeWithHarry",
      date: "Dec 2025",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/images/codewithharry-datascience-certificate.png",
      description:
        "Comprehensive data science course covering Python, Machine Learning, Data Analysis, and real-world projects. Certificate ID: CWH-THE-ULTIMATE-JOB-READY-DATA-SCIENCE-COURSE-74J6948W",
    },
    {
      id: 3,
      title: "Microsoft AI & ML Engineering",
      issuer: "Coursera",
      date: "Mar 2025",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/images/microsoft-ai-ml.png",
      description:
        "This comprehensive program is designed to equip students with the knowledge and skills required to navigate the ever-evolving world of artificial intelligence and machine learning (AI & ML). Comprising five courses covering AI & ML topics from foundational infrastructure to advanced applications.",
    },
    {
      id: 4,
      title: "SQL (Advanced)",
      issuer: "HackerRank",
      date: "Mar 2025",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/images/sql-advanced.png",
      description: "Advanced SQL certification by HackerRank demonstrating expertise in complex queries, subqueries, indexing, window functions, and database query optimization.",
    },
    {
      id: 5,
      title: "Problem Solving (Intermediate)",
      issuer: "HackerRank",
      date: "Mar 2025",
      icon: <Certificate className="h-5 w-5 text-primary" />,
      imagePath: "/images/problem-solving-intermediate.png",
    },
    {
      id: 6,
      title: "Data Science Job Simulation",
      issuer: "British Airways",
      date: "Feb 2025",
      icon: <Certificate className="h-5 w-5 text-primary" />,
      imagePath: "/images/data-science-job-simulation.png",
      description:
        "Over the period of January 2025 to February 2025, completed practical tasks in: Web scraping to gain company insights and Predicting customer buying behaviour.",
    },
    {
      id: 7,
      title: "JavaScript (Basic)",
      issuer: "HackerRank",
      date: "May 2023",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/images/javascript-basic.png",
    },
    {
      id: 8,
      title: "Introduction to Programming with MATLAB",
      issuer: "Vanderbilt University",
      date: "Apr 2023",
      icon: <Certificate className="h-5 w-5 text-primary" />,
      imagePath: "/images/matlab-programming.png",
      description: "An online non-credit course authorized by Vanderbilt University and offered through Coursera.",
    },
    {
      id: 9,
      title: "Oracle Database Foundations",
      issuer: "Oracle",
      date: "Mar 2023",
      icon: <Certificate className="h-5 w-5 text-primary" />,
      imagePath: "/images/oracle-database-foundations.png",
    },
    {
      id: 10,
      title: "Token Service Technology Virtual Experience",
      issuer: "VISA",
      date: "Feb 2023",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/images/token-service-technology.png",
      description:
        "Over the period of February 2023, completed practical tasks in: Card Authentication and Select Visa API for Use Cases.",
    },
    {
      id: 11,
      title: "SQL (Basic)",
      issuer: "HackerRank",
      date: "Feb 2023",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/images/sql-basic.png",
    },
    {
      id: 12,
      title: "Problem Solving (Basic)",
      issuer: "HackerRank",
      date: "Nov 2022",
      icon: <Certificate className="h-5 w-5 text-primary" />,
      imagePath: "/images/problem-solving-basic.png",
    },
    {
      id: 13,
      title: "Introduction to Cloud Computing",
      issuer: "Simplilearn",
      date: "Nov 2022",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/placeholder.svg?height=800&width=800&text=Simplilearn+Cloud+Computing+Certificate",
    },
    {
      id: 14,
      title: "Introduction to Front-End Development",
      issuer: "Meta",
      date: "Nov 2022",
      icon: <Certificate className="h-5 w-5 text-primary" />,
      imagePath: "/images/frontend-development.png",
      description: "An online non-credit course authorized by Meta and offered through Coursera.",
    },
    {
      id: 15,
      title: "Getting Started with Networking",
      issuer: "AWS",
      date: "Aug 2022",
      icon: <Award className="h-5 w-5 text-primary" />,
      imagePath: "/images/aws-networking.png",
    },
  ]

  return (
    <div className="w-full py-8">
      <div className="flex flex-col space-y-6">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          <h3 className="text-2xl font-bold">Certifications & Skills</h3>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-secondary h-full ml-4 sm:ml-6"></div>

          {/* Timeline items */}
          <div className="space-y-6 sm:space-y-8 relative z-10 ml-11 sm:ml-14 max-h-[500px] sm:max-h-[600px] overflow-y-auto pr-2 sm:pr-4">
            {certificates.map((cert) => (
              <div key={cert.id} className="relative">
                {/* Timeline dot */}
                <div className="absolute -left-11 sm:-left-14 top-0 flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground">
                  {cert.icon}
                </div>

                {/* Certificate card */}
                <Card className="border-primary/10 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                      <div className="min-w-0">
                        <h4 className="font-bold text-sm sm:text-base">{cert.title}</h4>
                        <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Badge className="flex items-center gap-1 bg-primary/10 text-foreground">
                          <Calendar className="h-3 w-3" />
                          {cert.date}
                        </Badge>
                        <CertificatePreview
                          title={cert.title}
                          imagePath={cert.imagePath}
                          issuer={cert.issuer}
                          date={cert.date}
                          description={cert.description}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
