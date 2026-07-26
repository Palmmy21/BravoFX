import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function MiniCoursePage() {
  return (
    <main className="min-h-screen bg-brand-bg text-brand-white flex flex-col">
      <Navbar />
      
      <section className="flex-1 pt-32 pb-20 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 bg-grid-pattern opacity-50"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block py-1 px-4 rounded-full bg-brand-silver/10 text-brand-silver text-sm font-medium mb-6">
                Starter Pack
              </span>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
                รับสิทธิ์ใช้งาน <br className="md:hidden" /><span className="text-gradient-blue">Mini Course & Indicator</span> ฟรี!
              </h1>
              <p className="text-lg md:text-xl text-brand-silver max-w-2xl mx-auto">
                เริ่มต้นเส้นทางการเทรดอย่างถูกต้องด้วยระบบที่มีแบบแผน ไม่ต้องลองผิดลองถูกเองอีกต่อไป
              </p>
            </div>

            <div className="bg-brand-card border border-brand-silver/10 rounded-3xl p-6 md:p-12 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-brand-primary"></div>
              
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-2xl font-bold mb-6">สิ่งที่คุณจะได้รับ</h3>
                  <ul className="space-y-6">
                    <li className="flex items-start gap-4">
                      <CheckCircle2 className="text-brand-primary h-6 w-6 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-white text-lg mb-1">พื้นฐานการเทรดที่ถูกต้อง</strong>
                        <span className="text-brand-silver text-sm leading-relaxed">ปูความเข้าใจเรื่องโครงสร้างราคาเบื้องต้น สไตล์รายใหญ่</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <CheckCircle2 className="text-brand-primary h-6 w-6 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-white text-lg mb-1">แจกฟรี Indicator Code</strong>
                        <span className="text-brand-silver text-sm leading-relaxed">เครื่องมือช่วยวิเคราะห์จุดเข้าซื้อ-ขาย ที่เราเขียนขึ้นมาโดยเฉพาะ</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <CheckCircle2 className="text-brand-primary h-6 w-6 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-white text-lg mb-1">วิดีโอสอนการตั้งค่า</strong>
                        <span className="text-brand-silver text-sm leading-relaxed">สอนการติดตั้งและใช้งาน Indicator แบบจับมือทำทีละขั้นตอน</span>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-[#04070d] rounded-2xl p-8 border border-brand-silver/5 flex flex-col justify-center items-center text-center relative glow-blue">
                  <h4 className="text-2xl font-bold mb-4">ขั้นตอนการรับสิทธิ์</h4>
                  <p className="text-brand-silver text-sm mb-8 leading-relaxed">
                    คลิกปุ่มด้านล่างเพื่อทักทายเราใน LINE OA ระบบจะทำการส่งลิงก์เข้าสู่ Mini Course และ Code Indicator ให้คุณทันที!
                  </p>
                  
                  <a
                    href="#"
                    className="w-full py-4 rounded-xl bg-[#00B900] text-white font-bold text-lg hover:bg-[#009900] shadow-[0_0_20px_rgba(0,185,0,0.3)] transition-all flex items-center justify-center gap-2"
                  >
                    ทัก LINE เพื่อรับฟรี
                    <ArrowRight size={20} />
                  </a>
                  
                  <p className="mt-6 text-xs text-brand-silver/50">
                    * จำกัดสิทธิ์เฉพาะผู้ที่แอด LINE ของ BravoFx เท่านั้น
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 text-center">
              <Link href="/" className="text-brand-silver hover:text-white transition-colors inline-flex items-center gap-2 font-medium">
                กลับสู่หน้าหลัก
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
