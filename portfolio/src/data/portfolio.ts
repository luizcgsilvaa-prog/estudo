export interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  github?: string
  live?: string
  featured?: boolean
}

export interface Skill {
  name: string
  level: number
}

export interface SkillGroup {
  category: string
  skills: Skill[]
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Projeto 1',
    description: 'Descreva aqui o seu projeto. O que ele faz, quais tecnologias foram utilizadas e qual problema ele resolve.',
    tags: ['React', 'TypeScript', 'Node.js'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: true,
  },
  {
    id: 2,
    title: 'Projeto 2',
    description: 'Descreva aqui o seu projeto. O que ele faz, quais tecnologias foram utilizadas e qual problema ele resolve.',
    tags: ['Next.js', 'Tailwind CSS', 'PostgreSQL'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: true,
  },
  {
    id: 3,
    title: 'Projeto 3',
    description: 'Descreva aqui o seu projeto. O que ele faz, quais tecnologias foram utilizadas e qual problema ele resolve.',
    tags: ['Python', 'FastAPI', 'Docker'],
    github: 'https://github.com',
    featured: true,
  },
  {
    id: 4,
    title: 'Projeto 4',
    description: 'Descreva aqui o seu projeto. O que ele faz, quais tecnologias foram utilizadas e qual problema ele resolve.',
    tags: ['Vue.js', 'Firebase', 'CSS'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    id: 5,
    title: 'Projeto 5',
    description: 'Descreva aqui o seu projeto. O que ele faz, quais tecnologias foram utilizadas e qual problema ele resolve.',
    tags: ['React Native', 'Expo', 'Redux'],
    github: 'https://github.com',
  },
  {
    id: 6,
    title: 'Projeto 6',
    description: 'Descreva aqui o seu projeto. O que ele faz, quais tecnologias foram utilizadas e qual problema ele resolve.',
    tags: ['Go', 'gRPC', 'Kubernetes'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'Next.js', level: 80 },
      { name: 'Tailwind CSS', level: 90 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Python', level: 75 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'Docker', level: 70 },
    ],
  },
  {
    category: 'Ferramentas',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'Linux', level: 75 },
      { name: 'AWS', level: 65 },
      { name: 'Figma', level: 70 },
    ],
  },
]

export const personalInfo = {
  name: 'Luiz Carlos Guerra Silva',
  role: 'Desenvolvedor Full Stack',
  bio: 'Desenvolvedor apaixonado por criar experiências digitais incríveis. Especializado em React e Node.js, com foco em performance e boas práticas.',
  email: 'luizcgsilvaa@gmail.com',
  github: 'https://github.com/seuusuario',
  linkedin: 'https://linkedin.com/in/seuusuario',
  location: 'Brasil',
}
