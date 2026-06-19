"use client"

import { motion } from "framer-motion"

const treatments = [
  "Metal & Ceramic Braces",
  "Clear Aligners (Invisalign)",
  "Interceptive Orthodontics",
  "Surgical Orthodontics",
  "Retainers & Maintenance",
  "Smile Correction",
]

export function OrthoExpertise() {
  return (
    <section className="py-24 bg-surface">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-extrabold text-text-main">
              Specialized <span className="text-secondary">Orthodontic</span> Expertise
            </h2>
            <div className="space-y-4 text-text-muted text-lg leading-relaxed">
              <p>
                We specialize in correcting misaligned teeth and jaws. Whether it&apos;s traditional braces or modern clear aligners, we have the expertise to craft your perfect smile.
              </p>
              <p>
                Our orthodontic treatments are designed for children, teens, and adults, ensuring that everyone can achieve the confidence that comes with a beautiful smile.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100"
          >
            <h3 className="text-2xl font-bold text-text-main mb-8">What We Offer</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {treatments.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-text-main font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
