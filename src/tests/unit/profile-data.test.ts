import { describe, it, expect } from 'vitest';
import { profileData } from '@infrastructure/data/profile.data';

describe('Profile Data Integrity', () => {
  it('should contain verified personal information for João Antonio', () => {
    expect(profileData.name).toBe('João Antonio de Lima Gonçalves');
    expect(profileData.title).toContain('Software Developer');
    expect(profileData.location).toBe('Camaragibe, Pernambuco, Brazil');
    expect(profileData.githubUrl).toBe('https://github.com/ikidoncc');
    expect(profileData.linkedinUrl).toBe('https://www.linkedin.com/in/ikidon/');
  });

  it('should include authentic educational background from IF Sertão', () => {
    expect(profileData.education.institution).toContain('IF Sertão');
    expect(profileData.education.course).toBe('Técnico em Informática');
  });

  it('should contain the expected technical skill categories', () => {
    const categoryTitles = profileData.skillsCategories.map((c) => c.title);
    expect(categoryTitles).toContain('Programming Languages');
    expect(categoryTitles).toContain('Frontend');
    expect(categoryTitles).toContain('Backend & APIs');
    expect(categoryTitles).toContain('Tools & Environments');

    const allSkills = profileData.skillsCategories.flatMap((c) => c.skills);
    expect(allSkills).toContain('C');
    expect(allSkills).toContain('Rust');
    expect(allSkills).toContain('TypeScript');
    expect(allSkills).toContain('React');
    expect(allSkills).toContain('Linux');
  });
});
