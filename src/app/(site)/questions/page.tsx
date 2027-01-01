import AnimatedSection from "@/components/ui/animated-section";
import { QuestionSection } from "@/components/questions/QuestionsSection";
import ArticleCards from "@/components/articles/ArticleCards";
import { getArticlesForSite } from "@/lib/cms/articleApi";

export default async function QuestionsPage() {
  const articlesRes = await getArticlesForSite({ page: 1, limit: 10 });
  const articles = articlesRes.success ? articlesRes.data : [];

  return (
    <section className="py-8 md:py-12 pb-16 md:pb-24">
      <AnimatedSection variant="up" duration={0.6}>
        <QuestionSection title="سوالات متداول" />
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <ArticleCards articles={articles} />
      </AnimatedSection>
    </section>
  );
}
