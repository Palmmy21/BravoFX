"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Copy, Check, Terminal, ExternalLink } from "lucide-react";

export default function IndicatorPage() {
  const [copied, setCopied] = useState(false);

  // คุณสามารถนำโค้ด TradingView Pine Script ของจริงมาใส่แทนที่ข้อความนี้ได้เลยครับ
  const pineScriptCode = `//@version=5
indicator("BravoFx SMC & ICT Concepts", overlay=true, max_boxes_count=500, max_lines_count=500)

// ---------------------------------------------------------------------------------------------------------------------
// 1. Settings
// ---------------------------------------------------------------------------------------------------------------------
showBOS = input.bool(true, "Show BOS / CHoCH", group="Market Structure")
showFVG = input.bool(true, "Show Fair Value Gaps (FVG)", group="Liquidity Concepts")
showOB  = input.bool(true, "Show Order Blocks", group="Supply & Demand")

// [นี่คือพื้นที่สำหรับวางโค้ด Indicator ของคุณ]
// นำโค้ด Pine Script มาวางแทนที่ตรงนี้ได้เลย

plot(close, title="Price", color=color.new(color.blue, 0))
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(pineScriptCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-brand-bg text-brand-white flex flex-col">
      <Navbar />
      
      <section className="flex-1 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-50"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block py-1 px-4 rounded-full bg-brand-silver/10 text-brand-silver text-sm font-medium mb-6">
                Premium Tool
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
                โค้ดอินดิเคเตอร์ <span className="text-gradient-blue">TradingView</span>
              </h1>
              <p className="text-lg text-brand-silver max-w-2xl mx-auto">
                คัดลอกโค้ดด้านล่างนี้ไปวางใน Pine Editor บน TradingView เพื่อใช้งานระบบ BravoFx ได้ทันที
              </p>
            </div>

            <div className="bg-brand-card border border-brand-silver/10 rounded-3xl overflow-hidden shadow-2xl relative mb-12">
              <div className="flex items-center justify-between px-6 py-4 bg-[#0a0f1c] border-b border-brand-silver/10">
                <div className="flex items-center gap-2">
                  <Terminal size={18} className="text-brand-silver" />
                  <span className="font-mono text-sm text-brand-silver">BravoFx_Indicator.pine</span>
                </div>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-primary/20 text-brand-primary hover:bg-brand-primary/30 transition-colors text-sm font-medium"
                >
                  {copied ? (
                    <>
                      <Check size={16} />
                      คัดลอกแล้ว
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      คัดลอกโค้ด
                    </>
                  )}
                </button>
              </div>
              <div className="p-6 overflow-x-auto bg-[#070b14]">
                <pre className="font-mono text-sm text-brand-silver whitespace-pre-wrap">
                  <code>{pineScriptCode}</code>
                </pre>
              </div>
            </div>

            {/* Instructions */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-brand-card/50 border border-brand-silver/10 rounded-2xl p-6 hover:border-brand-primary/30 transition-colors">
                <div className="w-10 h-10 rounded-full bg-brand-primary/20 text-brand-primary flex items-center justify-center font-bold mb-4">1</div>
                <h3 className="font-bold text-lg mb-2">เปิด TradingView</h3>
                <p className="text-brand-silver text-sm">ล็อกอินเข้าสู่ TradingView ของคุณ และเปิดกราฟคู่เงินใดก็ได้ที่คุณต้องการเทรด</p>
              </div>
              <div className="bg-brand-card/50 border border-brand-silver/10 rounded-2xl p-6 hover:border-brand-primary/30 transition-colors">
                <div className="w-10 h-10 rounded-full bg-brand-primary/20 text-brand-primary flex items-center justify-center font-bold mb-4">2</div>
                <h3 className="font-bold text-lg mb-2">เปิด Pine Editor</h3>
                <p className="text-brand-silver text-sm">คลิกที่แถบ "Pine Editor" ด้านล่างของหน้าจอกราฟ ลบโค้ดเดิมออกให้หมด แล้ววางโค้ดที่คัดลอกมา</p>
              </div>
              <div className="bg-brand-card/50 border border-brand-silver/10 rounded-2xl p-6 hover:border-brand-primary/30 transition-colors">
                <div className="w-10 h-10 rounded-full bg-brand-primary/20 text-brand-primary flex items-center justify-center font-bold mb-4">3</div>
                <h3 className="font-bold text-lg mb-2">เพิ่มลงในกราฟ</h3>
                <p className="text-brand-silver text-sm">คลิกปุ่ม "Save" และ "Add to Chart" ที่มุมขวาบนของ Pine Editor เพื่อเปิดใช้งาน</p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <a href="https://www.tradingview.com/chart/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-brand-primary hover:text-brand-primary-hover transition-colors font-medium">
                เปิดหน้ากราฟ TradingView <ExternalLink size={16} />
              </a>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
