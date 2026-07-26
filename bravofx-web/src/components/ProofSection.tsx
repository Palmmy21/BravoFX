"use client";
import { motion } from "framer-motion";
import { Image as ImageIcon } from "lucide-react";

export default function ProofSection() {
  return (
    <section id="reviews" className="py-24 bg-brand-bg/50 border-y border-brand-silver/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">ผลลัพธ์จากนักเรียนของเรา</h2>
          <p className="text-brand-silver max-w-2xl mx-auto">
            กำไรและพอร์ตการลงทุนที่เติบโตอย่างยั่งยืนคือข้อพิสูจน์ที่ดีที่สุดของระบบ ICT & SMC
          </p>
        </div>

        {/* Masonry-style Grid for Proofs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[1, 2, 3, 4, 5, 6].map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-card/50 border border-brand-silver/10 rounded-2xl h-64 flex flex-col items-center justify-center p-6 hover:border-brand-primary/30 transition-colors group"
            >
              <div className="w-16 h-16 rounded-full bg-brand-silver/10 flex items-center justify-center mb-4 group-hover:bg-brand-primary/20 transition-colors">
                <ImageIcon className="text-brand-silver group-hover:text-brand-primary h-8 w-8 transition-colors" />
              </div>
              <p className="text-brand-silver/50 text-sm text-center">
                [พื้นที่สำหรับใส่รูปรถ, พอร์ตเทรด, หรือรีวิวนักเรียน]
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
