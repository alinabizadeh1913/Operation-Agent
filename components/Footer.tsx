import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const footerLinks = {
    محصول: ["قابلیت‌ها", "قیمت‌گذاری", "مستندات", "API"],
    شرکت: ["درباره ما", "تیم ما", "فرصت‌های شغلی", "تماس با ما"],
    منابع: ["وبلاگ", "راهنما", "پشتیبانی", "سوالات متداول"],
    قانونی: ["حریم خصوصی", "شرایط استفاده", "امنیت", "کوکی‌ها"],
  };

  const socialLinks = [
    { icon: Twitter, href: "#", label: "توییتر" },
    { icon: Linkedin, href: "#", label: "لینکدین" },
    { icon: Instagram, href: "#", label: "اینستاگرام" },
    { icon: Facebook, href: "#", label: "فیسبوک" },
  ];

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-[50px] h-[50px] flex items-center justify-center relative">
                <Image src={"/logo.png"} alt="logo" fill objectFit="contain" />
              </div>
              <span className="text-xl font-bold text-transparent">
                هوش‌آنالیز
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed max-w-xs">
              پلتفرم پیشرفته تحلیل داده‌های صنعتی با هوش مصنوعی برای کسب‌وکارهای
              ایرانی
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-muted hover:bg-primary/20 flex items-center justify-center transition-colors group"
                >
                  <social.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} هوش‌آنالیز. تمامی حقوق محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
}
