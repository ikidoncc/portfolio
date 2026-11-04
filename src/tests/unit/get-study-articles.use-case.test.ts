import { describe, it, expect } from 'vitest';
import { GetStudyArticlesUseCase } from '@core/use-cases/get-study-articles.use-case';
import type { StudyArticle } from '@core/domain/entities/study-article';

const mockArticles: StudyArticle[] = [
  {
    slug: '2026-10-15-linux-kernel-modules',
    title: 'Introduction to Linux Kernel Modules',
    description: 'Basics of writing simple loadable kernel modules in C.',
    publishDate: '2026-10-15',
    category: 'Systems',
    tags: ['Linux', 'C', 'Kernel'],
  },
  {
    slug: '2026-11-04-ingles-para-atendimento-em-farmacia',
    title: 'Inglês para Atendimento em Farmácia',
    description: 'Material de revisão para situações comuns no balcão de farmácia.',
    publishDate: '2026-11-04',
    category: 'Línguas',
    tags: ['Inglês', 'Comunicação'],
  },
];

describe('GetStudyArticlesUseCase', () => {
  const useCase = new GetStudyArticlesUseCase(mockArticles);

  it('should return articles sorted by date descending', () => {
    const articles = useCase.getAll();
    expect(articles).toHaveLength(2);
    expect(articles[0].slug).toBe('2026-11-04-ingles-para-atendimento-em-farmacia');
    expect(articles[1].slug).toBe('2026-10-15-linux-kernel-modules');
  });

  it('should find an article by slug', () => {
    const article = useCase.getBySlug('2026-11-04-ingles-para-atendimento-em-farmacia');
    expect(article).toBeDefined();
    expect(article?.title).toBe('Inglês para Atendimento em Farmácia');
  });

  it('should return undefined when article is not found', () => {
    const article = useCase.getBySlug('non-existent-article');
    expect(article).toBeUndefined();
  });
});
