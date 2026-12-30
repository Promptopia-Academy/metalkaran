import ArticleCard from "@/components/articles/article-card/ArticleCard";
import type { IArticle } from "@/types/type";

export type TArticleCardsProps = {
  articles?: IArticle[];
};

export default function ArticleCards({ articles = [] }: TArticleCardsProps) {
  if (articles.length === 0) return null;

  return (
    <section className="mt-12 w-full px-4 pb-10 sm:px-6 md:mt-16 md:px-8 lg:mt-20 lg:px-12 xl:px-16">
      <div className="mx-auto mb-6 max-w-[1600px] text-center md:mb-8">
        <h2 className="text-2xl font-bold md:text-3xl">مقالات اخیر</h2>
      </div>
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}
