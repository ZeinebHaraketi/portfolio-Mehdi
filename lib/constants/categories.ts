import { Category } from '@/lib/types/project';
import { ALL_PROJECTS } from './projects';

// Calculer les comptes dynamiquement
const projectCounts = ALL_PROJECTS.reduce((acc, project) => {
  acc[project.category] = (acc[project.category] || 0) + 1;
  return acc;
}, {} as Record<string, number>);

export const CATEGORIES: Category[] = [
  { 
    id: 'all', 
    label: 'Tous les projets', 
    count: ALL_PROJECTS.length, 
    icon: '📁',
    description: 'Voir tous mes projets réalisés' 
  },
  { 
    id: 'healthcare', 
    label: 'Santé & Pharmacie', 
    count: projectCounts.healthcare || 0, 
    icon: '🏥',
    description: 'Solutions pour le secteur médical' 
  },
  { 
    id: 'enterprise', 
    label: 'Applications d\'Entreprise', 
    count: projectCounts.enterprise || 0, 
    icon: '🏢',
    description: 'Systèmes d\'entreprise et B2B' 
  },
  { 
    id: 'integration', 
    label: 'Intégration Systèmes', 
    count: projectCounts.integration || 0, 
    icon: '🔌',
    description: 'Intégration et administration SI' 
  },
  { 
    id: 'personal', 
    label: 'Projets Académiques', 
    count: projectCounts.personal || 0, 
    icon: '🎓',
    description: 'Projets universitaires et PFE' 
  }
];

// Fonctions utilitaires
export const getCategoryById = (id: string): Category | undefined => {
  return CATEGORIES.find(category => category.id === id);
};

export const getCategoryIcon = (categoryId: string): string => {
  const category = getCategoryById(categoryId);
  return category?.icon || '📁';
};