import { Project } from '../types/portfolio';
import intranetImg from '../assets/projects/intranet-unicesusc.jpg';
import authImg from '../assets/projects/auth-unicesusc.jpg';
import proComunidadeImg from '../assets/projects/pro-comunidade.jpg';
import scapAdminImg from '../assets/projects/scap-admin.png';
import mediaryImg from '../assets/projects/mediary.png';

export const projects: Project[] = [
  {
    id: 'intranet-unicesusc',
    title: 'Intranet Corporativa Unicesusc',
    badge: {
      'pt-BR': 'Sistema Interno // Produção',
      'en-US': 'Internal System // Production'
    },
    description: {
      'pt-BR': 'Plataforma interna unificada desenvolvida para o Centro Universitário Cesusc, integrando portal de notícias e comunicados, atalhos setoriais, chat interno em equipe, sistema de chamados de TI e fluxo de solicitação de eventos institucionais com confirmação e feedbacks automatizados por e-mail.',
      'en-US': 'Unified internal platform built for Centro Universitário Cesusc, integrating institutional news and announcements, department resources, team chat, an IT service-desk ticketing system, and event request workflows with automated email confirmation and feedback loops.'
    },
    shortDescription: {
      'pt-BR': 'Portal corporativo unificado com comunicados, chat interno, chamados de TI e solicitação de eventos.',
      'en-US': 'Unified corporate portal with announcements, team chat, IT ticketing, and event requests.'
    },
    stack: ['NestJS', 'Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Supabase', 'Docker', 'React', 'Tailwind CSS'],
    image: intranetImg,
    highlighted: true,
    date: '2026',
    deployUrl: 'https://intranet.unicesusc.edu.br/',
  },
  {
    id: 'auth-unicesusc',
    title: 'Auth Unicesusc',
    badge: {
      'pt-BR': 'Identidade & Acesso // Produção',
      'en-US': 'Identity & Access // Production'
    },
    description: {
      'pt-BR': 'Serviço centralizado de autenticação (SSO/OAuth Google) e controle de acesso para unificar login, tokens JWT, gestão de backends/callbacks e trilha completa de auditoria de eventos e administradores entre os sistemas internos da universidade.',
      'en-US': 'Centralized authentication (Google SSO/OAuth) and access-control service managing unified login, JWT tokens, backend/callback registry, administrators, and full audit logging across internal university systems.'
    },
    shortDescription: {
      'pt-BR': 'Serviço centralizado de SSO/Auth, gestão de backends, tokens JWT e trilha de auditoria.',
      'en-US': 'Centralized SSO/Auth service with backend management, JWT tokens, and audit logs.'
    },
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'JWT', 'Docker'],
    image: authImg,
    highlighted: true,
    date: '2026',
    deployUrl: 'https://auth.unicesusc.edu.br/',
  },
  {
    id: 'pro-comunidade',
    title: 'Sistema Pró-Comunidade',
    badge: {
      'pt-BR': 'Gestão Institucional // Produção',
      'en-US': 'Institutional Platform // Production'
    },
    description: {
      'pt-BR': 'Plataforma web completa para gestão do programa Pró-Comunidade da Unicesusc, integrando calendário de agendamentos, fila de triagem, liberação de alunos em plantão, templates dinâmicos de documentos/PDF e operação dos núcleos ESAJ, CEPSI, CEJUSC e CEPROJUR.',
      'en-US': 'Comprehensive web platform managing Unicesusc\'s Pró-Comunidade outreach program, featuring appointment scheduling, triage queues, student shift clearance, dynamic PDF document templates, and multi-unit operations (ESAJ, CEPSI, CEJUSC, CEPROJUR).'
    },
    shortDescription: {
      'pt-BR': 'Gestão de agendamentos, fila de triagem, documentos PDF e núcleos do programa Pró-Comunidade.',
      'en-US': 'Scheduling, triage queues, dynamic PDF documents, and multi-unit workflows for Pró-Comunidade.'
    },
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker', 'React', 'Tailwind CSS'],
    image: proComunidadeImg,
    highlighted: true,
    date: '2026',
    deployUrl: 'https://procomunidade.unicesusc.edu.br/',
  },
  {
    id: 'scap-admin',
    title: 'Scap Admin',
    badge: {
      'pt-BR': 'Controle de Acesso // Full-Stack',
      'en-US': 'Access Control // Full-Stack'
    },
    description: {
      'pt-BR': 'Sistema completo de controle de acesso empresarial para gerenciamento de usuários, setores e logs de entrada e saída. Inclui um simulador de acesso integrado para geração dinâmica de registros.',
      'en-US': 'Complete business access control system to manage users, departments, and entry/exit logs. Includes an integrated access simulator for dynamic log generation.'
    },
    shortDescription: {
      'pt-BR': 'Gerenciamento de controle de acesso corporativo com simulador dinâmico de logs.',
      'en-US': 'Corporate access control management with dynamic log simulator.'
    },
    stack: ['Node.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Docker', 'React', 'Tailwind CSS'],
    image: scapAdminImg,
    highlighted: false,
    date: '05/2026',
    videoUrl: 'https://youtu.be/Bt42eIvcru4',
    githubUrl: 'https://github.com/LeonardoKako/SCAP-Admin'
  },
  {
    id: 'mediary',
    title: 'Mediary',
    badge: {
      'pt-BR': 'Aplicação Web // Python & React',
      'en-US': 'Web Application // Python & React'
    },
    description: {
      'pt-BR': 'Aplicativo de diário de saúde estruturado como calendário, permitindo registrar sintomas diários para acompanhamento médico com criação e edição de perfil completo e deploy containerizado.',
      'en-US': 'Calendar-based health diary application allowing users to track daily symptoms for medical monitoring, featuring full profile management and containerized deployment.'
    },
    shortDescription: {
      'pt-BR': 'Diário de saúde em formato de calendário com back-end em Python e deploy em Docker/Railway.',
      'en-US': 'Calendar-based health diary with Python back-end and Docker/Railway deployment.'
    },
    stack: ['Python', 'Supabase', 'Docker', 'Railway', 'React', 'TypeScript', 'Tailwind CSS'],
    image: mediaryImg,
    highlighted: false,
    date: '04/2026',
    githubUrl: 'https://github.com/LeonardoKako/Mediary',
    deployUrl: 'https://mediary-henna.vercel.app'
  },
];
