import { Skill } from '../types/portfolio';
import {
  Globe,
  Code2,
  Layout,
  Terminal,
  Cpu,
  Database,
  GitBranch,
  Container,
  Cloud,
  Layers,
  Flame,
  ShieldCheck,
  KeyRound,
  Server,
  Zap,
} from 'lucide-react';

export const mainSkills: Skill[] = [
  {
    id: 'golang',
    name: 'Go (Golang)',
    category: 'Backend',
    proficiency: 78,
    proficiencyDescription: {
      'pt-BR': 'Stack principal em evolução para back-end de alta performance, concorrência e APIs resilientes.',
      'en-US': 'Primary back-end stack in focus for high-performance services, concurrency, and resilient APIs.'
    },
    since: '2026',
    isCore: true,
    icon: Zap,
  },
  {
    id: 'nestjs',
    name: 'NestJS',
    category: 'Backend',
    proficiency: 92,
    proficiencyDescription: {
      'pt-BR': 'Arquitetura modular em produção, APIs REST, injeção de dependência, Prisma e TypeORM.',
      'en-US': 'Production modular architecture, REST APIs, dependency injection, Prisma, and TypeORM.'
    },
    since: '2025',
    isCore: true,
    icon: Cpu,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    proficiency: 92,
    proficiencyDescription: {
      'pt-BR': 'Serviços back-end escaláveis, integrações internas e automação de processos.',
      'en-US': 'Scalable back-end services, internal integrations, and process automation.'
    },
    since: '2023',
    isCore: true,
    icon: Terminal,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Backend',
    proficiency: 95,
    proficiencyDescription: {
      'pt-BR': 'Tipagem estática avançada, contratos de API e código sustentável ponta a ponta.',
      'en-US': 'Advanced static typing, API contracts, and maintainable end-to-end codebases.'
    },
    since: '2024',
    isCore: true,
    icon: Code2,
  },
  {
    id: 'jwt',
    name: 'Auth & JWT',
    category: 'Backend',
    proficiency: 90,
    proficiencyDescription: {
      'pt-BR': 'Autenticação centralizada, controle de acesso por perfil (RBAC), tokens e segurança de APIs.',
      'en-US': 'Centralized authentication, role-based access control (RBAC), tokens, and API security.'
    },
    since: '2024',
    isCore: true,
    icon: KeyRound,
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Database',
    proficiency: 90,
    proficiencyDescription: {
      'pt-BR': 'Modelagem relacional robusta, migrations com Prisma ORM e otimização de consultas.',
      'en-US': 'Robust relational modeling, migrations with Prisma ORM, and query optimization.'
    },
    since: '2024',
    isCore: true,
    icon: Database,
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Database',
    proficiency: 86,
    proficiencyDescription: {
      'pt-BR': 'PostgreSQL gerenciado, autenticação, storage e serviços em nuvem.',
      'en-US': 'Managed PostgreSQL, authentication, storage, and cloud database workflows.'
    },
    since: '2025',
    isCore: true,
    icon: Database,
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    proficiency: 80,
    proficiencyDescription: {
      'pt-BR': 'Modelagem NoSQL, agregações e estruturas orientadas a documentos.',
      'en-US': 'NoSQL modeling, aggregations, and document-oriented data structures.'
    },
    since: '2025',
    isCore: true,
    icon: Database,
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Infra',
    proficiency: 88,
    proficiencyDescription: {
      'pt-BR': 'Containerização de aplicações, Docker Compose e padronização de ambientes de produção.',
      'en-US': 'Application containerization, Docker Compose, and production environment parity.'
    },
    since: '2025',
    isCore: true,
    icon: Container,
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'Infra',
    proficiency: 76,
    proficiencyDescription: {
      'pt-BR': 'Fundamentos de arquitetura em nuvem (EC2, S3, IAM) e preparação para certificações AWS.',
      'en-US': 'Cloud architecture fundamentals (EC2, S3, IAM) and active AWS certification track.'
    },
    since: '2026',
    isCore: true,
    icon: Cloud,
  },
  {
    id: 'infra-it',
    name: 'Servers & Infra',
    category: 'Infra',
    proficiency: 88,
    proficiencyDescription: {
      'pt-BR': 'Operação de servidores corporativos, redes, CI/CD, Git e confiabilidade de ambientes.',
      'en-US': 'Corporate servers, networking, CI/CD, Git workflows, and operational reliability.'
    },
    since: '2025',
    isCore: true,
    icon: Server,
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    proficiency: 94,
    proficiencyDescription: {
      'pt-BR': 'Interfaces web modernas, gerenciamento de estado (Zustand) e integração com APIs.',
      'en-US': 'Modern web interfaces, state management (Zustand), and seamless API integration.'
    },
    since: '2023',
    isCore: true,
    icon: Globe,
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    category: 'Frontend',
    proficiency: 94,
    proficiencyDescription: {
      'pt-BR': 'Design systems utilitários, responsividade e interfaces de alta legibilidade.',
      'en-US': 'Utility-first design systems, responsiveness, and high-clarity interfaces.'
    },
    since: '2024',
    isCore: true,
    icon: Layout,
  },
];

export const anotherSkills: Skill[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Backend',
    proficiency: 78,
    proficiencyDescription: {
      'pt-BR': 'APIs back-end, scripts de automação e integração de dados.',
      'en-US': 'Back-end APIs, automation scripts, and data integration.'
    },
    since: '2025',
    isCore: false,
    icon: Terminal,
  },
  {
    id: 'git',
    name: 'Git & CI/CD',
    category: 'Infra',
    proficiency: 92,
    proficiencyDescription: {
      'pt-BR': 'Versionamento, pipelines de entrega contínua e revisão de código.',
      'en-US': 'Version control, continuous delivery pipelines, and code reviews.'
    },
    since: '2022',
    isCore: false,
    icon: GitBranch,
  },
  {
    id: 'sqlserver',
    name: 'SQL Server',
    category: 'Database',
    proficiency: 80,
    proficiencyDescription: {
      'pt-BR': 'Consultas SQL, modelagem e integração com bancos corporativos.',
      'en-US': 'SQL queries, modeling, and enterprise database integration.'
    },
    since: '2025',
    isCore: false,
    icon: Database,
  },
  {
    id: 'jest',
    name: 'Jest',
    category: 'Backend',
    proficiency: 82,
    proficiencyDescription: {
      'pt-BR': 'Testes unitários e de integração, mocks e garantia de qualidade.',
      'en-US': 'Unit and integration testing, mocks, and quality assurance.'
    },
    since: '2024',
    isCore: false,
    icon: ShieldCheck,
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    proficiency: 85,
    proficiencyDescription: {
      'pt-BR': 'SSR, App Router e aplicações full-stack em React.',
      'en-US': 'SSR, App Router, and full-stack React applications.'
    },
    since: '2025',
    isCore: false,
    icon: Layers,
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Infra',
    proficiency: 78,
    proficiencyDescription: {
      'pt-BR': 'Autenticação, Firestore e serviços serverless.',
      'en-US': 'Authentication, Firestore, and serverless services.'
    },
    since: '2025',
    isCore: false,
    icon: Flame,
  },
];
