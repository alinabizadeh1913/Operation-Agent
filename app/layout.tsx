import type React from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const myFont = localFont({
  src: [
    {
      path: "./fonts/YekanRegular/YekanBakh-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/YekanBold/YekanBakh-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/YekanBlack/YekanBakh-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--my-font",
});

export const metadata: Metadata = {
  title: "هوش‌آنالیز - پلتفرم هوش مصنوعی تحلیل صنعتی",
  description:
    "پلتفرم پیشرفته تحلیل داده‌های صنعتی با هوش مصنوعی برای کسب‌وکارهای ایرانی",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={`${myFont.className} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
