"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

const reasons = [
  {
    title: "Expert Orthodontist",
    description: "Specialist in braces and aligners providing personalized treatment plans.",
    icon: "🦷",
  },
  {
    title: "Advanced Technology",
    description: "Equipped with modern dental tools for precise and comfortable treatments.",
    icon: "🔬",
  },
  {
    title: "Hygienic Environment",
    description: "Strict sterilization protocols ensuring patient safety and cleanliness.",
    icon: "✨",
  },
  {
    title: "Affordable Care",
    description: "High-quality dental and orthodontic treatments at fair and transparent prices.",
    icon: "💰",
  },
]

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-surface">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-extrabold text-text-main">Why Choose Us?</h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            We combine clinical excellence with a patient-centered approach to give you the best dental experience.
          </p>
        </div>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {reasons.map((reason, i) => (
            <motion.div key={i} variants={item}>
              <Card className="h-full rounded-2xl border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-8 text-center space-y-4">
                  <div className="text-4xl">{reason.icon}</div>
                  <h3 className="text-xl font-bold text-text-main">{reason.title}</h3>
                  <p className="text-text-muted leading-relaxed">{reason.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
