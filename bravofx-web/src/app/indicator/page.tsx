"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CompassRose from "@/components/CompassRose";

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
    <main className="page-land">
      <Navbar />
      {unlocked ? (
        <section className="unlocked">
          <div className="unlocked-head">
            <h1>โค้ดของคุณพร้อมแล้ว</h1>
            <button type="button" onClick={handleCopy} className="flag-button">
              {copied ? "คัดลอกแล้ว" : "คัดลอกโค้ดทั้งหมด"}
            </button>
          </div>
          <ol className="install">
            <li>เปิดกราฟ 5m หรือ 15m บน <a href="https://www.tradingview.com/chart/" target="_blank" rel="noopener noreferrer">TradingView</a></li>
            <li>เปิด Pine Editor ลบโค้ดเดิม แล้ววางโค้ดนี้</li>
            <li>กด Save แล้วกด Add to chart</li>
          </ol>
          <figure>
            <figcaption>SweepSight.pine ออกให้ {unlocked.id}</figcaption>
            <pre tabIndex={0}><code>{unlocked.source}</code></pre>
          </figure>
        </section>
      ) : (
        <section className="redeem">
          <CompassRose />
          <form onSubmit={handleUnlock}>
            <h1><label htmlFor="code">กรอกรหัสรับโค้ด</label></h1>
            <p>รหัสที่เราส่งให้ใน LINE หลังชำระเงิน</p>
            <input
              id="code"
              required
              maxLength={100}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              placeholder="ชื่อ-วันหมดอายุ-รหัส"
              value={code}
              aria-describedby={error ? "code-error" : undefined}
              onChange={(e) => setCode(e.target.value)}
            />
            {error && <p role="alert" id="code-error" className="form-error">{error}</p>}
            <button disabled={loading} className="flag-button">{loading ? "กำลังตรวจสอบ" : "รับโค้ด"}</button>
            <p className="fine">ยังไม่มีรหัส <Link href="/#buy">ดูวิธีซื้อ</Link></p>
          </form>
        </section>
      )}
      <Footer />
    </main>
  );
}
