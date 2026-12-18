import React from 'react';
import { Project } from '../types/portfolio';
import { useTranslation } from '../hooks/useTranslation';
import { ArrowUpRight, Github, Play, Server, ShieldCheck, Lock } from 'lucide-react';

interface Props {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<Props> = ({ project, index }) => {
  const { language, t } = useTranslation();
  const isAuth = project.id.includes('auth');
  const PlaceholderIcon = isAuth ? ShieldCheck : Server;

  return (
    <article
      className="group relative bg-surface-container border border-outline/20 rounded-xl overflow-hidden transition-all duration-500 hover:border-primary/45 hover:shadow-[0_12px_40px_rgba(56,189,248,0.1)] animate-fade-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} min-h-[420px]`}>
        <div className="lg:w-3/5 overflow-hidden bg-surface-container-lowest relative">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-all duration-700"
            />
          ) : (
            <div
              className="w-full h-full min-h-[280px] flex flex-col items-center justify-center p-lg relative"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.08) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 pointer-events-none" />
              <div className="w-20 h-20 rounded-2xl bg-surface-container-high border border-primary/35 flex items-center justify-center mb-md text-primary shadow-[0_0_32px_rgba(56,189,248,0.2)] group-hover:scale-105 transition-transform duration-500">
                <PlaceholderIcon className="w-10 h-10" />
              </div>
              <span className="font-mono text-xs text-primary uppercase tracking-[0.28em] text-center mb-2">
                {project.badge ? project.badge[language] : 'INTERNAL PRODUCTION SYSTEM'}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-outline bg-background/70 border border-outline/25 rounded-full px-3 py-1">
                <Lock className="w-3 h-3 text-secondary" />
                {language === 'pt-BR' ? 'Sistema Corporativo Privado // Unicesusc' : 'Private Enterprise System // Unicesusc'}
              </span>
            </div>
          )}
        </div>

        <div className="lg:w-2/5 p-md md:p-lg flex flex-col justify-between bg-surface-container-high/60 backdrop-blur-sm">
          <div>
            {project.badge && (
              <span className="inline-block font-mono text-[10px] text-primary uppercase tracking-[0.22em] mb-2">
                {project.badge[language]}
              </span>
            )}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-md gap-sm">
              <h2 className="font-headline-lg font-bold text-[1.9rem] lg:text-[2.25rem] text-on-surface group-hover:text-primary transition-colors leading-tight uppercase tracking-tight">
                {project.title}
              </h2>
              <span className="font-label-sm text-xs border border-outline/30 rounded px-sm py-xs bg-surface/60 shrink-0">
                {project.date}
              </span>
            </div>
            <p className="font-body-lg text-sm md:text-base text-on-surface-variant mb-lg leading-relaxed">
              {project.description[language]}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map(tech => (
                <span key={tech} className="bg-surface-container-low font-label-sm text-[11px] px-2.5 py-1 rounded border border-outline/20 text-on-surface uppercase">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {(project.githubUrl || project.videoUrl || project.deployUrl) && (
            <div className="mt-lg flex flex-col sm:flex-row flex-wrap gap-sm w-full">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[120px] flex items-center justify-center gap-sm bg-surface-container-lowest border border-outline/25 text-on-surface font-headline-md font-semibold text-sm py-sm rounded-lg hover:bg-surface-container hover:border-primary/50 transition-all group/btn"
                >
                  <Github className="w-4 h-4 group-hover/btn:text-primary transition-colors" />
                  {t.projects.githubBtn}
                </a>
              )}
              {project.videoUrl && (
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[120px] flex items-center justify-center gap-sm bg-surface-container-lowest border border-outline/25 text-on-surface font-headline-md font-semibold text-sm py-sm rounded-lg hover:bg-surface-container hover:border-primary/50 transition-all group/btn"
                >
                  <Play className="w-4 h-4 fill-current group-hover/btn:text-primary transition-colors" />
                  {t.projects.videoBtn}
                </a>
              )}
              {project.deployUrl && (
                <a
                  href={project.deployUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[120px] flex items-center justify-center gap-sm bg-primary text-on-primary font-headline-md font-semibold text-sm py-sm rounded-lg hover:shadow-[0_0_18px_rgba(56,189,248,0.4)] transition-all group/btn"
                >
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  {t.projects.demoBtn}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
