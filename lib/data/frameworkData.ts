export interface FrameworkComponent {
  id: string;
  title: string;
  description: string;
  modules: Array<{
    name: string;
    description: string;
    technologies: string[];
    icon: string;
  }>;
}

export const frameworkData: FrameworkComponent[] = [
  {
    id: "core",
    title: "CORE ENGINE",
    description: "Fondations théoriques et méthodologiques",
    modules: [
      {
        name: "Analysis Module",
        description: "Analyse des besoins et conception de solutions",
        technologies: ["UML", "Use Cases", "User Stories"],
        icon: "analysis"
      },
      {
        name: "Design Patterns",
        description: "Application de patterns éprouvés",
        technologies: ["Singleton", "Factory", "Observer", "Strategy"],
        icon: "patterns"
      },
      {
        name: "Architecture Templates",
        description: "Modèles d'architecture pré-définis",
        technologies: ["Layered", "Microservices", "Event-Driven"],
        icon: "architecture"
      }
    ]
  },
  {
    id: "development",
    title: "DEVELOPMENT MODULES",
    description: "Modules de développement spécialisés",
    modules: [
      {
        name: "Backend",
        description: "Développement côté serveur et APIs",
        technologies: ["Java/Spring", ".NET/C#", "Symfony"],
        icon: "backend"
      },
      {
        name: "Frontend",
        description: "Interfaces utilisateur et expérience client",
        technologies: ["Angular", "JSF", "jQuery"],
        icon: "frontend"
      },
      {
        name: "Integration",
        description: "Intégration systèmes et outils d'entreprise",
        technologies: ["SAP", "Active Directory", "Cisco Tools"],
        icon: "integration"
      }
    ]
  },
  {
    id: "process",
    title: "PROCESS LAYER",
    description: "Méthodologies et gestion de projet",
    modules: [
      {
        name: "Agile/SCRUM Implementation",
        description: "Mise en œuvre de méthodes agiles",
        technologies: ["SCRUM", "Sprints", "Retrospectives"],
        icon: "agile"
      },
      {
        name: "Quality Assurance",
        description: "Assurance qualité et tests",
        technologies: ["Unit Testing", "Integration Testing", "Code Review"],
        icon: "quality"
      },
      {
        name: "Team Collaboration",
        description: "Travail d'équipe et collaboration",
        technologies: ["Git", "Code Sharing", "Pair Programming"],
        icon: "collaboration"
      }
    ]
  },
  {
    id: "deployment",
    title: "DEPLOYMENT SYSTEM",
    description: "Déploiement et maintenance",
    modules: [
      {
        name: "CI/CD Pipelines",
        description: "Automatisation du déploiement",
        technologies: ["Jenkins", "GitLab CI", "Docker"],
        icon: "cicd"
      },
      {
        name: "Monitoring",
        description: "Surveillance et métriques",
        technologies: ["Grafana", "Prometheus", "Logging"],
        icon: "monitoring"
      },
      {
        name: "Maintenance",
        description: "Maintenance et évolution",
        technologies: ["Updates", "Patches", "Performance Tuning"],
        icon: "maintenance"
      }
    ]
  }
];

export const usageExample = `// HARAKATI ENGINEERING FRAMEWORK v2.1
import { HarakatiEngine } from '@mehdi/hef';

const config = {
  requirements: {
    domain: 'Healthcare',
    complexity: 'Enterprise',
    teamSize: 5
  },
  constraints: {
    timeline: '6 months',
    budget: 'Optimized',
    quality: 'Production Grade'
  }
};

const project = new HarakatiEngine(config);

// Build the solution
const solution = await project.build({
  backend: 'Java/Spring',
  frontend: 'Angular',
  database: 'PostgreSQL',
  deployment: 'Docker + Kubernetes'
});

console.log(solution.status); // "READY FOR DEPLOYMENT"
`;