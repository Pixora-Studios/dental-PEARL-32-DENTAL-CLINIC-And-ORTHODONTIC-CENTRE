import { siteConfig } from "@/config/site"
import { AppointmentCTA } from "@/components/sections/AppointmentCTA"
import { Card, CardContent } from "@/components/ui/card"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: `Testimonials | ${siteConfig.name}`,
}

const testimonials = [
  {
    name: "P. Kumar",
    text: "Affordable treatment and excellent care. Highly satisfied with the results and the professionalism of the staff.",
    rating: 5,
  },
  {
    name: "Tryst D.",
    text: "Professional service and a very comfortable experience throughout. The clinic is very clean and modern.",
    rating: 5,
  },
  {
    name: "Sushree S.",
    text: "Friendly staff and truly quality dental treatment. I've recommended PEARL 32 to all my family members.",
    rating: 5,
  },
  {
    name: "R. Mohanty",
    text: "Got my braces treatment done here. The orthodontist is an expert and guided me through every step perfectly.",
    rating: 5,
  },
  {
    name: "Amit B.",
    text: "The root canal treatment was completely painless. I was very impressed with the advanced equipment used.",
    rating: 5,
  },
  {
    name: "Deepak S.",
    text: "Best teeth cleaning experience. They were very thorough and provided great advice for my daily oral care.",
    rating: 5,
  }
]

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen pt-20">
      <section className="py-24 bg-gradient-to-br from-white to-sky-50">
        <div className="container px-4 mx-auto text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-extrabold text-text-main">Patient Stories</h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Read what our patients have to say about their experience at PEARL 32.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <Card key={i} className="rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group hover:border-primary/20 transition-all">
                <CardContent className="p-10 space-y-6">
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <span key={i} className="text-amber-400 text-xl">★</span>
                    ))}
                  </div>
                  <div className="relative">
                    <svg className="w-10 h-10 absolute -top-4 -left-4 text-primary/5 group-hover:text-primary/10 transition-colors" fill="currentColor" viewBox="0 0 32 32">
                      <path d="M10 8v8h6v12h-8v-12h-4v-8h6zm12 0v8h6v12h-8v-12h-4v-8h6z" />
                    </svg>
                    <p className="text-text-main italic leading-relaxed font-medium relative z-10">&quot;{t.text}&quot;</p>
                  </div>
                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-text-main">{t.name}</p>
                      <span className="inline-block px-2 py-0.5 bg-secondary/10 text-secondary text-[10px] font-bold uppercase tracking-widest rounded-full mt-1">
                        Verified Patient
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </main>
  )
}
