"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Github, Linkedin } from "lucide-react"

interface SocialLink {
  icon: React.ReactNode
  label: string
  action: string
  href: string
  color: string
}

export default function SocialSidebar() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const socialLinks: SocialLink[] = [
    {
      icon: <Github size={24} className="text-white" />,
      label: "EXPLORE",
      action: "Explore",
      href: "https://github.com/01Priyanshu",
      color: "bg-gray-900 hover:bg-gray-800",
    },
    {
      icon: <Linkedin size={24} className="text-white" />,
      label: "CONNECT",
      action: "Connect",
      href: "https://www.linkedin.com/in/priyanshu-patra-01gg",
      color: "bg-blue-700 hover:bg-blue-600",
    },
  ]

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col">
      {socialLinks.map((link, index) => (
        <div
          key={index}
          className="relative flex items-center"
          onMouseEnter={() => setActiveIndex(index)}
          onMouseLeave={() => setActiveIndex(null)}
        >
          {activeIndex === index && (
            <div
              className={`absolute right-full mr-2 whitespace-nowrap ${link.color} px-4 py-2 text-sm font-medium text-white transition-all duration-300`}
            >
              {link.label}
            </div>
          )}
          <Link
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center w-12 h-12 ${link.color} transition-all duration-300`}
            title={link.action}
          >
            {link.icon}
          </Link>
        </div>
      ))}
    </div>
  )
}
