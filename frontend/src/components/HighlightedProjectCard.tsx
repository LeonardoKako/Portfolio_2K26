import React from 'react';
import { Project } from '../types/portfolio';
import { useTranslation } from '../hooks/useTranslation';
import { Terminal, ArrowUpRight, Server, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Props {
  project: Project;
  index: number;
}

const HighlightedProjectCard: React.FC<Props> = ({ project, index }) => {
  const { language } = useTranslation();
  const isAuth = project.id.includes('auth');
  const PlaceholderIcon = isAuth ? ShieldCheck : Server;

  return (
    <Link
      to="/projects"
      className="group relative bg-surface-container border border-outline/20 rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-[0_12px_36px_rgba(56,189,248,0.1)] transition-all duration-500 animate-fade-up flex flex-col"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      {/* Decorative Corner Details */}
      <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-primary/0 group-hover:border-primary/50 transition-colors z-20 rounded-tr-xl"></div>

      <div className="relative h-56 overflow-hidden bg-surface-container-lowest">
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-md">
          <span className="text-primary font-mono text-[10px] uppercase tracking-widest flex items-center gap-2">
            <ArrowUpRight className="w-4 h-4" />
            {language === 'pt-BR' ? 'EXPLORAR SISTEMA' : 'EXPLORE SYSTEM'}
          </span>
        </div>

        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center p-md relative"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.08) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 pointer-events-none" />
            <div className="w-14 h-14 rounded-xl bg-surface-container-high border border-primary/30 flex items-center justify-center mb-3 text-primary shadow-[0_0_24px_rgba(56,189,248,0.18)] group-hover:scale-110 transition-transform duration-500">
              <PlaceholderIcon className="w-7 h-7" />
            </div>
            <span className="font-mono text-[10px] text-primary/80 uppercase tracking-[0.25em] text-center">
              {project.badge ? project.badge[language] : 'PRODUCTION SYSTEM'}
            </span>
          </div>
        )}

        {/* Overlay Index */}
        <div className="absolute top-3 left-3 bg-background/85 backdrop-blur-sm border border-outline/25 rounded px-2.5 py-1 font-mono text-[10px] text-on-surface-variant z-20">
          SYS_0{index + 1}
        </div>
      </div>

      <div className="p-md lg:p-lg relative z-10 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start gap-2 mb-3">
            <h3 className="font-headline-md font-bold text-lg text-on-surface uppercase tracking-tight group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <Terminal className="text-outline w-4 h-4 shrink-0 mt-1 opacity-60" />
          </div>

          <p className="font-body-md text-sm text-on-surface-variant mb-md leading-relaxed min-h-[3rem]">
            {project.shortDescription[language]}
          </p>
        </div>

        <div className="flex gap-1.5 flex-wrap">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="font-label-sm text-[10px] bg-surface-container-low text-on-surface-variant px-2 py-0.5 rounded border border-outline/20 uppercase tracking-tight"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="font-label-sm text-[10px] text-primary/80 px-1 self-center">
              +{project.stack.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Structural Accent */}
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary group-hover:w-full transition-all duration-500 ease-out"></div>
    </Link>
  );
};

export default HighlightedProjectCard;
