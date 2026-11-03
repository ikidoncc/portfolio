export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  education: {
    institution: string;
    course: string;
    level: string;
  };
  interests: string[];
  bioShort: string;
  bioLong: string[];
  skillsCategories: SkillCategory[];
}
