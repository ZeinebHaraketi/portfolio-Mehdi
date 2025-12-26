import Link from 'next/link';
import { Project } from '@/lib/types/project';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  // Utiliser uniquement les couleurs engineering
  const categoryConfig = {
    healthcare: {
      bg: 'bg-engineering-blue/10',
      text: 'text-engineering-blue',
      border: 'border-engineering-blue/20',
      accent: 'bg-engineering-blue',
      iconBg: 'bg-engineering-blue/20'
    },
    enterprise: {
      bg: 'bg-engineering-accent/10',
      text: 'text-engineering-accent',
      border: 'border-engineering-accent/20',
      accent: 'bg-engineering-accent',
      iconBg: 'bg-engineering-accent/20'
    },
    integration: {
      bg: 'bg-engineering-success/10',
      text: 'text-engineering-success',
      border: 'border-engineering-success/20',
      accent: 'bg-engineering-success',
      iconBg: 'bg-engineering-success/20'
    },
    personal: {
      bg: 'bg-engineering-warning/10',
      text: 'text-engineering-warning',
      border: 'border-engineering-warning/20',
      accent: 'bg-engineering-warning',
      iconBg: 'bg-engineering-warning/20'
    }
  };

  const colors = categoryConfig[project.category] || categoryConfig.enterprise;

  return (
    <Link href={`/projects/${project.id}`}>
      <div className="group bg-engineering-white border border-engineering-gray rounded-2xl overflow-hidden hover:shadow-xl hover:border-engineering-blue transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
        {/* Header avec accent color */}
        <div className={`h-2 ${colors.accent}`}></div>
        
        <div className="p-6 grow">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-xl ${colors.iconBg} ${colors.text}`}>
                <span className="text-2xl">{project.icon}</span>
              </div>
              <div>
                <span className={`text-xs font-mono ${colors.text} font-semibold uppercase`}>
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-engineering-dark group-hover:text-engineering-blue mt-1">
                  {project.title}
                </h3>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-mono text-engineering-dark/60">{project.year}</div>
              <div className={`text-xs px-2 py-1 mt-1 ${
                project.status === 'completed' 
                  ? 'bg-engineering-success/10 text-engineering-success border border-engineering-success/20' 
                  : 'bg-engineering-warning/10 text-engineering-warning border border-engineering-warning/20'
              } rounded-full`}>
                {project.status === 'completed' ? '✓ Terminé' : project.status}
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-engineering-dark/70 mb-6 line-clamp-2">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {project.technologies.slice(0, 4).map((tech) => (
                <span 
                  key={tech} 
                  className="px-3 py-1 bg-engineering-gray/30 text-engineering-dark text-xs rounded-full font-mono hover:bg-engineering-gray/50 transition-colors"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 4 && (
                <span className="px-3 py-1 bg-engineering-gray/50 text-engineering-dark/60 text-xs rounded-full font-mono">
                  +{project.technologies.length - 4}
                </span>
              )}
            </div>
          </div>

          {/* Tags */}
          {project.tags && project.tags.length > 0 && (
            <div className="mb-4">
              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag) => (
                  <span 
                    key={tag} 
                    className="px-2 py-1 bg-engineering-blue/5 text-engineering-blue text-xs rounded border border-engineering-blue/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-engineering-gray mt-auto">
            <div className="space-y-1">
              <div className="text-xs text-engineering-dark/50">Durée</div>
              <div className="text-sm font-mono text-engineering-dark">{project.duration}</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-engineering-dark/50">Complexité</div>
              <div className={`text-sm font-mono font-semibold ${
                project.complexity === 'Très élevée' ? 'text-engineering-warning' :
                project.complexity === 'Élevée' ? 'text-engineering-accent' :
                project.complexity === 'Moyenne' ? 'text-engineering-blue' :
                'text-engineering-success'
              }`}>
                {project.complexity}
              </div>
            </div>
            <div className={`p-2 ${colors.bg} rounded-lg group-hover:translate-x-1 transition-transform`}>
              <span className={colors.text}>→</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}