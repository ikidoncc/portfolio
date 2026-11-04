import type { StudyArticle } from '@core/domain/entities/study-article';

export class GetStudyArticlesUseCase {
  constructor(private readonly articles: StudyArticle[]) {}

  getAll(): StudyArticle[] {
    return [...this.articles].sort((a, b) => b.publishDate.localeCompare(a.publishDate));
  }

  getBySlug(slug: string): StudyArticle | undefined {
    return this.articles.find((article) => article.slug === slug);
  }
}
