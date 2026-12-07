import { notFound } from "next/navigation";
import news from "@/data/news";
import ArticleView from "./ArticleView";

export const dynamicParams = false;

export function generateStaticParams() {
  return news.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = news.find((a) => a.slug === slug);
  return { title: article ? article.title : "News" };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = news.find((a) => a.slug === slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
