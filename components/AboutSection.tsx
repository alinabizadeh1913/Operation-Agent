"use client"

import { useEffect, useRef, useState } from "react"
import { Brain, TrendingUp, Shield, Zap } from "lucide-react"

export default function AboutSection() {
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

  const features = [
    {
      icon: Brain,
      title: "هوش مصنوعی پیشرفته",
      description: "الگوریتم‌های یادگیری ماشین برای تحلیل دقیق داده‌ها",
    },
    {
      icon: TrendingUp,
      title: "پیش‌بینی هوشمند",
      description: "پیش‌بینی روندها و مشکلات قبل از وقوع",
    },
    {
      icon: Shield,
      title: "امنیت بالا",
      description: "حفاظت کامل از داده‌های حساس صنعتی شما",
    },
    {
      icon: Zap,
      title: "عملکرد سریع",
      description: "تحلیل لحظه‌ای و گزارش‌دهی آنی",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-20 lg:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-balance text-[#323232] mb-6 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              چرا <span className="text-[#323232]">هوش‌آنالیز</span>؟
            </h2>
            <p
              className={`text-lg text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              ما با ترکیب تخصص صنعتی و فناوری‌های نوین هوش مصنوعی، راهکارهای هوشمندی را برای بهینه‌سازی فرآیندهای صنعتی در
              ایران ارائه می‌دهیم
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group p-8 rounded-2xl bg-card border border-black/80 hover:border-primary/50 transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mission Statement */}
          <div
            className={`mt-16 p-8 lg:p-12 rounded-2xl bg-gradient-to-br from-primary/10 via-accent/5 to-transparent border border-black/80 transition-all duration-700 delay-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h3 className="text-2xl font-bold mb-4 text-center">ماموریت ما</h3>
            <p className="text-lg text-muted-foreground text-center text-balance max-w-3xl mx-auto leading-relaxed">
              توانمندسازی صنایع ایرانی با ارائه راهکارهای هوش مصنوعی پیشرفته برای تحلیل داده‌ها، بهینه‌سازی فرآیندها و
              افزایش رقابت‌پذیری در بازارهای جهانی
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
