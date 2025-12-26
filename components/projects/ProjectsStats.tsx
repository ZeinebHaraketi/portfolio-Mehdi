import { Calendar, Clock, Code2, CheckCircle } from 'lucide-react';
import { ALL_PROJECTS } from '@/lib/constants';

export default function ProjectsStats() {
  // Calculer les statistiques dynamiquement
  const totalMonths = ALL_PROJECTS.reduce((total, project) => {
    const months = parseInt(project.duration.split(' ')[0]);
    return total + (isNaN(months) ? 0 : months);
  }, 0);

  const stats = [
    {
      icon: Calendar,
      value: `${ALL_PROJECTS[0]?.year || 2017}-${ALL_PROJECTS[ALL_PROJECTS.length - 1]?.year || 2024}`,
      label: 'Période d\'activité',
      color: 'engineering-blue'
    },
    {
      icon: Clock,
      value: `${totalMonths}+ mois`,
      label: 'Expérience cumulée',
      color: 'engineering-accent'
    },
    {
      icon: Code2,
      value: '8+',
      label: 'Technologies maîtrisées',
      color: 'engineering-success'
    },
    {
      icon: CheckCircle,
      value: '100%',
      label: 'Projets livrés',
      color: 'engineering-warning'
    }
  ];

  const colorClasses = {
    'engineering-blue': 'text-engineering-blue bg-engineering-blue/10',
    'engineering-accent': 'text-engineering-accent bg-engineering-accent/10',
    'engineering-success': 'text-engineering-success bg-engineering-success/10',
    'engineering-warning': 'text-engineering-warning bg-engineering-warning/10'
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="text-center">
            <div className={`inline-flex p-4 rounded-2xl mb-4 ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
              <Icon className="w-8 h-8" />
            </div>
            <div className="text-2xl font-bold text-engineering-dark mb-2">
              {stat.value}
            </div>
            <div className="text-sm text-engineering-dark/60 font-mono">
              {stat.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}