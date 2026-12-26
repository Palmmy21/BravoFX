import { LINE_URL } from "@/lib/shop";

/** ปุ่มทัก LINE · ถ้ายังไม่ได้ใส่ลิงก์ใน shop.ts จะบอกตรงๆ แทนการมีปุ่มที่กดแล้วไม่ไปไหน */
export default function LineButton({ children }: { children: React.ReactNode }) {
  if (!LINE_URL) return <p className="line-soon">กำลังเปิดช่องทาง LINE เร็วๆ นี้</p>;
  return (
    <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="line-button">
      {children}
    </a>
  );
}
