import { describe, it, expect } from 'vitest';
import { GetProjectsUseCase } from '@core/use-cases/get-projects.use-case';
import type { Project } from '@core/domain/entities/project';

const mockProjects: Project[] = [
  {
    id: '1',
    slug: 'titan',
    title: 'Titan',
    tagline: 'C-based game development project with SDL3',
    description: 'Low-level game engine experiments using C and SDL3.',
    categories: ['Systems Programming', 'Game Development', 'Open Source'],
    technologies: ['C', 'SDL3', 'Linux'],
    status: 'In Progress',
    repositoryUrl: 'https://github.com/ikidoncc/Titan',
    featured: true,
  },
  {
    id: '2',
    slug: 'quizgen',
    title: 'QuizGen',
    tagline: 'Interactive quiz generation application',
    description: 'Frontend architecture showcase using React and TypeScript.',
    categories: ['Web Development', 'Open Source'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    status: 'Completed',
    repositoryUrl: 'https://github.com/ikidoncc/QuizGen',
    featured: true,
  },
];

describe('GetProjectsUseCase', () => {
  const useCase = new GetProjectsUseCase(mockProjects);

  it('should return all projects when no category filter is specified', () => {
    const projects = useCase.getAll();
    expect(projects).toHaveLength(2);
  });

  it('should filter projects by category accurately', () => {
    const systemsProjects = useCase.getByCategory('Systems Programming');
    expect(systemsProjects).toHaveLength(1);
    expect(systemsProjects[0].slug).toBe('titan');

    const webProjects = useCase.getByCategory('Web Development');
    expect(webProjects).toHaveLength(1);
    expect(webProjects[0].slug).toBe('quizgen');
  });

  it('should find a project by slug', () => {
    const project = useCase.getBySlug('titan');
    expect(project).toBeDefined();
    expect(project?.title).toBe('Titan');
  });

  it('should return undefined when slug does not exist', () => {
    const project = useCase.getBySlug('non-existent-project');
    expect(project).toBeUndefined();
  });
});
