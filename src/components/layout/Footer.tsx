import Link from "next/link"
import { Phone, Mail, MapPin, MessageSquare } from "lucide-react"
import { siteConfig } from "@/config/site"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-surface pt-16 pb-8 border-t">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="flex flex-col space-y-4">
            <div>
              <h3 className="text-xl font-bold text-primary">{siteConfig.name}</h3>
              <p className="text-sm text-text-muted mt-1">{siteConfig.nameOdia}</p>
            </div>
            <p className="text-sm text-text-muted leading-relaxed">
              {siteConfig.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-text-main mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/appointment" className="hover:text-primary transition-colors">Appointment</Link></li>
              <li><Link href="/testimonials" className="hover:text-primary transition-colors">Testimonials</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-text-main mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-primary">{siteConfig.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">{siteConfig.email}</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-text-main mb-6">Clinic Hours</h4>
            <div className="text-sm text-text-muted flex items-start gap-3">
              <div className="mt-1 shrink-0">🕒</div>
              <p>{siteConfig.hours}</p>
            </div>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              className="mt-6 flex items-center gap-2 text-secondary font-medium hover:opacity-80 transition-opacity"
            >
              <MessageSquare className="h-5 w-5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t text-center text-sm text-text-muted">
          <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
