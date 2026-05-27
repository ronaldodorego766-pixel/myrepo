import Footer from "@/components/footer"
import ScrollAnimation from "@/components/scroll-animation"
import { Video, Pen, MessageSquare, Share2 } from "lucide-react"

const services = [
  {
    icon: Pen,
    title: "Content Development",
    description: "Creating engaging and meaningful content for educational magazines, social media, and digital platforms that inspire and educate audiences.",
  },
  {
    icon: Video,
    title: "Video Making",
    description: "Professional video production from concept to final cut, including filming, editing, and post-production for various purposes.",
  },
  {
    icon: MessageSquare,
    title: "Storytelling",
    description: "Crafting compelling narratives that connect with audiences emotionally and deliver messages effectively through visual media.",
  },
  {
    icon: Share2,
    title: "Social Media Management",
    description: "Strategic social media content creation and management to build positive digital spaces and engage with target audiences.",
  },
]

export default function ServicesPage() {
  return (
    <>
      <section className="min-h-screen pt-24 lg:pt-32 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Header */}
          <ScrollAnimation>
            <div className="text-center mb-16">
              <p className="text-xs md:text-sm tracking-[0.2em] text-primary font-medium mb-4">
                WHAT I OFFER
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
                Services
              </h1>
              <div className="w-20 h-1 bg-primary mx-auto" />
            </div>
          </ScrollAnimation>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <ScrollAnimation key={service.title} delay={index * 100}>
                <div className="group bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-300 h-full">
                  <div className="p-4 bg-primary/10 rounded-lg w-fit mb-6 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>

          {/* CTA */}
          <ScrollAnimation delay={500}>
            <div className="text-center mt-16">
              <p className="text-muted-foreground mb-6">
                Interested in working together?
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-medium rounded-none hover:opacity-90 transition-opacity"
              >
                Get In Touch
              </a>
            </div>
          </ScrollAnimation>
        </div>
      </section>
      <Footer />
    </>
  )
}
