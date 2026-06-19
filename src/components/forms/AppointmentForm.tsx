"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { siteConfig } from "@/config/site"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"

const schema = z.object({
  patientName: z.string().min(2, "Name must be at least 2 characters"),
  patientPhone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  date: z.string().min(1, "Please select a preferred date"),
  time: z.string().min(1, "Please select a preferred time"),
  reason: z.string().min(5, "Please describe your treatment need"),
  notes: z.string().optional(),
})

type FormData = z.infer<typeof schema>

const services = [
  "Dental Consultation",
  "Teeth Cleaning & Scaling",
  "Dental Fillings",
  "Root Canal Treatment",
  "Tooth Extraction",
  "Dental Crowns",
  "Dental Bridges",
  "Teeth Whitening",
  "Smile Design",
  "Braces Treatment",
  "Orthodontic Care",
  "Preventive Dentistry",
  "Pediatric Dentistry",
  "Cosmetic Dentistry",
  "Dental X-rays",
]

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "04:00 PM", "04:30 PM",
  "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM",
]

export function AppointmentForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setStatus("loading")
    try {
      const res = await fetch(`${siteConfig.backendUrl}/api/trigger-appointment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiSecret: siteConfig.apiSecret,
          clinicName: siteConfig.name,
          doctorEmail: siteConfig.email,
          patientName: data.patientName,
          patientPhone: data.patientPhone,
          date: data.date,
          time: data.time,
          reason: data.reason,
        }),
      })

      if (!res.ok) throw new Error("Failed")
      setStatus("success")
    } catch (error) {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <Card className="bg-emerald-50 border-emerald-200">
        <CardContent className="pt-6 text-center space-y-4">
          <div className="text-emerald-600 text-5xl">✓</div>
          <h3 className="text-2xl font-bold text-emerald-900">Appointment Requested</h3>
          <p className="text-emerald-700">
            Your appointment request has been submitted successfully. Our team will contact you shortly.
          </p>
          <Button onClick={() => setStatus("idle")} className="bg-emerald-600 hover:bg-emerald-700">
            Book Another Appointment
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="patientName">Patient Name*</Label>
          <Input id="patientName" {...register("patientName")} placeholder="John Doe" />
          {errors.patientName && <p className="text-red-500 text-sm">{errors.patientName.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="patientPhone">Phone Number*</Label>
          <Input id="patientPhone" {...register("patientPhone")} placeholder="9876543210" />
          {errors.patientPhone && <p className="text-red-500 text-sm">{errors.patientPhone.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" {...register("email")} placeholder="john@example.com" />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="date">Preferred Date*</Label>
          <Input
            id="date"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            {...register("date")}
          />
          {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="time">Preferred Time*</Label>
          <Select onValueChange={(v) => setValue("time", v)}>
            <SelectTrigger>
              <SelectValue placeholder="Select Time Slot" />
            </SelectTrigger>
            <SelectContent>
              {timeSlots.map((slot) => (
                <SelectItem key={slot} value={slot}>{slot}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.time && <p className="text-red-500 text-sm">{errors.time.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="reason">Treatment Required*</Label>
          <Select onValueChange={(v) => setValue("reason", v)}>
            <SelectTrigger>
              <SelectValue placeholder="Select Service" />
            </SelectTrigger>
            <SelectContent>
              {services.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.reason && <p className="text-red-500 text-sm">{errors.reason.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Additional Notes</Label>
        <Textarea id="notes" {...register("notes")} placeholder="Any specific concerns or details..." />
      </div>

      {status === "error" && (
        <p className="text-red-500 text-center font-medium">
          Unable to submit your appointment request. Please try again later or call us directly.
        </p>
      )}

      <Button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-primary hover:bg-primary-dark text-white h-12 text-lg font-semibold"
      >
        {status === "loading" ? "Submitting..." : "Book Appointment Now"}
      </Button>
    </form>
  )
}
