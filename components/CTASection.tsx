"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Mail, Phone } from "lucide-react"

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="py-20 lg:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA Card */}
          <div
            className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-primary/20 border border-primary/30 p-8 lg:p-16 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 gradient-mesh opacity-30" />

            {/* Content */}
            <div className="relative z-10 text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance mb-6">آماده شروع هستید؟</h2>
              <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto mb-10 leading-relaxed">
                همین امروز با تیم ما تماس بگیرید و تحولی بزرگ در کسب‌وکار خود ایجاد کنید
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group">
                  درخواست دمو رایگان
                  <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10 bg-transparent">
                  مشاوره رایگان
                </Button>
              </div>

              {/* Contact Info */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>info@hooshanaliz.ir</span>
                </div>
                <div className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground" />
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>۰۲۱-۱۲۳۴۵۶۷۸</span>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div
            className={`mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {[
              { label: "پشتیبانی ۲۴/۷", value: "فارسی" },
              { label: "نصب رایگان", value: "بدون هزینه" },
              { label: "آموزش کامل", value: "تضمین شده" },
              { label: "امنیت بالا", value: "ISO 27001" },
            ].map((item, index) => (
              <div key={index} className="text-center p-4 rounded-xl bg-card border border-border">
                <div className="text-sm font-semibold text-primary mb-1">{item.value}</div>
                <div className="text-xs text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
