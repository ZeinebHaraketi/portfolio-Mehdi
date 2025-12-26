export interface Project {
  id: number | string;
  title: string;
  description: string;
  technologies: string[];
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  icon: string;
  category: 'healthcare' | 'enterprise' | 'integration' | 'personal';
  year: number;
  duration: string;
  complexity: 'Très élevée' | 'Élevée' | 'Moyenne' | 'Faible';
  status: 'completed' | 'in-progress' | 'planned';
}

export interface Category {
  id: string;
  label: string;
  count: number;
  icon: string;
  description: string;
}