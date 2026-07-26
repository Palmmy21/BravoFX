import { TrendingUp, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="pt-20 pb-10 border-t border-brand-silver/10 bg-[#04070d]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">พร้อมที่จะเปลี่ยนพอร์ตของคุณแล้วหรือยัง?</h2>
          <p className="text-brand-silver mb-10 text-lg">
            อย่าปล่อยให้โอกาสทำกำไรหลุดมือไป ทัก LINE มาปรึกษาเรา หรือรับ Mini Course ฟรีเพื่อเริ่มต้นวันนี้
          </p>
          <a
            href="#"
            className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl bg-[#00B900] text-white font-bold text-xl hover:bg-[#009900] shadow-[0_0_30px_rgba(0,185,0,0.3)] transition-all w-full sm:w-auto"
          >
            <MessageCircle size={28} />
            คุยกับเราทาง LINE
          </a>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-brand-silver/10">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <img src="/BV logo.png" alt="BravoFx Logo" className="h-8 w-auto object-contain" />
            <span className="text-xl font-bold tracking-tight text-white">
              Bravo<span className="text-brand-primary">Fx</span>
            </span>
          </div>
          <p className="text-brand-silver text-sm">
            &copy; {new Date().getFullYear()} BravoFx. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
