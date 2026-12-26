"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Copy, Check, Terminal, ExternalLink, Lock } from "lucide-react";

export default function IndicatorPage() {
  const [code, setCode] = useState("");
  const [unlocked, setUnlocked] = useState<{ id: string; source: string } | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleUnlock = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await response.json();
      if (response.ok) setUnlocked(data);
      else setError(data.error);
    } catch {
      setError("เชื่อมต่อไม่ได้ กรุณาลองใหม่");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!unlocked) return;
    await navigator.clipboard.writeText(unlocked.source);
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
                กรอกรหัสที่ได้รับหลังชำระเงิน เพื่อรับโค้ดไปวางใน Pine Editor บน TradingView
              </p>
            </div>

            {unlocked ? (
              <div className="bg-brand-card border border-brand-silver/10 rounded-3xl overflow-hidden shadow-2xl relative mb-12">
                <div className="flex items-center justify-between px-6 py-4 bg-[#0a0f1c] border-b border-brand-silver/10">
                  <div className="flex items-center gap-2">
                    <Terminal size={18} className="text-brand-silver" />
                    <span className="font-mono text-sm text-brand-silver">SweepSight.pine · {unlocked.id}</span>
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
                <div className="p-6 overflow-auto max-h-[60vh] bg-[#070b14]">
                  <pre className="font-mono text-sm text-brand-silver whitespace-pre-wrap">
                    <code>{unlocked.source}</code>
                  </pre>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleUnlock}
                className="bg-brand-card border border-brand-silver/10 rounded-3xl p-8 md:p-12 shadow-2xl mb-12 text-center"
              >
                <Lock size={36} className="mx-auto mb-4 text-brand-primary" />
                <label htmlFor="code" className="block text-xl font-bold mb-6">กรอกรหัสเพื่อรับโค้ด</label>
                <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
                  <input
                    id="code"
                    required
                    maxLength={100}
                    autoComplete="off"
                    placeholder="XXXXXX-XXXXXX-XXXXXXXXXXXX"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="flex-1 min-w-0 px-4 py-3 rounded-xl bg-[#070b14] border border-brand-silver/20 font-mono text-sm uppercase placeholder:text-brand-silver/40 focus:outline-none focus:border-brand-primary"
                  />
                  <button
                    disabled={loading}
                    className="px-8 py-3 rounded-xl bg-brand-primary font-bold hover:bg-brand-primary-hover transition-colors disabled:opacity-50"
                  >
                    {loading ? "กำลังตรวจสอบ..." : "ปลดล็อก"}
                  </button>
                </div>
                {error && <p role="alert" className="mt-4 text-red-400 text-sm">{error}</p>}
                <p className="mt-6 text-brand-silver text-sm">ยังไม่มีรหัส? ทัก LINE ด้านล่างเพื่อสั่งซื้อ</p>
              </form>
            )}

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
                <p className="text-brand-silver text-sm">คลิกที่แถบ &ldquo;Pine Editor&rdquo; ด้านล่างของหน้าจอกราฟ ลบโค้ดเดิมออกให้หมด แล้ววางโค้ดที่คัดลอกมา</p>
              </div>
              <div className="bg-brand-card/50 border border-brand-silver/10 rounded-2xl p-6 hover:border-brand-primary/30 transition-colors">
                <div className="w-10 h-10 rounded-full bg-brand-primary/20 text-brand-primary flex items-center justify-center font-bold mb-4">3</div>
                <h3 className="font-bold text-lg mb-2">เพิ่มลงในกราฟ</h3>
                <p className="text-brand-silver text-sm">คลิกปุ่ม &ldquo;Save&rdquo; และ &ldquo;Add to Chart&rdquo; ที่มุมขวาบนของ Pine Editor เพื่อเปิดใช้งาน</p>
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
