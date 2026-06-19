"use client"

import { siteConfig } from "@/config/site"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "framer-motion"

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export function HeroSection() {
  return (
    <section className="relative w-full pt-20 pb-32 overflow-hidden bg-gradient-to-br from-white to-sky-50">
      <div className="container px-4 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-text-main leading-tight">
              Your Smile Deserves <span className="text-primary">Expert Care</span>
            </h1>
            <p className="text-xl text-text-muted leading-relaxed max-w-xl">
              Advanced dental and orthodontic treatments with modern technology, comfort, and personalized care.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary-dark text-white rounded-xl h-14 px-8 text-lg">
              <Link href="/appointment">Book Appointment</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/5 rounded-xl h-14 px-8 text-lg">
              <a href={`tel:${siteConfig.phone}`}>Call Clinic</a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <svg viewBox="0 0 500 500" className="w-full h-auto text-primary/20" fill="currentColor">
            <circle cx="250" cy="250" r="200" fill="#0EA5E9" fillOpacity="0.1" />
            <path d="M250 100 C150 100 100 200 100 300 C100 400 200 450 250 450 C300 450 400 400 400 300 C400 200 350 100 250 100 Z" fill="#0EA5E9" fillOpacity="0.2" />
            <path d="M180 280 Q250 350 320 280" stroke="#0EA5E9" strokeWidth="20" fill="none" strokeLinecap="round" />
            <rect x="190" y="220" width="30" height="40" rx="10" fill="white" />
            <rect x="235" y="220" width="30" height="40" rx="10" fill="white" />
            <rect x="280" y="220" width="30" height="40" rx="10" fill="white" />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
