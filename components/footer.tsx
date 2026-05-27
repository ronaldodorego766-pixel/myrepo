"use client"

import Link from "next/link"
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react"

export default function Footer() {
  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-xl lg:text-2xl">
                <span className="font-bold text-foreground">Ronaldo</span>
                <span className="font-light text-primary">do</span>
                <span className="font-bold text-foreground">Rego</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Content Creator, Videographer & Video Editor from Timor-Leste. Creating meaningful content that contributes to social change.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-primary">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</Link>
              <Link href="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">Services</Link>
              <Link href="/portfolios" className="text-sm text-muted-foreground hover:text-primary transition-colors">Portfolios</Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-primary">Contact</h3>
            <div className="flex flex-col gap-3">
              <a href="tel:+67075387720" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone size={16} className="text-primary" />
                +670 75387720
              </a>
              <a href="mailto:ronaldodorego766@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail size={16} className="text-primary" />
                ronaldodorego766@gmail.com
              </a>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                Taibessi, Dili, Timor-Leste
              </div>
            </div>
          </div>

          {/* References */}
          <div className="space-y-4">
            <h3 className="font-semibold text-primary">References</h3>
            <div className="flex flex-col gap-3">
              <div className="text-sm">
                <p className="text-foreground font-medium">Cristovao Reinato Estelita</p>
                <p className="text-muted-foreground text-xs">President of NextGen Innovation Hub</p>
                <a href="mailto:crisestelitaestelita@gmail.com" className="text-primary text-xs hover:underline">crisestelitaestelita@gmail.com</a>
              </div>
              <div className="text-sm">
                <p className="text-foreground font-medium">Benvinda G. Alves</p>
                <p className="text-muted-foreground text-xs">President of Alumni Parlamentu Foinsa&apos;e</p>
                <a href="mailto:benvindalaves5@gmail.com" className="text-primary text-xs hover:underline">benvindalaves5@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Ronaldo do Rego. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="p-2 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  )
}
