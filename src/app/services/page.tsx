import { siteConfig } from "@/config/site"
import { AppointmentCTA } from "@/components/sections/AppointmentCTA"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: `Our Services | ${siteConfig.name}`,
}

const services = [
  {
    name: "Dental Consultation",
    icon: "👨‍⚕️",
    desc: "Comprehensive oral health assessment using modern diagnostics to create your personalized treatment plan.",
    benefits: ["Detailed Examination", "X-ray Analysis", "Preventive Advice"],
    faq: { q: "How often should I visit?", a: "We recommend a routine check-up every 6 months to maintain optimal oral health." }
  },
  {
    name: "Teeth Cleaning & Scaling",
    icon: "🪥",
    desc: "Professional removal of plaque and tartar to prevent gum disease and maintain a bright, healthy smile.",
    benefits: ["Prevents Gum Disease", "Removes Stains", "Freshens Breath"],
    faq: { q: "Does scaling hurt?", a: "No, professional scaling is a routine, comfortable procedure that ensures healthy gums." }
  },
  {
    name: "Dental Fillings",
    icon: "🦷",
    desc: "Restoring decayed or damaged teeth using high-quality, tooth-colored composite materials for a natural look.",
    benefits: ["Stops Decay", "Restores Function", "Natural Appearance"],
    faq: { q: "Are fillings noticeable?", a: "We use tooth-colored materials that blend perfectly with your natural teeth." }
  },
  {
    name: "Root Canal Treatment",
    icon: "⚡",
    desc: "Advanced procedure to save a severely infected or damaged tooth, eliminating pain and restoring its health.",
    benefits: ["Saves Natural Tooth", "Relieves Pain", "Prevents Infection"],
    faq: { q: "Is RCT painful?", a: "With modern anesthesia, RCT is no more uncomfortable than a standard filling." }
  },
  {
    name: "Tooth Extraction",
    icon: "🩹",
    desc: "Gentle and safe removal of severely damaged or wisdom teeth when restoration is no longer possible.",
    benefits: ["Prevents Complications", "Relieves Crowding", "Quick Recovery"],
    faq: { q: "What is the recovery time?", a: "Most patients recover fully within a few days following our aftercare instructions." }
  },
  {
    name: "Dental Crowns",
    icon: "👑",
    desc: "Custom-made caps designed to restore the shape, size, strength, and appearance of damaged teeth.",
    benefits: ["Protects Weak Teeth", "Improves Aesthetics", "Long-lasting"],
    faq: { q: "How long do crowns last?", a: "With proper care, dental crowns can last 10-15 years or even longer." }
  },
  {
    name: "Dental Bridges",
    icon: "🌉",
    desc: "Effective solution to replace one or more missing teeth by bridging the gap with artificial teeth.",
    benefits: ["Restores Smile", "Prevents Drifting", "Restores Chewing"],
    faq: { q: "Are bridges permanent?", a: "Yes, bridges are fixed dental restorations that provide a stable, long-term solution." }
  },
  {
    name: "Teeth Whitening",
    icon: "✨",
    desc: "Professional whitening treatments to brighten your smile and remove deep-seated stains safely.",
    benefits: ["Brighter Smile", "Boosts Confidence", "Safe & Effective"],
    faq: { q: "Is it safe for enamel?", a: "Yes, our professional whitening procedures are formulated to be safe for your tooth enamel." }
  },
  {
    name: "Smile Design",
    icon: "💎",
    desc: "Comprehensive cosmetic planning to create the perfect smile using a combination of dental procedures.",
    benefits: ["Custom Makeover", "Digital Planning", "Confidence Boost"],
    faq: { q: "What is smile design?", a: "It's a personalized plan using various cosmetic treatments to achieve your ideal smile." }
  },
  {
    name: "Braces Treatment",
    icon: "😬",
    desc: "Traditional metal and ceramic braces to correct misaligned teeth and bite issues for all ages.",
    benefits: ["Straightens Teeth", "Corrects Bite", "Long-term Health"],
    faq: { q: "How long does it take?", a: "Treatment time varies but typically ranges from 12 to 24 months depending on complexity." }
  },
  {
    name: "Orthodontic Care",
    icon: "📐",
    desc: "Specialized care focusing on the alignment of teeth and jaws using advanced orthodontic techniques.",
    benefits: ["Specialist Care", "Modern Techniques", "Perfect Alignment"],
    faq: { q: "Why see an orthodontist?", a: "Orthodontists are specialists with advanced training in moving teeth and aligning jaws." }
  },
  {
    name: "Preventive Dentistry",
    icon: "🛡️",
    desc: "Proactive care including sealants and fluoride treatments to protect your teeth from future issues.",
    benefits: ["Prevents Cavities", "Saves Money", "Early Detection"],
    faq: { q: "Are sealants for adults?", a: "While common in children, sealants can also benefit adults at high risk for decay." }
  },
  {
    name: "Pediatric Dentistry",
    icon: "👶",
    desc: "Gentle dental care specifically designed for the unique needs and comfort of children and infants.",
    benefits: ["Child-friendly", "Gentle Approach", "Healthy Habits"],
    faq: { q: "When is the first visit?", a: "A child should visit the dentist by their first birthday or when their first tooth appears." }
  },
  {
    name: "Cosmetic Dentistry",
    icon: "💄",
    desc: "A range of aesthetic procedures focused on improving the appearance of your teeth and smile.",
    benefits: ["Aesthetic Focus", "Minimally Invasive", "Tailored Results"],
    faq: { q: "What can be changed?", a: "We can address chips, gaps, discoloration, and misalignment for a better look." }
  },
  {
    name: "Dental X-rays",
    icon: "📸",
    desc: "Low-radiation digital imaging to detect dental issues that are not visible during a standard exam.",
    benefits: ["Early Detection", "Precise Diagnosis", "Safe Technology"],
    faq: { q: "Are dental X-rays safe?", a: "Yes, we use digital X-rays which have significantly lower radiation than traditional film." }
  }
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen pt-20">
      <section className="py-24 bg-gradient-to-br from-white to-sky-50">
        <div className="container px-4 mx-auto text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-extrabold text-text-main">Our Services</h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Comprehensive dental and orthodontic solutions for a lifetime of healthy smiles.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <Card key={i} className="flex flex-col h-full rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-8 flex-grow flex flex-col">
                  <div className="text-4xl mb-6">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-text-main mb-4">{service.name}</h3>
                  <p className="text-text-muted mb-6 text-sm leading-relaxed">{service.desc}</p>

                  <ul className="space-y-2 mb-8 flex-grow">
                    {service.benefits.map((benefit, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm font-medium text-text-main">
                        <span className="text-secondary">✓</span> {benefit}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-6 border-t border-slate-100 mb-8">
                    <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">Common Question</p>
                    <p className="text-sm font-bold text-text-main mb-1">Q: {service.faq.q}</p>
                    <p className="text-sm text-text-muted italic">A: {service.faq.a}</p>
                  </div>

                  <Button asChild className="w-full bg-primary hover:bg-primary-dark">
                    <Link href="/appointment">Book for This Service</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </main>
  )
}
