"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const services = [
  { name: "Dental Consultation", icon: "👨‍⚕️", desc: "Expert assessment of your oral health." },
  { name: "Teeth Cleaning", icon: "🪥", desc: "Professional scaling and polishing." },
  { name: "Root Canal", icon: "🦷", desc: "Pain-free treatment to save your natural tooth." },
  { name: "Braces & Aligners", icon: "😬", desc: "Straighten your smile with modern orthodontics." },
  { name: "Smile Design", icon: "✨", desc: "Cosmetic enhancements for a perfect smile." },
  { name: "Pediatric Dentistry", icon: "👶", desc: "Gentle dental care for your little ones." },
]

export function ServicesPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl font-extrabold text-text-main">Our Services</h2>
            <p className="text-text-muted max-w-xl">
              From routine checkups to specialized orthodontic treatments, we offer comprehensive care for all ages.
            </p>
          </div>
          <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/5">
            <Link href="/services">View All Services</Link>
          </Button>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <Card className="rounded-2xl border border-slate-100 hover:border-primary/20 shadow-sm hover:shadow-md transition-all group">
                <CardContent className="p-8 space-y-4">
                  <div className="text-4xl group-hover:scale-110 transition-transform duration-300 inline-block">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-text-main">{service.name}</h3>
                  <p className="text-text-muted">{service.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
