import { siteConfig } from "@/config/site"
import { Metadata } from "next"
import { HeroSection } from "@/components/sections/HeroSection"
import { StatsSection } from "@/components/sections/StatsSection"
import { WhyChooseUs } from "@/components/sections/WhyChooseUs"
import { ServicesPreview } from "@/components/sections/ServicesPreview"
import { OrthoExpertise } from "@/components/sections/OrthoExpertise"
import { SmileProcess } from "@/components/sections/SmileProcess"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
import { FAQSection } from "@/components/sections/FAQSection"
import { AppointmentCTA } from "@/components/sections/AppointmentCTA"
import { MapSection } from "@/components/sections/MapSection"

export const metadata: Metadata = {
  title: `Home | ${siteConfig.name}`,
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <HeroSection />
      <StatsSection />
      <WhyChooseUs />
      <ServicesPreview />
      <OrthoExpertise />
      <SmileProcess />
      <TestimonialsSection />
      <AppointmentCTA />
      <FAQSection />
      <MapSection />
    </main>
  )
}
