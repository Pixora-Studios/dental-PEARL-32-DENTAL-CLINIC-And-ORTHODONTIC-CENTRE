"use client"

import * as React from "react"
import { Phone, MessageSquare } from "lucide-react"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

export function FloatingButtons() {
  return (
    <>
      {/* WhatsApp FAB */}
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 md:bottom-8"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="h-7 w-7" />
      </a>

      {/* Mobile Call Bar */}
      <div className="fixed bottom-0 left-0 z-50 w-full bg-primary p-4 shadow-2xl md:hidden">
        <a
          href={`tel:${siteConfig.phone}`}
          className="flex items-center justify-center gap-2 text-lg font-bold text-white"
        >
          <Phone className="h-5 w-5" />
          Call Now
        </a>
      </div>
    </>
  )
}
