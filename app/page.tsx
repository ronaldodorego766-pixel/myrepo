import Link from "next/link"
import HeroProfile from "@/components/hero-profile"
import Footer from "@/components/footer"
import { ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <>
      <section className="min-h-screen flex items-center justify-center pt-20 lg:pt-0">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col items-center text-center">
            {/* Hero Profile Image */}
            <HeroProfile />

            {/* Content */}
            <div className="mt-8 lg:mt-12 max-w-3xl">
              <p className="text-xs md:text-sm tracking-[0.2em] text-primary font-medium mb-4">
                CONTENT DEVELOPMENT & VIDEOGRAPHER | VIDEO EDITOR
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-primary mb-6 text-balance">
                Ronaldo do Rego
              </h1>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-8 max-w-2xl mx-auto text-pretty">
                I&apos;m a passionate content creator from Timor-Leste. I currently work at Media Lafaek, CARE in Timor-Leste, as a content developer for children&apos;s educational magazines and videos. I use my TikTok handle, @ronaldo_do_rego, to inspire young people to think critically, build positive digital spaces, and create meaningful content that contributes to social change.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-3 bg-foreground text-background font-medium rounded-none hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                READ MORE
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
