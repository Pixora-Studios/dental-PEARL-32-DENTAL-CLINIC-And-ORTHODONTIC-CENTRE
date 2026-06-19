import { siteConfig } from "@/config/site"
import { AppointmentCTA } from "@/components/sections/AppointmentCTA"
import { Card, CardContent } from "@/components/ui/card"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.name}`,
}

const pillars = [
  {
    title: "Patient First",
    icon: "🤝",
    desc: "Every treatment plan is personalized to the unique needs and comfort of our patients."
  },
  {
    title: "Modern Equipment",
    icon: "🔬",
    desc: "We use the latest dental technology to ensure precise diagnostics and effective treatments."
  },
  {
    title: "Sterilization & Hygiene",
    icon: "✨",
    desc: "Our clinic follows international protocols for sterilization and maintains a pristine environment."
  },
  {
    title: "Orthodontic Expertise",
    icon: "🦷",
    desc: "Specialized care for braces and aligners by experts with years of clinical experience."
  }
]

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-br from-white to-sky-50">
        <div className="container px-4 mx-auto text-center space-y-6">
          <p className="text-secondary font-bold tracking-widest uppercase text-sm">
            {siteConfig.nameOdia}
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-text-main tracking-tight">
            About PEARL 32
          </h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
            Crafting beautiful smiles with expert dental and orthodontic care in the heart of Bhubaneswar.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 bg-white">
        <div className="container px-4 mx-auto max-w-4xl space-y-12">
          <div className="space-y-6 text-lg text-text-muted leading-relaxed text-center">
            <p>
              PEARL 32 Dental Clinic & Orthodontic Centre is a premier dental healthcare facility dedicated to providing high-quality, personalized dental care. Located in Bhubaneswar, we offer a comprehensive range of dental services, from routine check-ups to complex orthodontic procedures.
            </p>
            <p>
              Our clinic is led by experienced professionals who are committed to clinical excellence and patient comfort. We believe that everyone deserves a healthy, beautiful smile, and we work tirelessly to make that a reality for every patient who walks through our doors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
            <Card className="bg-primary/5 border-none rounded-3xl">
              <CardContent className="p-10 space-y-4">
                <h3 className="text-2xl font-bold text-primary">Our Mission</h3>
                <p className="text-text-muted leading-relaxed">
                  Providing high-quality and affordable dental care for every patient through advanced technology and compassionate service.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-secondary/5 border-none rounded-3xl">
              <CardContent className="p-10 space-y-4">
                <h3 className="text-2xl font-bold text-secondary">Our Vision</h3>
                <p className="text-text-muted leading-relaxed">
                  To become one of the most trusted dental and orthodontic centres in Odisha, known for our clinical excellence and patient-centric approach.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24 bg-surface">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, i) => (
              <Card key={i} className="rounded-2xl border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-8 space-y-4 text-center">
                  <div className="text-4xl">{pillar.icon}</div>
                  <h4 className="text-xl font-bold text-text-main">{pillar.title}</h4>
                  <p className="text-text-muted leading-relaxed text-sm">{pillar.desc}</p>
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
