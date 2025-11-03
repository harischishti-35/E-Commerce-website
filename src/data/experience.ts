export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: '2',
    title: 'Full Stack Developer',
    company: 'DataViz Solutions',
    location: 'Seattle, WA',
    period: 'May 2019 - Dec 2021',
    description: [
      'Developed and maintained multiple client-facing web applications with React and Node.js',
      'Created RESTful APIs and implemented database schemas using MongoDB and PostgreSQL',
      'Built data visualization dashboards using D3.js and React for enterprise clients',
      'Contributed to CI/CD pipeline improvements that reduced deployment time by 60%'
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'D3.js', 'Docker']
  },
  {
    id: '3',
    title: 'Frontend Developer',
    company: 'WebSphere Labs',
    location: 'Austin, TX',
    period: 'Aug 2017 - Apr 2019',
    description: [
      'Developed responsive user interfaces for web applications using React and Vue.js',
      'Collaborated with backend developers to integrate frontend with APIs',
      'Implemented automated testing strategies using Jest and Cypress',
      'Participated in code reviews and mentored junior developers'
    ],
    technologies: ['React', 'Vue.js', 'JavaScript', 'HTML/CSS', 'SASS', 'Jest', 'Cypress']
  },
  {
    id: '4',
    title: 'Junior Web Developer',
    company: 'Digital Creations',
    location: 'Boston, MA',
    period: 'Jun 2015 - Jul 2017',
    description: [
      'Built and maintained client websites using JavaScript, HTML, and CSS',
      'Implemented responsive designs and ensured cross-browser compatibility',
      'Optimized web assets for maximum speed and performance',
      'Collaborated with designers to implement visual elements'
    ],
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'jQuery', 'Bootstrap', 'WordPress']
  }
];