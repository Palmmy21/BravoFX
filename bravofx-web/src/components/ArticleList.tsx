import Link from "next/link";
import { ARTICLES } from "@/lib/articles";

export default function ArticleList() {
  return (
    <ul className="article-list">
      {ARTICLES.map(({ slug, title, summary }) => (
        <li key={slug}>
          <Link href={`/articles/${slug}`}>
            <strong>{title}</strong>
            <span>{summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
