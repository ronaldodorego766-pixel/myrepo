import Footer from "@/components/footer"
import ScrollAnimation from "@/components/scroll-animation"
import { Briefcase, Award, Trophy } from "lucide-react"

const workExperience = [
  {
    type: "Staff",
    organization: "CARE IN TIMOR-LESTE (LAFAEK)",
    location: "Dili, Timor-Leste",
    period: "2025 - Present",
    role: "Content Development Officer",
    project: "Lafaek Learn Media",
  },
  {
    type: "Volunteer",
    organization: "NextGen Innovation Hub",
    location: "Dili, Timor-Leste",
    period: "2025 - Present",
    role: "Founder & Social Media Manager",
    project: null,
  },
  {
    type: "Volunteer",
    organization: "Alumni Parlamentu Foinsa'e Timor-Leste",
    location: "Dili, Timor-Leste",
    period: "2024 - Present",
    role: "Member of the Alumni",
    project: "Period 4",
  },
  {
    type: "Volunteer",
    organization: "The Gajog Boys",
    location: "Dili, Timor-Leste",
    period: "2020 - Present",
    role: "Co-founder & Content Creator",
    project: null,
  },
  {
    type: "Volunteer",
    organization: "NGO Ba Futuro",
    location: "Dili, Timor-Leste",
    period: "2021 - 2023",
    role: "Volunteer",
    project: "Child Friendly Space",
  },
  {
    type: "Volunteer",
    organization: "Timorense Youth For Change",
    location: "Dili, Timor-Leste",
    period: "March - July",
    role: "Participant",
    project: "Casa Produção Audiovisual Batch 6",
  },
  {
    type: "Volunteer",
    organization: "Comissão Anti Corrupção",
    location: "Dili, Timor-Leste",
    period: "August 2020",
    role: "Support Staff",
    project: "Financial Monitoring during Covid-19",
  },
  {
    type: "Volunteer",
    organization: "Environmental Heroes Educational Action-INFINITY",
    location: "Dili, Timor-Leste",
    period: "Sep - Nov 2020",
    role: "Facilitator",
    project: null,
  },
]

const awards = [
  {
    place: "1st",
    title: "Freedom - Video Competition",
    event: "Dili International Festival Film",
    year: "2021",
  },
  {
    place: "5th",
    title: "Culture - Video Competition",
    event: "Secretário Estado Comunicação no Social",
    year: "2022",
  },
  {
    place: "6th",
    title: "Internet - Video Competition",
    event: "Secretário Estado Comunicação no Social",
    year: "2021",
  },
]

export default function CollaborationsPage() {
  return (
    <>
      <section className="min-h-screen pt-24 lg:pt-32 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Header */}
          <ScrollAnimation>
            <div className="text-center mb-16">
              <p className="text-xs md:text-sm tracking-[0.2em] text-primary font-medium mb-4">
                MY JOURNEY
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
                Collaborations
              </h1>
              <div className="w-20 h-1 bg-primary mx-auto" />
            </div>
          </ScrollAnimation>

          <div className="max-w-5xl mx-auto">
            {/* Work Experience */}
            <ScrollAnimation delay={100}>
              <div className="mb-16">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Briefcase className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary">
                    Work Experience
                  </h2>
                </div>

                <div className="grid gap-4">
                  {workExperience.map((exp, index) => (
                    <ScrollAnimation key={index} delay={150 + index * 50}>
                      <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`text-xs font-medium px-2 py-1 rounded ${exp.type === "Staff" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
                                {exp.type}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {exp.period}
                              </span>
                            </div>
                            <h3 className="text-lg font-semibold text-foreground">
                              {exp.organization}
                            </h3>
                            <p className="text-primary text-sm mt-1">
                              {exp.role}
                            </p>
                            {exp.project && (
                              <p className="text-muted-foreground text-sm mt-1">
                                Project: {exp.project}
                              </p>
                            )}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {exp.location}
                          </span>
                        </div>
                      </div>
                    </ScrollAnimation>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            {/* Awards */}
            <ScrollAnimation delay={200}>
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary">
                    Awards & Achievements
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {awards.map((award, index) => (
                    <ScrollAnimation key={index} delay={250 + index * 100}>
                      <div className="bg-card border border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Trophy className="w-8 h-8 text-primary" />
                        </div>
                        <div className="text-3xl font-bold text-primary mb-2">
                          {award.place}
                        </div>
                        <h3 className="font-semibold text-foreground mb-2">
                          {award.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {award.event}
                        </p>
                        <p className="text-xs text-primary mt-2">{award.year}</p>
                      </div>
                    </ScrollAnimation>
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
