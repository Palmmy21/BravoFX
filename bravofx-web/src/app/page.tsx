import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LayerChart from "@/components/LayerChart";
import LineButton from "@/components/LineButton";
import ReplayChart from "@/components/ReplayChart";
import { PRICE } from "@/lib/shop";

const CHECKS = [
  { text: "ราคาไม่ได้ยืนอยู่นอกกรอบ ปิดนอกกรอบไม่เกิน 1 แท่ง", pass: true },
  { text: "กวาดไม่ลึกเกินครึ่งหนึ่งของกรอบ", pass: true },
  { text: "แท่งที่เข้าปิดปฏิเสธแรง", pass: true },
  { text: "ไม่สวนเทรนด์ที่กำลังแรง", pass: false },
];

const FACTS = [
  ["ใช้กับอะไร", "TradingView ทุกแพลน รวมแพลนฟรี"],
  ["กราฟที่ใช้", "5m หรือ 15m คู่กับกรอบ 1H (ปรับกรอบเองได้)"],
  ["แบบเข้าเทรด", "CRT และ CRT + TBS 3 แบบ: Order Block, FVG, MSS"],
  ["ดูเทรนด์", "ตาราง Bias 4 ไทม์เฟรมในมุมกราฟ"],
  ["สิ่งที่ได้", "โค้ด Pine Script ตัวเต็ม วางใน Pine Editor ได้เลย"],
];

// ตัวเลขความลึกบนแผนที่ (ตกแต่ง)
const SOUNDINGS = [
  [42, 11, "4"], [47, 8, "12"], [54, 12, "26"],
  [37.5, 92, "3"], [44, 90, "9"], [53, 94, "26"], [64, 90, "44"], [74, 94, "58"], [85, 91, "71"], [94, 94, "80"],
] as const;

export default function Home() {
  return (
    <main>
      <section className="hero">
        <svg className="sea sea-wide" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
          <path className="deep" d="M0 0H760C700 90 770 150 720 250C680 340 610 380 640 480C672 590 760 600 742 710C730 790 650 820 690 900H0Z" />
          <path className="shallow" d="M0 0H668C612 84 676 160 628 248C588 330 530 372 556 474C584 586 662 612 640 706C622 790 560 826 590 900H0Z" />
          <path className="land" d="M0 0H588C540 70 596 150 560 226C532 290 470 350 486 462C500 570 582 600 566 690C552 772 480 820 506 900H0Z" />
        </svg>
        {SOUNDINGS.map(([left, top, depth]) => (
          <span key={`${left}-${top}`} className="sounding" style={{ left: `${left}%`, top: `${top}%` }} aria-hidden="true">{depth}</span>
        ))}
        <Navbar />
        <div className="hero-body">
          <div className="hero-copy">
            <h1><span>รอให้ราคากวาด</span> <span>แล้วค่อยเข้า</span></h1>
            <p>
              SweepSight คืออินดิเคเตอร์บน TradingView ที่ตีกรอบราคาให้ จับตอนราคากวาด High หรือ Low
              แล้วปักธงเมื่อแท่งปิดกลับเข้ากรอบ พร้อมจุด SL และ TP
            </p>
            <a href="#buy" className="flag-button">ซื้อ SweepSight</a>
          </div>
          <div className="hero-chart">
            <svg className="sea sea-tall" viewBox="0 0 400 600" preserveAspectRatio="none" aria-hidden="true">
              <path className="shallow" d="M0 26C40 40 70 4 120 16C180 30 210 54 270 34C320 18 350 4 400 24V600H0Z" />
              <path className="deep" d="M0 58C46 70 80 36 128 48C186 62 214 84 274 64C322 50 354 38 400 56V600H0Z" />
              <path className="open" d="M0 92C50 100 84 70 134 80C190 92 220 112 280 94C326 82 356 72 400 88V600H0Z" />
            </svg>
            <ReplayChart />
            <p className="note">วาดใหม่จากราคาจำลองเพื่อให้ดูวิธีทำงาน ไม่ใช่ผลเทรดจริง</p>
          </div>
        </div>
      </section>

      <section id="features" className="features">
        <div className="wrap">
          <h2>เปิดเฉพาะที่อยากเห็น</h2>
          <p className="lead">ลองกดเปิดปิดดูได้เลย ในตัวจริงก็เลือกได้แบบนี้จากหน้าตั้งค่า</p>
          <LayerChart />
        </div>
      </section>

      <section id="grade" className="grade">
        <div className="wrap">
          <div>
            <h2>ธง CRT มีเกรดกำกับ</h2>
            <p className="lead">อินดิเคเตอร์เช็ก 4 ข้อก่อนปักธง ผ่านครบได้ A+ ผ่าน 3 ข้อได้ A ถ้าต่ำกว่านั้นจะไม่ปักให้ ยกเว้นคุณปรับเกณฑ์ลงเอง</p>
          </div>
          <div className="scorecard">
            <p className="score">A<span>ธง SELL ในกราฟด้านบน ผ่าน 3 จาก 4 ข้อ</span></p>
            <ul>
              {CHECKS.map(({ text, pass }) => (
                <li key={text} className={pass ? "pass" : "miss"}>
                  <span>{text}</span>
                  <b>{pass ? "ผ่าน" : "ไม่ผ่าน"}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="facts">
        <div className="wrap">
          <div>
            <h2>ก่อนซื้อ ควรรู้</h2>
            <div className="caution">
              <h3>สิ่งที่ไม่มี</h3>
              <p>ไม่มีระบบแจ้งเตือนในตัว ไม่ส่งออเดอร์แทนคุณ และไม่ได้ชนะทุกไม้ คุณยังต้องตัดสินใจและคุมความเสี่ยงเอง</p>
            </div>
          </div>
          <dl>
            {FACTS.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="buy" className="buy">
        <div className="wrap">
          <div className="big-flag">
            <h2>SweepSight</h2>
            <p className="price">{PRICE ?? "ทักถามราคา"}</p>
            <p>โค้ด Pine Script ตัวเต็ม สำหรับ TradingView</p>
            <LineButton>ทัก LINE เพื่อซื้อ</LineButton>
          </div>
          <ol>
            <li><b>ทัก LINE แล้วโอนเงิน</b>แจ้งชื่อที่อยากใช้ในรหัส</li>
            <li><b>รับรหัสส่วนตัว</b>เราส่งให้ในแชต</li>
            <li><b><Link href="/indicator">กรอกรหัสรับโค้ด</Link></b>คัดลอกไปวางใน Pine Editor แล้วกด Add to chart</li>
          </ol>
        </div>
      </section>

      <section id="courses" className="courses">
        <div className="wrap">
          <h2>อยากอ่านกราฟเป็นด้วยตัวเอง</h2>
          <article>
            <h3>Full Course ICT + SMC</h3>
            <p>เนื้อหาขั้นสูงครบชุด เข้ากลุ่ม Private ตลอดชีพ พร้อม E-Book สรุป Setup และทุกอย่างใน Mini Course</p>
            <p className="course-price">990 บาท <s>4,590 บาท</s></p>
            <LineButton>สมัครทาง LINE</LineButton>
          </article>
          <article>
            <h3>Mini Course</h3>
            <p>พื้นฐานการเทรดและโครงสร้างราคา สำหรับคนเพิ่งเริ่ม</p>
            <p className="course-price">ฟรี</p>
            <Link href="/mini-course" className="text-link">ดู Mini Course</Link>
          </article>
        </div>
      </section>
      <Footer />
    </main>
  );
}
