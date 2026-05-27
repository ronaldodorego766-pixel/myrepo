"use client"

import { useEffect, useRef } from "react"

interface SkillBarProps {
  skill: string
  level: number
  color?: string
}

export default function SkillBar({ skill, level, color = "bg-primary" }: SkillBarProps) {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate")
          }
        })
      },
      { threshold: 0.5 }
    )

    if (barRef.current) {
      observer.observe(barRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{skill}</span>
        <span className="text-sm text-primary font-semibold">{level}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          ref={barRef}
          className={`skill-bar h-full ${color} rounded-full`}
          style={{ "--skill-level": `${level}%` } as React.CSSProperties}
        />
      </div>
    </div>
  )
}
