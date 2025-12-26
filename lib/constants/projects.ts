import { Project } from '@/lib/types/project';

export const ALL_PROJECTS: Project[] = [
  {
    id: 'pharma-management',
    title: 'Système de Gestion Pharmaceutique',
    description: 'Application .NET/C# complète pour la gestion de cabinets médicaux avec comptabilité, historique patients, rendez-vous et ordonnances.',
    technologies: ['.NET/C#', 'jQuery', 'SQL Server', 'Windows Forms', 'Entity Framework'],
    tags: ['Healthcare', 'Enterprise', '.NET', 'Full-Stack'],
    githubUrl: '#',
    liveUrl: '#',
    icon: '🏥',
    category: 'healthcare',
    year: 2020,
    duration: '6 mois',
    complexity: 'Élevée',
    status: 'completed'
  },
  {
    id: 'signature-verification',
    title: 'Vérification de Signatures',
    description: 'Application J2EE de vérification de signatures sur tablette Wacom - Projet de Fin d\'Études avec algorithmes de reconnaissance avancés.',
    technologies: ['J2EE', 'Spring', 'Hibernate', 'JSF', 'Angular', 'Wacom SDK'],
    tags: ['Academic', 'PFE', 'J2EE', 'Biométrie'],
    githubUrl: '#',
    liveUrl: '#',
    icon: '✍️',
    category: 'personal',
    year: 2018,
    duration: '6 mois',
    complexity: 'Très élevée',
    status: 'completed'
  },
  {
    id: 'carpool-platform',
    title: 'Plateforme de Covoiturage',
    description: 'Solution Symfony + AngularJS pour une plateforme de covoiturage d\'entreprise avec réservations en temps réel et gestion des trajets.',
    technologies: ['Symfony', 'AngularJS', 'MySQL', 'REST API', 'WebSocket'],
    tags: ['Enterprise', 'Web App', 'Symfony', 'Angular'],
    githubUrl: '#',
    liveUrl: '#',
    icon: '🚗',
    category: 'enterprise',
    year: 2019,
    duration: '4 mois',
    complexity: 'Moyenne',
    status: 'completed'
  },
  {
    id: 'social-security',
    title: 'Sécurité Sociale Digitale',
    description: 'Plateforme ASP.NET MVC pour la gestion numérique des dossiers sociaux avec workflow de validation et interface responsive.',
    technologies: ['ASP.NET MVC', 'AngularJS', 'Entity Framework', 'Azure', 'SQL Server'],
    tags: ['Healthcare', 'Government', '.NET', 'Cloud'],
    githubUrl: '#',
    liveUrl: '#',
    icon: '🏛️',
    category: 'healthcare',
    year: 2019,
    duration: '5 mois',
    complexity: 'Élevée',
    status: 'completed'
  },
  {
    id: 'knowledge-exchange',
    title: 'Plateforme d\'Échange de Connaissances',
    description: 'Application J2EE basée sur Spring et JSF (PrimeFaces) pour le partage de connaissances techniques au sein d\'une organisation.',
    technologies: ['J2EE', 'Spring', 'JSF', 'Hibernate', 'PostgreSQL', 'PrimeFaces'],
    tags: ['Enterprise', 'Knowledge', 'J2EE', 'Collaboration'],
    githubUrl: '#',
    liveUrl: '#',
    icon: '🧠',
    category: 'enterprise',
    year: 2018,
    duration: '6 mois',
    complexity: 'Moyenne',
    status: 'completed'
  },
  {
    id: 'sap-ad-integration',
    title: 'Intégration SAP/Active Directory',
    description: 'Administration et intégration des systèmes SAP et Active Directory pour une entreprise pharmaceutique avec automatisation des processus.',
    technologies: ['SAP', 'Active Directory', 'PowerShell', 'Cisco Tools', 'LDAP'],
    tags: ['Integration', 'Enterprise', 'SAP', 'AD'],
    githubUrl: '#',
    liveUrl: '#',
    icon: '🔌',
    category: 'integration',
    year: 2020,
    duration: '3 mois',
    complexity: 'Élevée',
    status: 'completed'
  },
  {
    id: 'auto-cad-layout',
    title: 'Mise à Jour Layout Usine',
    description: 'Mise à jour de la layout d\'usine avec AutoCAD et développement d\'une solution d\'impression jet d\'encre sur composants électroniques.',
    technologies: ['AutoCAD', 'C#', 'Inkjet Printing', 'Inventory Management', '.NET'],
    tags: ['Integration', 'Manufacturing', 'AutoCAD', '.NET'],
    githubUrl: '#',
    liveUrl: '#',
    icon: '🏭',
    category: 'integration',
    year: 2017,
    duration: '3 mois',
    complexity: 'Moyenne',
    status: 'completed'
  },
  {
    id: 'agile-training',
    title: 'Formation Agile & Outils',
    description: 'Formation d\'équipes techniques sur les méthodologies Agile, outils de collaboration et bonnes pratiques de développement.',
    technologies: ['SCRUM', 'Jira', 'Confluence', 'Git', 'CI/CD', 'Docker'],
    tags: ['Enterprise', 'Training', 'Agile', 'DevOps'],
    githubUrl: '#',
    liveUrl: '#',
    icon: '👨‍🏫',
    category: 'enterprise',
    year: 2021,
    duration: '2 mois',
    complexity: 'Moyenne',
    status: 'completed'
  }
];

// Fonctions utilitaires pour manipuler les projets
export const getProjectById = (id: string | number): Project | undefined => {
  return ALL_PROJECTS.find(project => 
    project.id.toString() === id.toString()
  );
};

export const getProjectsByCategory = (category: string): Project[] => {
  if (category === 'all') return ALL_PROJECTS;
  return ALL_PROJECTS.filter(project => project.category === category);
};

export const getProjectsCountByCategory = () => {
  const counts: Record<string, number> = {};
  ALL_PROJECTS.forEach(project => {
    counts[project.category] = (counts[project.category] || 0) + 1;
  });
  return counts;
};