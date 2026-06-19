"use client"

import { motion } from "framer-motion"

const steps = [
  { title: "Consultation & X-ray", desc: "Detailed examination and diagnostic imaging." },
  { title: "Treatment Planning", desc: "Customized plan tailored to your specific needs." },
  { title: "Treatment", desc: "Professional procedure with focus on comfort." },
  { title: "Beautiful Smile", desc: "Ongoing care to maintain your healthy new smile." },
]

export function SmileProcess() {
  return (
    <section className="py-24 bg-white">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-extrabold text-text-main">Our Smile Process</h2>
          <p className="text-text-muted mt-4">Simple steps towards your dream smile</p>
        </div>

        <div className="relative">
          {/* Connector Line - Desktop */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-100" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center space-y-6"
              >
                <div className="w-24 h-24 rounded-full bg-white border-2 border-secondary flex items-center justify-center text-2xl font-bold text-secondary z-10 shadow-sm">
                  {i + 1}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-text-main">{step.title}</h3>
                  <p className="text-text-muted leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
