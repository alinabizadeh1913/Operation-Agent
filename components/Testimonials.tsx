"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

export default function Testimonials() {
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

  const testimonials = [
    {
      name: "محمد رضایی",
      position: "مدیر تولید",
      company: "گروه صنعتی پارس",
      content: "با استفاده از هوش‌آنالیز توانستیم بهره‌وری خطوط تولید را ۳۵٪ افزایش دهیم. پلتفرمی قدرتمند و کاربرپسند.",
      avatar: "/professional-man.jpg",
    },
    {
      name: "سارا احمدی",
      position: "مدیر فناوری اطلاعات",
      company: "صنایع شیمیایی البرز",
      content: "قابلیت پیش‌بینی خرابی تجهیزات به ما کمک کرد تا هزینه‌های تعمیرات را به‌طور چشمگیری کاهش دهیم.",
      avatar: "/professional-woman-diverse.png",
    },
    {
      name: "علی کریمی",
      position: "مدیر عامل",
      company: "کارخانجات فولاد کویر",
      content: "تیم پشتیبانی عالی و راهکارهای کاملاً متناسب با نیازهای صنعت ایران. بسیار راضی هستیم.",
      avatar: "/business-executive.png",
    },
  ]

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-balance mb-6 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              نظرات <span className="text-primary">مشتریان</span>
            </h2>
            <p
              className={`text-lg text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              تجربه مشتریان ما از استفاده از پلتفرم هوش‌آنالیز
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className={`border-border hover:border-primary/50 transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 2) * 150}ms` }}
              >
                <CardContent className="p-6">
                  {/* Quote Icon */}
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Quote className="w-5 h-5 text-primary" />
                  </div>

                  {/* Content */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">{testimonial.content}</p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-4 border-t border-border">
                    <img
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.position}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
