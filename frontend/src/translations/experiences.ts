import { Experience } from '../types/portfolio';

export const experiences: Experience[] = [
  {
    id: 'unicesusc',
    company: 'Centro Universitário Cesusc (Unicesusc)',
    role: {
      'pt-BR': 'Engenheiro de Software',
      'en-US': 'Software Engineer'
    },
    period: '07/2025 - Present',
    description: {
      'pt-BR': 'Arquitetura e desenvolvimento de sistemas internos críticos (Intranet com chat/chamados/eventos, Auth centralizado e Pró-Comunidade) com NestJS, TypeScript, PostgreSQL, Docker e React, além de infraestrutura corporativa de TI.',
      'en-US': 'Architecting and developing mission-critical internal systems (Intranet with chat/ticketing/events, Centralized Auth, and Pró-Comunidade) with NestJS, TypeScript, PostgreSQL, Docker, and React, alongside corporate IT infrastructure.'
    },
    isCurrent: true,
  },
];
