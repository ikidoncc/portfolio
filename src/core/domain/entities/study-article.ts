export interface StudyArticle {
  slug: string;
  title: string;
  description: string;
  publishDate: string; // ISO date YYYY-MM-DD
  category: string;
  tags: string[];
}
