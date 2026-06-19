"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "framer-motion"

export function AppointmentCTA() {
  return (
    <section className="py-20">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-12 md:p-20 text-center text-white space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-extrabold">Ready for a Healthier Smile?</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto font-medium">
              Join hundreds of happy patients who trust PEARL 32 for their dental and orthodontic care.
            </p>
          </div>
          <Button asChild size="lg" className="bg-white text-primary hover:bg-slate-50 rounded-xl h-14 px-10 text-lg font-bold">
            <Link href="/appointment">Book Your Appointment Today</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
