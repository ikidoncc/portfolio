import { describe, it, expect } from 'vitest';
import { getAllStudyArticles, parseFrontmatter } from '@infrastructure/data/studies.loader';

describe('Studies Loader', () => {
  it('should parse frontmatter YAML and markdown body accurately', () => {
    const raw = `---
title: "Sample Article"
description: "A test description"
publishDate: "2026-11-04"
category: "Tech"
tags: ["Test", "TypeScript"]
---
# Main Header
Content here.`;

    const { frontmatter, body } = parseFrontmatter(raw);
    expect(frontmatter.title).toBe('Sample Article');
    expect(frontmatter.description).toBe('A test description');
    expect(frontmatter.publishDate).toBe('2026-11-04');
    expect(frontmatter.category).toBe('Tech');
    expect(frontmatter.tags).toEqual(['Test', 'TypeScript']);
    expect(body).toContain('# Main Header');
  });

  it('should find and load study articles from src/content/studies/', () => {
    const articles = getAllStudyArticles();
    expect(articles.length).toBeGreaterThanOrEqual(1);

    const pharmacyStudy = articles.find(
      (a) => a.slug === '2026-11-04-ingles-para-atendimento-em-farmacia'
    );

    expect(pharmacyStudy).toBeDefined();
    expect(pharmacyStudy?.title).toContain('Inglês para Atendimento em Farmácia');
    expect(pharmacyStudy?.publishDate).toBe('2026-11-04');
    expect(pharmacyStudy?.category).toBe('Línguas & Comunicação');
    expect(pharmacyStudy?.tags).toContain('Inglês');
  });
});
