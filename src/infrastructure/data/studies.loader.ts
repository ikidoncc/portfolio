import fs from 'node:fs';
import path from 'node:path';
import type { StudyArticle } from '@core/domain/entities/study-article';

export function parseFrontmatter(content: string): {
  frontmatter: Record<string, any>;
  body: string;
} {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { frontmatter: {}, body: content };
  }

  const rawYaml = match[1];
  const body = match[2];
  const frontmatter: Record<string, any> = {};

  const lines = rawYaml.split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const colonIndex = trimmed.indexOf(':');
    if (colonIndex === -1) continue;

    const key = trimmed.slice(0, colonIndex).trim();
    let val = trimmed.slice(colonIndex + 1).trim();

    // Remove quotes
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }

    // Handle array e.g. ["Inglês", "Farmácia"]
    if (val.startsWith('[') && val.endsWith(']')) {
      const items = val
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim().replace(/^['"]|['"]$/g, ''));
      frontmatter[key] = items;
    } else {
      frontmatter[key] = val;
    }
  }

  return { frontmatter, body };
}

export function getAllStudyArticles(customDir?: string): StudyArticle[] {
  let studiesDir = customDir;
  if (!studiesDir) {
    const cwdPath = path.resolve(process.cwd(), 'src/content/studies');
    if (fs.existsSync(cwdPath)) {
      studiesDir = cwdPath;
    } else {
      studiesDir = path.resolve(import.meta.dirname, '../../content/studies');
    }
  }

  if (!fs.existsSync(studiesDir)) {
    return [];
  }

  const files = fs.readdirSync(studiesDir).filter((file) => file.endsWith('.md'));

  const articles: StudyArticle[] = files.map((file) => {
    const fullPath = path.join(studiesDir, file);
    const content = fs.readFileSync(fullPath, 'utf-8');
    const { frontmatter } = parseFrontmatter(content);
    const slug = file.replace(/\.md$/, '');

    return {
      slug,
      title: frontmatter.title || slug,
      description: frontmatter.description || '',
      publishDate: frontmatter.publishDate || '1970-01-01',
      category: frontmatter.category || 'General',
      tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
    };
  });

  return articles.sort((a, b) => b.publishDate.localeCompare(a.publishDate));
}
