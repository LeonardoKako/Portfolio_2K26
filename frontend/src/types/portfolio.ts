import React from "react";

export type Language = "pt-BR" | "en-US";

export interface Project {
  id: string;
  title: string;
  description: Record<Language, string>;
  shortDescription: Record<Language, string>;
  stack: string[];
  image?: string;
  badge?: Record<Language, string>;
  githubUrl?: string;
  deployUrl?: string;
  videoUrl?: string;
  date: string;
  highlighted?: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: Record<Language, string>;
  period: string;
  description: Record<Language, string>;
  isCurrent?: boolean;
}

export interface Skill {
  id: string;
  name: string;
  category: "Frontend" | "Backend" | "Database" | "Infra" | "Design";
  proficiency: number; // 0 to 100
  proficiencyDescription: Record<Language, string>;
  since?: string;
  isCore?: boolean;
  icon?: React.ComponentType<any>;
}

export interface SocialMedia {
  id: string;
  platform: string;
  url: string;
  icon: string;
  label: Record<Language, string>;
}
