import { siteConfig } from "@/config/site"
import { AppointmentForm } from "@/components/forms/AppointmentForm"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: `Book Appointment | ${siteConfig.name}`,
}

export default function AppointmentPage() {
  return (
    <main className="min-h-screen pt-20">
      <section className="py-24 bg-gradient-to-br from-white to-sky-50">
        <div className="container px-4 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-extrabold text-text-main tracking-tight">
                Book Your <span className="text-primary">Appointment</span>
              </h1>
              <p className="text-xl text-text-muted leading-relaxed">
                Take the first step towards your perfect smile. Fill out the form, and our team will get back to you to confirm your slot.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-text-muted font-bold uppercase tracking-wider">Clinic Hours</p>
                  <p className="text-lg font-bold text-text-main">{siteConfig.hours}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-text-muted font-bold uppercase tracking-wider">Direct Call</p>
                  <a href={`tel:${siteConfig.phone}`} className="text-lg font-bold text-text-main hover:text-primary transition-colors">
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-primary" />
            <AppointmentForm />
          </div>
        </div>
      </section>
    </main>
  )
}
