import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai_Looped, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const display = Noto_Sans_Thai({ subsets: ["thai", "latin"], axes: ["wdth"], variable: "--font-display" });
const text = IBM_Plex_Sans_Thai_Looped({ subsets: ["thai", "latin"], weight: ["400", "600"], variable: "--font-text" });

export const metadata: Metadata = {
  title: "SweepSight อินดิเคเตอร์ CRT สำหรับ TradingView - BravoFx",
  description: "ตีกรอบราคา จับจังหวะกวาด High/Low แล้วปักธงเมื่อแท่งปิดกลับเข้ากรอบ พร้อมจุด SL และ TP",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${display.variable} ${text.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
