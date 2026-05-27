"use client"

import Image from "next/image"

export default function HeroProfile() {
  return (
    <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
      {/* Rotating Text Circle */}
      <svg
        className="absolute inset-0 w-full h-full rotate-text"
        viewBox="0 0 200 200"
      >
        <defs>
          <path
            id="circlePath"
            d="M 100, 100 m -85, 0 a 85,85 0 1,1 170,0 a 85,85 0 1,1 -170,0"
          />
        </defs>
        <text className="fill-foreground text-[11px] font-semibold tracking-[0.3em]">
          <textPath href="#circlePath" startOffset="0%">
            RONALDO DO REGO • CDO • CONTENT CREATOR •
          </textPath>
        </text>
      </svg>

      {/* Outer Circle Border */}
      <div className="absolute inset-4 md:inset-6 rounded-full border-2 border-muted-foreground/30" />

      {/* Pink Background Circle */}
      <div className="absolute inset-8 md:inset-12 rounded-full bg-primary" />

      {/* Profile Image */}
      <div className="absolute inset-8 md:inset-12 rounded-full overflow-hidden">
        <Image
          src="/images/profile.png"
          alt="Ronaldo do Rego - Content Creator"
          fill
          className="object-cover object-center"
          priority
        />
      </div>
    </div>
  )
}
