"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    q: "What services does PEARL 32 offer?",
    a: "We offer comprehensive dental care including routine consultations, cleaning, root canals, extractions, crowns, bridges, and advanced orthodontic treatments like braces and clear aligners."
  },
  {
    q: "Do you provide braces and aligner treatments?",
    a: "Yes, we are specialists in orthodontic care. We offer metal braces, ceramic braces, and modern clear aligners for both children and adults."
  },
  {
    q: "Is the clinic open on weekends?",
    a: "Yes, we are open Monday through Saturday from 9:00 AM to 8:00 PM to accommodate your busy schedule."
  },
  {
    q: "How do I book an appointment?",
    a: "You can book an appointment through our website's appointment form, by calling us directly at +91 7008361479, or via WhatsApp."
  },
  {
    q: "Are dental treatments painful?",
    a: "We use modern anesthesia and gentle techniques to ensure that our treatments are as pain-free and comfortable as possible."
  },
  {
    q: "Do you treat children?",
    a: "Absolutely! We provide pediatric dentistry services tailored to the specific needs and comfort of children."
  }
]

export function FAQSection() {
  return (
    <section className="py-24 bg-surface">
      <div className="container px-4 mx-auto max-w-3xl">
        <h2 className="text-4xl font-extrabold text-text-main text-center mb-16">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-white rounded-xl border border-slate-100 px-6">
              <AccordionTrigger className="text-left font-bold text-lg text-text-main hover:no-underline py-6">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-text-muted text-base pb-6 leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
