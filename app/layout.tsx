import type { Metadata } from "next";

import "@fontsource-variable/vazirmatn";
import "./globals.css";

import CopyrightFooter from "@/components/ui/CopyrightFooter";

export const metadata: Metadata = {
  title: "ماموریت  زمین | آزمایشگاه مجازی علوم ششم",
  description:
    "سفری سه‌بعدی و تعاملی به اعماق زمین؛ تجربه‌ای علمی برای دانش‌آموزان پایه ششم ابتدایی.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="font-sans antialiased min-h-screen">{children}</body>
    </html>
  );
}
