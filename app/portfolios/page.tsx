"use client"

import { useState } from "react"
import Image from "next/image"
import Footer from "@/components/footer"
import ScrollAnimation from "@/components/scroll-animation"
import { Play, ExternalLink, X } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Freedom - 1st Place Winner",
    description: "1st place winner at Dili International Festival Film 2021",
    category: "Award Winning",
    thumbnail: "https://img.youtube.com/vi/PwNwNU5nV7I/maxresdefault.jpg",
    link: "https://youtu.be/PwNwNU5nV7I?si=iT2U4f1tmNEDm7Hh",
    youtubeId: "PwNwNU5nV7I",
  },
  {
    id: 2,
    title: "Internet - 6th Place Winner",
    description: "6th place winner at Dili International Festival Film 2021",
    category: "Award Winning",
    thumbnail: "https://img.youtube.com/vi/mqMSq_vayvI/maxresdefault.jpg",
    link: "https://youtu.be/mqMSq_vayvI?si=S_-HVdFP6ZZiv6s-",
    youtubeId: "mqMSq_vayvI",
  },
  {
    id: 3,
    title: "HOAX Awareness",
    description: "Video about HOAX and digital literacy",
    category: "Educational",
    thumbnail: "https://img.youtube.com/vi/Oq0wbHdmzM0/maxresdefault.jpg",
    link: "https://youtu.be/Oq0wbHdmzM0?si=lzgMFqpV2mBEORmu",
    youtubeId: "Oq0wbHdmzM0",
  },
  {
    id: 4,
    title: "Fiscal Cliff",
    description: "Video created during work at CPA about Fiscal Cliff",
    category: "Professional",
    thumbnail: "https://img.youtube.com/vi/OGWUWAx_aRw/maxresdefault.jpg",
    link: "https://youtu.be/OGWUWAx_aRw?si=vlkj38h91Yi92XT_",
    youtubeId: "OGWUWAx_aRw",
  },
  {
    id: 5,
    title: "APFTL Exhibition",
    description: "Collaboration video with APFTL about exhibition activities",
    category: "Collaboration",
    thumbnail: "https://img.youtube.com/vi/PwNwNU5nV7I/maxresdefault.jpg",
    link: "https://web.facebook.com/share/v/1JNzRftaBh/",
    youtubeId: null,
  },
  {
    id: 6,
    title: "Culture - 5th Place Winner",
    description: "5th place winner at video competition by Secretário Estado Comunicação no Social 2022",
    category: "Award Winning",
    thumbnail: "https://img.youtube.com/vi/PwNwNU5nV7I/maxresdefault.jpg",
    link: "#",
    youtubeId: null,
  },
  {
    id: 7,
    title: "Women Empowerment",
    description: "Short video about Women Empowerment - spreading awareness on gender equality",
    category: "Social Impact",
    thumbnail: "/images/tiktok-placeholder.jpg",
    link: "https://vt.tiktok.com/ZSxQ2jhV2/",
    youtubeId: null,
    isTikTok: true,
  },
  {
    id: 8,
    title: "New Member of ASEAN",
    description: "Short video about Timor-Leste becoming a new member of ASEAN",
    category: "Social Impact",
    thumbnail: "/images/tiktok-placeholder.jpg",
    link: "https://vt.tiktok.com/ZSxQ2J8Wh/",
    youtubeId: null,
    isTikTok: true,
  },
  {
    id: 9,
    title: "Stop Fake News",
    description: "Short video about combating misinformation and fake news",
    category: "Educational",
    thumbnail: "/images/tiktok-placeholder.jpg",
    link: "https://vt.tiktok.com/ZSxQ2ScRM/",
    youtubeId: null,
    isTikTok: true,
  },
  {
    id: 10,
    title: "Peacebuilding",
    description: "Short video about peacebuilding and conflict resolution",
    category: "Social Impact",
    thumbnail: "/images/tiktok-placeholder.jpg",
    link: "https://vt.tiktok.com/ZSxQ2BN59/",
    youtubeId: null,
    isTikTok: true,
  },
  {
    id: 11,
    title: "Freedom Online for Women",
    description: "Short video about online freedom and safety for women",
    category: "Social Impact",
    thumbnail: "/images/tiktok-placeholder.jpg",
    link: "https://vt.tiktok.com/ZSxQ2qF6R/",
    youtubeId: null,
    isTikTok: true,
  },
]

const categories = ["All", "Award Winning", "Educational", "Professional", "Collaboration", "Social Impact"]

export default function PortfoliosPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory)

  return (
    <>
      <section className="min-h-screen pt-24 lg:pt-32 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Header */}
          <ScrollAnimation>
            <div className="text-center mb-12">
              <p className="text-xs md:text-sm tracking-[0.2em] text-primary font-medium mb-4">
                MY WORK
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
                Portfolios
              </h1>
              <div className="w-20 h-1 bg-primary mx-auto" />
            </div>
          </ScrollAnimation>

          {/* Filter */}
          <ScrollAnimation delay={100}>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2 text-sm font-medium transition-colors rounded-full ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-primary/20"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollAnimation>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filteredProjects.map((project, index) => (
              <ScrollAnimation key={project.id} delay={150 + index * 100}>
                <div
                  className="group bg-card border border-border rounded-lg overflow-hidden cursor-pointer hover:border-primary/50 transition-all hover:shadow-lg"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative aspect-video overflow-hidden bg-secondary">
                    {project.youtubeId ? (
                      <Image
                        src={project.thumbnail}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                        <div className="text-center p-4">
                          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                            <Play className="w-6 h-6 text-primary" />
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {project.isTikTok ? "TikTok Video" : "External Video"}
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                        <Play className="w-8 h-8 text-primary-foreground ml-1" />
                      </div>
                    </div>
                    <span className="absolute top-3 left-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-card rounded-lg overflow-hidden max-w-4xl w-full max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-semibold text-foreground">{selectedProject.title}</h3>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              {selectedProject.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${selectedProject.youtubeId}?autoplay=1`}
                  title={selectedProject.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink className="w-5 h-5" />
                    {selectedProject.isTikTok ? "Watch on TikTok" : "Watch Video"}
                  </a>
                </div>
              )}
            </div>
            <div className="p-4">
              <p className="text-muted-foreground">{selectedProject.description}</p>
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:underline mt-4 text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                Open original link
              </a>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </>
  )
}
