import Footer from "@/components/footer"
import ScrollAnimation from "@/components/scroll-animation"
import SkillBar from "@/components/skill-bar"
import { Camera, Palette, FileText, Users, Languages } from "lucide-react"

const videoSkills = [
  { skill: "Camera Operation", level: 90 },
  { skill: "Adobe Premiere Pro", level: 92 },
  { skill: "Final Cut Pro", level: 85 },
  { skill: "DaVinci Resolve", level: 88 },
  { skill: "Storytelling", level: 95 },
]

const designSkills = [
  { skill: "Canva", level: 95 },
  { skill: "Affinity Designer", level: 85 },
]

const officeSkills = [
  { skill: "Microsoft Word", level: 90 },
  { skill: "Microsoft PowerPoint", level: 92 },
  { skill: "Microsoft Excel", level: 85 },
]

const leadershipSkills = [
  "Public Speaking",
  "Team Work",
  "Problem Solving",
  "Time Management",
]

const languages = [
  { language: "Tetun", level: "Native" },
  { language: "English", level: "Intermediate" },
  { language: "Portuguese", level: "Basic" },
  { language: "Bahasa Indonesia", level: "Fluent" },
]

export default function ExpertisePage() {
  return (
    <>
      <section className="min-h-screen pt-24 lg:pt-32 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Header */}
          <ScrollAnimation>
            <div className="text-center mb-16">
              <p className="text-xs md:text-sm tracking-[0.2em] text-primary font-medium mb-4">
                MY SKILLS
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
                Expertise
              </h1>
              <div className="w-20 h-1 bg-primary mx-auto" />
            </div>
          </ScrollAnimation>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Video Making Skills */}
              <ScrollAnimation delay={100}>
                <div className="bg-card border border-border rounded-lg p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Camera className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold text-primary">
                      Video Making
                    </h2>
                  </div>
                  <div className="space-y-6">
                    {videoSkills.map((item) => (
                      <SkillBar
                        key={item.skill}
                        skill={item.skill}
                        level={item.level}
                      />
                    ))}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Design Skills */}
              <ScrollAnimation delay={200}>
                <div className="bg-card border border-border rounded-lg p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Palette className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold text-primary">
                      Design
                    </h2>
                  </div>
                  <div className="space-y-6">
                    {designSkills.map((item) => (
                      <SkillBar
                        key={item.skill}
                        skill={item.skill}
                        level={item.level}
                      />
                    ))}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Microsoft Office Skills */}
              <ScrollAnimation delay={300}>
                <div className="bg-card border border-border rounded-lg p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold text-primary">
                      Microsoft Office
                    </h2>
                  </div>
                  <div className="space-y-6">
                    {officeSkills.map((item) => (
                      <SkillBar
                        key={item.skill}
                        skill={item.skill}
                        level={item.level}
                      />
                    ))}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Leadership Skills */}
              <ScrollAnimation delay={400}>
                <div className="bg-card border border-border rounded-lg p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold text-primary">
                      Leadership Skills
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {leadershipSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 bg-primary/10 text-primary font-medium text-sm rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollAnimation>
            </div>

            {/* Language Skills */}
            <ScrollAnimation delay={500}>
              <div className="mt-8 bg-card border border-border rounded-lg p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Languages className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-xl font-bold text-primary">
                    Language Skills
                  </h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {languages.map((lang) => (
                    <div
                      key={lang.language}
                      className="text-center p-4 bg-secondary rounded-lg"
                    >
                      <p className="font-semibold text-foreground">
                        {lang.language}
                      </p>
                      <p className="text-sm text-primary mt-1">{lang.level}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
