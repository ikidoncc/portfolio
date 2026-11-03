import type { Profile } from '@core/domain/entities/profile';

export const profileData: Profile = {
  name: 'João Antonio de Lima Gonçalves',
  title: 'Software Developer | Full Stack Developer',
  location: 'Camaragibe, Pernambuco, Brazil',
  githubUrl: 'https://github.com/ikidoncc',
  linkedinUrl: 'https://www.linkedin.com/in/ikidon/',
  education: {
    institution: 'Instituto Federal do Sertão Pernambucano (IF Sertão)',
    course: 'Técnico em Informática',
    level: 'Educação Profissional Técnica de Nível Médio',
  },
  interests: [
    'Software Engineering',
    'Full Stack Development',
    'Systems Programming',
    'Linux and Open Source',
    'Automation and Scripting',
    'Game Development',
    'Backend Development',
    'Low-level Programming',
  ],
  bioShort:
    'Software developer focused on building maintainable full stack applications, systems programming, and high-performance solutions. Experienced with TypeScript, C, C#, Rust, and Linux environments.',
  bioLong: [
    'I am a software developer passionate about building reliable software, from responsive full stack web applications to low-level systems programming and game development.',
    'Formed in Técnico em Informática by the Instituto Federal do Sertão Pernambucano (IF Sertão), I combine solid theoretical foundations with hands-on practice across multiple paradigms and runtimes—ranging from modern TypeScript/React applications to C with SDL3, C#/.NET, and Rust.',
    'My development philosophy centers on Clean Architecture pragmatism, deterministic testing, measurable performance, and uncompromising security. I believe in deeply understanding how software executes on operating systems rather than treating platforms as black boxes.',
  ],
  skillsCategories: [
    {
      title: 'Programming Languages',
      skills: ['C', 'C#', 'Rust', 'TypeScript', 'JavaScript', 'Assembly'],
    },
    {
      title: 'Frontend',
      skills: ['React', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      title: 'Backend & APIs',
      skills: ['.NET', 'Node.js', 'REST APIs'],
    },
    {
      title: 'Tools & Environments',
      skills: ['Linux', 'Arch Linux', 'Git', 'GitHub', 'Docker', 'SDL3', 'Tauri'],
    },
  ],
};
