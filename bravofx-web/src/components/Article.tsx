import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { ARTICLES, type ArticleSlug } from "@/lib/articles";
import { PRICE } from "@/lib/shop";

export default function Article({ slug, children }: { slug: ArticleSlug; children: React.ReactNode }) {
  const article = ARTICLES.find((a) => a.slug === slug)!;
  return (
    <main>
      <header className="article-head">
        <Navbar />
        <div className="wrap">
          <h1>{article.title}</h1>
          <p>{article.summary}</p>
        </div>
      </header>
      <article className="prose">{children}</article>
      <aside className="after">
        <div className="wrap">
          <nav aria-label="บทความอื่น">
            <h2>อ่านต่อ</h2>
            {ARTICLES.filter((a) => a.slug !== slug).map((a) => (
              <Link key={a.slug} href={`/articles/${a.slug}`}>
                <strong>{a.title}</strong>
                {a.summary}
              </Link>
            ))}
          </nav>
          <div>
            <h2>ไม่อยากตีกรอบเองทุกชั่วโมง</h2>
            <p>SweepSight ตีกรอบ จับการกวาด และปักธงให้บนกราฟ TradingView ของคุณ</p>
            <Link href="/#buy" className="flag-button">ซื้อ {PRICE}</Link>
          </div>
        </div>
      </aside>
      <Footer />
    </main>
  );
}
