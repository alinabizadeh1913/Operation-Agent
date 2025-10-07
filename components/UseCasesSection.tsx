"use client"

import { useEffect, useRef, useState } from "react"
import { Factory, Gauge, Wrench } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function UseCasesSection() {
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

  const useCases = [
    {
      icon: Factory,
      title: "بهینه‌سازی تولید",
      description: "افزایش بهره‌وری خطوط تولید با تحلیل داده‌های لحظه‌ای و شناسایی گلوگاه‌ها",
      benefits: ["کاهش ۳۰٪ زمان توقف", "افزایش ۲۵٪ بهره‌وری", "کاهش ۴۰٪ ضایعات"],
      gradient: "from-cyan-500/20 to-blue-500/20",
    },
    {
      icon: Gauge,
      title: "نگهداری پیش‌بینانه",
      description: "پیش‌بینی خرابی تجهیزات قبل از وقوع و برنامه‌ریزی تعمیرات به‌موقع",
      benefits: ["کاهش ۵۰٪ هزینه تعمیرات", "افزایش عمر تجهیزات", "کاهش توقفات اضطراری"],
      gradient: "from-blue-500/20 to-indigo-500/20",
    },
    {
      icon: Wrench,
      title: "کنترل کیفیت هوشمند",
      description: "شناسایی خودکار نقص‌ها و ناهنجاری‌ها با دقت بالا و سرعت بیشتر",
      benefits: ["دقت ۹۸٪ در تشخیص", "کاهش ۶۰٪ محصولات معیوب", "افزایش رضایت مشتری"],
      gradient: "from-indigo-500/20 to-purple-500/20",
    },
  ]

  return (
    <section id="use-cases" ref={sectionRef} className="py-20 lg:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-balance text-[#323232] mb-6 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              کاربردهای <span className="text-[#323232]">واقعی</span>
            </h2>
            <p
              className={`text-lg text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              راهکارهای هوش‌آنالیز در صنایع مختلف ایران
            </p>
          </div>

          {/* Use Cases Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <Card
                key={index}
                className={`group border-black/80 hover:border-primary/50 transition-all duration-500 overflow-hidden ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 2) * 150}ms` }}
              >
                <CardContent className="p-0">
                  {/* Icon Header */}
                  <div className={`p-8 bg-gradient-to-br ${useCase.gradient} border-b border-border`}>
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                      <useCase.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {useCase.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{useCase.description}</p>

                    {/* Benefits */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-primary mb-3">مزایا:</h4>
                      {useCase.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </div>
                      ))}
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
