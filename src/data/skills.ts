// src/data/skills.ts

export interface Skill {
  name: string;
  level: number; // We won't use this, but it's good to keep
  icon?: string; // <-- This is the important part
  category: 'frontend' | 'backend' | 'tools' | 'other';
}

export const skills: Skill[] = [
  // Frontend (Icons from 'Si' and 'Fa' sets)
  { name: 'HTML & CSS', level: 95, category: 'frontend', icon: 'SiHtml5' },
  { name: 'JavaScript', level: 92, category: 'frontend', icon: 'SiJavascript' },
  { name: 'TypeScript', level: 88, category: 'frontend', icon: 'SiTypescript' },
  { name: 'React', level: 90, category: 'frontend', icon: 'SiReact' },
  { name: 'Next.js', level: 85, category: 'frontend', icon: 'SiNextdotjs' },
  { name: 'Vue.js', level: 75, category: 'frontend', icon: 'SiVuedotjs' },
  { name: 'Tailwind CSS', level: 90, category: 'frontend', icon: 'SiTailwindcss' },
  
  // Backend
  { name: 'Node.js', level: 88, category: 'backend', icon: 'SiNodedotjs' },
  { name: 'Express', level: 85, category: 'backend', icon: 'SiExpress' },
  { name: 'MongoDB', level: 80, category: 'backend', icon: 'SiMongodb' },
  { name: 'PostgreSQL', level: 78, category: 'backend', icon: 'SiPostgresql' },
  { name: 'GraphQL', level: 75, category: 'backend', icon: 'SiGraphql' },
  { name: 'Python', level: 82, category: 'backend', icon: 'SiPython' },
  
  // Tools
  { name: 'Git', level: 90, category: 'tools', icon: 'SiGit' },
  { name: 'Docker', level: 78, category: 'tools', icon: 'SiDocker' },
  { name: 'AWS', level: 70, category: 'tools', icon: 'SiAmazonaws' },
  { name: 'CI/CD', level: 73, category: 'tools', icon: 'SiGithubactions' },
  
  // Other
  { name: 'UI/UX Design', level: 75, category: 'other', icon: 'SiFigma' },
  { name: 'SEO', level: 68, category: 'other', icon: 'FaSearch' }, // from Font Awesome
  { name: 'Performance', level: 82, category: 'other', icon: 'FaTachometerAlt' },
];