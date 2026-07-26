"use client";
import { motion } from "framer-motion";
import { Check, Star, BookOpen, Users, Code } from "lucide-react";

export default function ProductsSection() {
  return (
    <section id="courses" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">เลือกระบบที่เหมาะกับคุณ</h2>
          <p className="text-brand-silver max-w-2xl mx-auto">
            ไม่ว่าคุณจะเป็นมือใหม่หรือมีประสบการณ์ เรามีคอร์สและเครื่องมือที่จะช่วยให้คุณไปถึงเป้าหมายได้เร็วขึ้น
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Mini Course (Free) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-brand-card border border-brand-silver/10 rounded-3xl p-8 flex flex-col hover:border-brand-primary/30 transition-colors"
          >
            <div className="mb-8">
              <span className="bg-brand-silver/10 text-brand-silver px-4 py-1.5 rounded-full text-sm font-medium">Starter</span>
              <h3 className="text-2xl font-bold mt-4 mb-2">Mini Course + Indicator</h3>
              <p className="text-brand-silver">ปูพื้นฐานการเทรด พร้อมรับอินดิเคเตอร์ไปใช้งานฟรี</p>
              <div className="mt-4 text-4xl font-bold">Free</div>
            </div>

            <div className="space-y-4 flex-grow mb-8">
              <div className="flex items-center gap-3">
                <Check className="text-brand-primary h-5 w-5 shrink-0" />
                <span className="text-brand-silver">พื้นฐานการเทรดที่ถูกต้อง</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="text-brand-primary h-5 w-5 shrink-0" />
                <span className="text-brand-silver">แจกฟรี Indicator Code สำหรับใช้งาน</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="text-brand-primary h-5 w-5 shrink-0" />
                <span className="text-brand-silver">วิดีโอสอนการตั้งค่า Indicator เบื้องต้น</span>
              </div>
            </div>

            <a
              href="/mini-course"
              className="w-full py-4 rounded-xl bg-brand-silver/10 text-white font-bold text-center hover:bg-brand-silver/20 transition-colors block"
            >
              รับสิทธิ์ใช้งานฟรี
            </a>
          </motion.div>

          {/* Full Course (Paid) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-b from-brand-card to-[#0c1424] border border-brand-primary/50 rounded-3xl p-8 flex flex-col relative glow-blue transform md:-translate-y-4"
          >
            <div className="absolute top-0 right-8 transform -translate-y-1/2">
              <span className="bg-gradient-to-r from-blue-500 to-brand-primary text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                Best Value
              </span>
            </div>

            <div className="mb-8">
              <span className="bg-brand-primary/20 text-brand-primary px-4 py-1.5 rounded-full text-sm font-medium">Pro</span>
              <h3 className="text-2xl font-bold mt-4 mb-2">Full Course (ICT + SMC)</h3>
              <p className="text-brand-silver">เจาะลึกระบบเทรดขั้นสูง พร้อมเข้ากลุ่ม Private รับคำปรึกษาตลอดชีพ</p>
              <div className="mt-4 flex items-end gap-3">
                <div className="text-5xl font-bold text-white">990฿</div>
                <div className="text-xl text-brand-silver line-through pb-1">4,590฿</div>
              </div>
            </div>

            <div className="space-y-4 flex-grow mb-8">
              <div className="flex items-center gap-3">
                <Star className="text-brand-primary h-5 w-5 fill-brand-primary shrink-0" />
                <span className="text-brand-white font-medium">เนื้อหา Advance ICT + SMC ครบถ้วน</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="text-brand-primary h-5 w-5 shrink-0" />
                <span className="text-brand-white">สิทธิ์เข้ากลุ่ม Private Group ตลอดชีพ</span>
              </div>
              <div className="flex items-center gap-3">
                <BookOpen className="text-brand-primary h-5 w-5 shrink-0" />
                <span className="text-brand-white">รับฟรี E-Book สรุปเนื้อหาและ Setup</span>
              </div>
              <div className="flex items-center gap-3">
                <Code className="text-brand-primary h-5 w-5 shrink-0" />
                <span className="text-brand-white">รวมทุกอย่างใน Mini Course</span>
              </div>
            </div>

            <a
              href="#"
              className="w-full py-4 rounded-xl bg-brand-primary text-white font-bold text-center hover:bg-brand-primary-hover shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all block"
            >
              สมัคร Full Course (คุ้มที่สุด)
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
