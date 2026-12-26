"use client";
import { useState } from "react";
import { Check, Copy, KeyRound } from "lucide-react";

const inputClass =
  "w-full px-4 py-3 rounded-xl bg-[#070b14] border border-brand-silver/20 text-white focus:outline-none focus:border-brand-primary";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [id, setId] = useState("");
  const [days, setDays] = useState(7);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setCode("");
    setCopied(false);
    try {
      const response = await fetch("/api/admin/issue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, id, days }),
      });
      const data = await response.json();
      if (response.ok) setCode(data.code);
      else setError(data.error);
    } catch {
      setError("เชื่อมต่อไม่ได้ กรุณาลองใหม่");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-brand-bg text-brand-white">
      <div className="w-full max-w-md bg-brand-card border border-brand-silver/10 rounded-3xl p-8">
        <h1 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <KeyRound className="text-brand-primary" /> ออกรหัสให้ลูกค้า
        </h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="block text-sm text-brand-silver mb-2">รหัสผ่านแอดมิน</span>
            <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
          </label>
          <label className="block">
            <span className="block text-sm text-brand-silver mb-2">ชื่อลูกค้า (A-Z, 0-9 ห้ามซ้ำกับคนอื่น)</span>
            <input required minLength={3} maxLength={20} pattern="[A-Za-z0-9]+" placeholder="SOMCHAI01" value={id} onChange={(e) => setId(e.target.value)} className={`${inputClass} uppercase placeholder:text-brand-silver/40`} />
          </label>
          <label className="block">
            <span className="block text-sm text-brand-silver mb-2">อายุของรหัส</span>
            <select value={days} onChange={(e) => setDays(Number(e.target.value))} className={inputClass}>
              <option value={7}>7 วัน (แนะนำ)</option>
              <option value={30}>30 วัน</option>
              <option value={0}>ไม่หมดอายุ</option>
            </select>
          </label>
          <button disabled={loading} className="w-full py-3 rounded-xl bg-brand-primary font-bold hover:bg-brand-primary-hover transition-colors disabled:opacity-50">
            {loading ? "กำลังสร้าง..." : "สร้างรหัส"}
          </button>
        </form>
        {error && <p role="alert" className="mt-5 text-red-400 text-sm">{error}</p>}
        {code && (
          <div className="mt-6 p-4 rounded-xl bg-[#070b14] border border-brand-primary/40">
            <p className="font-mono break-all mb-3">{code}</p>
            <button onClick={handleCopy} className="flex items-center gap-2 text-sm text-blue-400">
              {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "คัดลอกแล้ว" : "คัดลอกรหัส"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
