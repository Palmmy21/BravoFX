import Image from "next/image";
import Link from "next/link";
import { LINE_URL } from "@/lib/shop";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Image src="/logo-light.png" alt="BravoFx" width={99} height={120} />
        <nav aria-label="เมนูท้ายหน้า">
          <Link href="/#features">ในกราฟมีอะไร</Link>
          <Link href="/#buy">ซื้อ SweepSight</Link>
          <Link href="/indicator">กรอกรหัสรับโค้ด</Link>
          <Link href="/mini-course">Mini Course</Link>
          {LINE_URL && <a href={LINE_URL}>ทัก LINE</a>}
        </nav>
        <p>
          การเทรดมีความเสี่ยง อาจขาดทุนทั้งหมดหรือบางส่วน SweepSight เป็นเครื่องมือช่วยอ่านกราฟ ไม่ใช่คำแนะนำการลงทุน
          และไม่รับประกันผลกำไร BravoFx ไม่มีส่วนเกี่ยวข้องกับ TradingView
        </p>
      </div>
    </footer>
  );
}
