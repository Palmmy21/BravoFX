import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleList from "@/components/ArticleList";

export const metadata: Metadata = {
  title: "บทความ CRT และ SMC - BravoFx",
  description: "อ่านกราฟแบบ CRT และ SMC ภาษาไทย อธิบายจากภาพ พร้อมตัวอย่างการวาง SL, TP และขนาดไม้",
};

export default function ArticlesPage() {
  return (
    <main className="page-land">
      <Navbar />
      <section>
        <h1>บทความ</h1>
        <ArticleList />
      </section>
      <Footer />
    </main>
  );
}
