import ProjectCard from './ProjectCard';
import { Database, Shield, Users, Cpu, Zap } from 'lucide-react';

interface RelatedProjectsProps {
  currentProjectId: string;
}

export default function RelatedProjects({ currentProjectId }: RelatedProjectsProps) {
  // Données simulées
  const allProjects = [
    {
      id: 'pharma-management',
      title: 'Système de Gestion Pharmaceutique',
      description: 'Application .NET/C# complète pour la gestion de cabinets médicaux',
      category: 'healthcare',
      technologies: ['.NET/C#', 'jQuery', 'SQL Server', 'Windows Forms'],
      status: 'completed',
      year: 2020,
      duration: '6 mois',
      complexity: 'Élevée',
      icon: Database
    },
    {
      id: 'signature-verification',
      title: 'Vérification de Signatures',
      description: 'Application J2EE de vérification de signatures sur tablette Wacom',
      category: 'personal',
      technologies: ['J2EE', 'Spring', 'JSF', 'Angular', 'Wacom SDK'],
      status: 'completed',
      year: 2018,
      duration: '6 mois',
      complexity: 'Très élevée',
      icon: Shield
    },
    {
      id: 'carpool-platform',
      title: 'Plateforme de Covoiturage',
      description: 'Solution Symfony + AngularJS avec méthodologie Agile SCRUM',
      category: 'enterprise',
      technologies: ['Symfony', 'AngularJS', 'MySQL', 'REST API'],
      status: 'completed',
      year: 2019,
      duration: '4 mois',
      complexity: 'Moyenne',
      icon: Users
    }
  ];

  const relatedProjects = allProjects.filter(project => project.id !== currentProjectId);

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-900 mb-8">
        Autres Projets qui Pourraient Vous Intéresser
      </h3>
      
      {relatedProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {relatedProjects.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-2xl">
          <p className="text-gray-600">
            Aucun autre projet disponible pour le moment.
          </p>
        </div>
      )}
    </div>
  );
}