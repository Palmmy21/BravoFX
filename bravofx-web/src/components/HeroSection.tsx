"use client";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-grid-pattern">
      <div className="absolute inset-0 bg-brand-bg/80"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-brand-primary/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-card border border-brand-silver/20 mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-brand-primary animate-pulse"></span>
            <span className="text-sm font-medium text-brand-silver">เปิดรับสมัคร Full Course แล้ววันนี้</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight"
          >
            เทรดอย่างรายใหญ่ <br className="hidden md:block" />
            <span className="text-gradient-blue">ทำกำไรอย่างยั่งยืน</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-brand-silver mb-10 max-w-2xl mx-auto"
          >
            ระบบเทรด ICT & SMC Advance ที่พิสูจน์แล้วว่าทำกำไรได้จริง หยุดเดาทางตลาด แล้วมาเทรดอย่างมีหลักการไปกับ BravoFx
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-primary text-white font-bold text-lg hover:bg-brand-primary-hover shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all flex items-center justify-center gap-2"
            >
              สมัคร Full Course พิเศษ 990.-
              <ArrowRight size={20} />
            </a>
            <a
              href="/mini-course"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-card border border-brand-silver/20 text-white font-bold text-lg hover:bg-brand-card-hover transition-all flex items-center justify-center"
            >
              รับ Mini Course ฟรี
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-brand-silver hidden md:block"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
