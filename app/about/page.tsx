import Footer from "@/components/footer"
import ScrollAnimation from "@/components/scroll-animation"
import { GraduationCap, BookOpen } from "lucide-react"

const formalEducation = [
  {
    period: "2021 - Present (Semester 2)",
    title: "Bachelor's Degree in International Relations",
    institution: "Universidade Da Paz",
  },
]

const nonFormalEducation = [
  {
    period: "Sep - Nov 2018",
    title: "Basic-level English Language Course",
    institution: "Klibur Foinsa'e Humanitária",
  },
  {
    period: "Feb - Apr 2020",
    title: "Basic-level English Language Course",
    institution: "Becora Youth Center, Dili",
  },
  {
    period: "2019 - 2022",
    title: "Member of Youth Parliament Program",
    institution: "Period 4",
  },
  {
    period: "May - Apr 2023",
    title: "Pre-intermediate-level English Language Course",
    institution: "ETDA Timor-Leste",
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="min-h-screen pt-24 lg:pt-32 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Header */}
          <ScrollAnimation>
            <div className="text-center mb-16">
              <p className="text-xs md:text-sm tracking-[0.2em] text-primary font-medium mb-4">
                GET TO KNOW ME
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
                About Me
              </h1>
              <div className="w-20 h-1 bg-primary mx-auto" />
            </div>
          </ScrollAnimation>

          {/* Bio Section */}
          <ScrollAnimation delay={100}>
            <div className="max-w-4xl mx-auto mb-20">
              <div className="bg-card border border-border rounded-lg p-8 lg:p-12">
                <h2 className="text-2xl font-bold text-primary mb-4">
                  Ronaldo Ima Dias do Rego
                </h2>
                <p className="text-primary font-medium mb-6">
                  Content Creator, Videographer & Video Editor
                </p>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  I&apos;m a passionate content creator from Timor-Leste. I currently work at Media Lafaek, CARE in Timor-Leste, as a content developer for children&apos;s educational magazines and videos. I use my TikTok handle, @ronaldo_do_rego, to inspire young people to think critically, build positive digital spaces, and create meaningful content that contributes to social change.
                </p>
              </div>
            </div>
          </ScrollAnimation>

          {/* Education Section */}
          <div className="max-w-4xl mx-auto">
            {/* Formal Education */}
            <ScrollAnimation delay={200}>
              <div className="mb-16">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary">
                    Formal Education
                  </h2>
                </div>

                <div className="relative pl-8 border-l-2 border-primary/30">
                  {formalEducation.map((edu, index) => (
                    <div key={index} className="relative pb-8 last:pb-0">
                      <div className="absolute -left-[25px] w-4 h-4 bg-primary rounded-full" />
                      <div className="bg-card border border-border rounded-lg p-6">
                        <span className="text-xs font-medium text-primary tracking-wider">
                          {edu.period}
                        </span>
                        <h3 className="text-lg font-semibold text-foreground mt-2">
                          {edu.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mt-1">
                          {edu.institution}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            {/* Non-Formal Education */}
            <ScrollAnimation delay={300}>
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary">
                    Non-Formal Education
                  </h2>
                </div>

                <div className="relative pl-8 border-l-2 border-primary/30">
                  {nonFormalEducation.map((edu, index) => (
                    <div key={index} className="relative pb-8 last:pb-0">
                      <div className="absolute -left-[25px] w-4 h-4 bg-primary rounded-full" />
                      <div className="bg-card border border-border rounded-lg p-6">
                        <span className="text-xs font-medium text-primary tracking-wider">
                          {edu.period}
                        </span>
                        <h3 className="text-lg font-semibold text-foreground mt-2">
                          {edu.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mt-1">
                          {edu.institution}
                        </p>
                      </div>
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
