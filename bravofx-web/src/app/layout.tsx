import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BravoFx - เทรดอย่างรายใหญ่ ทำกำไรอย่างยั่งยืน ด้วย ICT & SMC",
  description: "เรียนเทรดอย่างเป็นระบบไปกับ BravoFx รับฟรี Mini Course และ Indicator สุดพิเศษ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${inter.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}
