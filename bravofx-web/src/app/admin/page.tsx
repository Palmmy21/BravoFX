"use client";
import { useState } from "react";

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
    <main className="admin">
      <form onSubmit={handleSubmit}>
        <h1>ออกรหัสให้ลูกค้า</h1>
        <label>
          รหัสผ่านแอดมิน
          <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <label>
          ชื่อลูกค้า (A-Z, 0-9 ห้ามซ้ำกับคนอื่น)
          <input required minLength={3} maxLength={20} pattern="[A-Za-z0-9]+" placeholder="SOMCHAI01" className="upper" value={id} onChange={(e) => setId(e.target.value)} />
        </label>
        <label>
          อายุของรหัส
          <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
            <option value={7}>7 วัน (แนะนำ)</option>
            <option value={30}>30 วัน</option>
            <option value={0}>ไม่หมดอายุ</option>
          </select>
        </label>
        <button disabled={loading} className="flag-button">{loading ? "กำลังสร้าง" : "สร้างรหัส"}</button>
        {error && <p role="alert" className="form-error">{error}</p>}
        {code && (
          <div className="issued">
            <output>{code}</output>
            <button type="button" onClick={handleCopy} className="text-link">{copied ? "คัดลอกแล้ว" : "คัดลอกรหัส"}</button>
          </div>
        )}
      </form>
    </main>
  );
}
