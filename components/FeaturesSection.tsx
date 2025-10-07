"use client"

import { useEffect, useRef, useState } from "react"
import { BarChart3, Database, LineChart, Settings, Bell, Lock } from "lucide-react"

export default function FeaturesSection() {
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
      icon: BarChart3,
      title: "تحلیل داده‌های پیچیده",
      description: "تحلیل و پردازش حجم عظیمی از داده‌های صنعتی با دقت بالا",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: LineChart,
      title: "پیش‌بینی روندها",
      description: "شناسایی الگوها و پیش‌بینی روندهای آینده با الگوریتم‌های ML",
      color: "from-blue-500 to-indigo-500",
    },
    {
      icon: Database,
      title: "یکپارچه‌سازی داده",
      description: "اتصال به منابع مختلف داده و یکپارچه‌سازی اطلاعات",
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: Settings,
      title: "بهینه‌سازی فرآیند",
      description: "شناسایی نقاط ضعف و ارائه راهکارهای بهینه‌سازی",
      color: "from-cyan-500 to-teal-500",
    },
    {
      icon: Bell,
      title: "هشدار هوشمند",
      description: "اعلان‌های لحظه‌ای برای رویدادهای مهم و ناهنجاری‌ها",
      color: "from-teal-500 to-emerald-500",
    },
    {
      icon: Lock,
      title: "امنیت داده",
      description: "رمزنگاری پیشرفته و حفاظت کامل از اطلاعات حساس",
      color: "from-blue-500 to-cyan-500",
    },
  ]

  return (
    <section id="features" ref={sectionRef} className="py-20 lg:py-32 relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 gradient-radial opacity-50" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-[#323232] text-balance mb-6 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              قابلیت‌های <span className="text-[#323232]">پیشرفته</span>
            </h2>
            <p
              className={`text-lg text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              ابزارهای قدرتمند برای تحلیل، پیش‌بینی و بهینه‌سازی عملکرد صنعتی شما
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group p-6 rounded-2xl bg-card border border-black/80 hover:border-primary/50 transition-all duration-500 hover:shadow-lg hover:shadow-primary/10 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
