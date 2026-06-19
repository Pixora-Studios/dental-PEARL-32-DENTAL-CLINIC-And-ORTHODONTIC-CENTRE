"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    name: "P. Kumar",
    text: "Affordable treatment and excellent care. The staff is very professional and the results are amazing.",
    rating: 5,
  },
  {
    name: "Tryst D.",
    text: "Professional service and very comfortable experience. I was nervous but they made me feel at ease.",
    rating: 5,
  },
  {
    name: "Sushree S.",
    text: "Friendly staff and truly quality dental treatment. Highly recommended for any orthodontic needs.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-surface">
      <div className="container px-4 mx-auto">
        <h2 className="text-4xl font-extrabold text-text-main text-center mb-16">What Our Patients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full rounded-2xl border-none shadow-sm relative overflow-hidden">
                <div className="absolute top-4 left-4 text-primary/10">
                  <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 32 32">
                    <path d="M10 8v8h6v12h-8v-12h-4v-8h6zm12 0v8h6v12h-8v-12h-4v-8h6z" />
                  </svg>
                </div>
                <CardContent className="p-10 space-y-6">
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <span key={i} className="text-amber-400 text-xl">★</span>
                    ))}
                  </div>
                  <p className="text-text-main italic leading-relaxed font-medium">&quot;{t.text}&quot;</p>
                  <div className="pt-4 border-t border-slate-100">
                    <p className="font-bold text-text-main">— {t.name}</p>
                    <p className="text-xs text-secondary font-bold uppercase tracking-widest mt-1">Verified Patient</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
