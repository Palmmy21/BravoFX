import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LineButton from "@/components/LineButton";

export const metadata: Metadata = { title: "Mini Course ฟรี - BravoFx" };

const LESSONS = [
  ["พื้นฐานการเทรดที่ถูกต้อง", "ปูความเข้าใจเรื่องโครงสร้างราคาเบื้องต้น สไตล์รายใหญ่"],
  ["แจกฟรี Indicator Code", "เครื่องมือช่วยวิเคราะห์จุดเข้าซื้อ-ขาย ที่เราเขียนขึ้นมาโดยเฉพาะ"],
  ["วิดีโอสอนการตั้งค่า", "สอนการติดตั้งและใช้งาน Indicator แบบจับมือทำทีละขั้นตอน"],
];

export default function MiniCoursePage() {
  return (
    <main className="page-land">
      <Navbar />
      <section className="mini">
        <div>
          <h1>Mini Course ฟรี</h1>
          <p className="lead">เริ่มเทรดอย่างมีแบบแผน ไม่ต้องลองผิดลองถูกเอง</p>
          <LineButton>ทัก LINE เพื่อรับฟรี</LineButton>
          <p className="fine">เฉพาะผู้ที่แอด LINE ของ BravoFx</p>
        </div>
        <dl>
          {LESSONS.map(([title, text]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Footer />
    </main>
  );
}
