import type { Project, ProjectCategory } from '@core/domain/entities/project';

export class GetProjectsUseCase {
  constructor(private readonly projects: Project[]) {}

  getAll(): Project[] {
    return [...this.projects];
  }

  getByCategory(category: ProjectCategory): Project[] {
    return this.projects.filter((project) => project.categories.includes(category));
  }

  getBySlug(slug: string): Project | undefined {
    return this.projects.find((project) => project.slug === slug);
  }

  getFeatured(): Project[] {
    return this.projects.filter((project) => project.featured);
  }
}
