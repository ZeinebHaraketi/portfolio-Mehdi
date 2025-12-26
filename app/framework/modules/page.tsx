import FrameworkNavigation from '@/components/framework/FrameworkNavigation';
import { Server, Monitor, Database, Code, Cpu, Zap } from 'lucide-react';

const developmentModules = [
  {
    category: 'Backend',
    description: 'Développement côté serveur et APIs',
    icon: Server,
    color: 'blue',
    technologies: [
      { name: 'Java/Spring', level: 95, projects: 8 },
      { name: '.NET/C#', level: 88, projects: 6 },
      { name: 'Symfony', level: 82, projects: 4 },
      { name: 'Node.js', level: 75, projects: 3 }
    ],
    features: [
      'APIs RESTful & GraphQL',
      'Microservices Architecture',
      'Authentication & Authorization',
      'Database Management'
    ]
  },
  {
    category: 'Frontend',
    description: 'Interfaces utilisateur et expérience client',
    icon: Monitor,
    color: 'purple',
    technologies: [
      { name: 'Angular', level: 90, projects: 7 },
      { name: 'JSF/PrimeFaces', level: 85, projects: 5 },
      { name: 'jQuery', level: 80, projects: 6 },
      { name: 'React', level: 70, projects: 3 }
    ],
    features: [
      'Responsive Design',
      'State Management',
      'Component Libraries',
      'Performance Optimization'
    ]
  },
  {
    category: 'Integration',
    description: 'Intégration systèmes et outils d\'entreprise',
    icon: Database,
    color: 'green',
    technologies: [
      { name: 'SAP Administration', level: 88, projects: 4 },
      { name: 'Active Directory', level: 92, projects: 5 },
      { name: 'Cisco Tools', level: 85, projects: 3 },
      { name: 'REST/SOAP APIs', level: 90, projects: 10 }
    ],
    features: [
      'System Integration',
      'Data Migration',
      'API Gateway',
      'Middleware Solutions'
    ]
  }
];

const projects = [
  {
    title: 'Système Pharmaceutique',
    description: 'Application .NET/C# de gestion complète',
    technologies: ['.NET', 'jQuery', 'SQL Server'],
    category: 'backend'
  },
  {
    title: 'Plateforme Covoiturage',
    description: 'Symfony + AngularJS avec Agile SCRUM',
    technologies: ['Symfony', 'AngularJS', 'MySQL'],
    category: 'fullstack'
  },
  {
    title: 'Intégration SAP/AD',
    description: 'Administration et intégration systèmes',
    technologies: ['SAP', 'Active Directory', 'Cisco'],
    category: 'integration'
  }
];

export default function ModulesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-white/20 rounded-xl">
                <Code className="w-8 h-8" />
              </div>
              <div>
                <span className="font-mono text-sm opacity-90">SECTION 2/4</span>
                <h1 className="text-4xl md:text-5xl font-bold mt-2">
                  DEVELOPMENT MODULES
                </h1>
              </div>
            </div>
            
            <p className="text-xl opacity-90 max-w-3xl">
              Modules de développement spécialisés pour la construction d&apos;applications 
              complètes, des APIs backend aux interfaces utilisateur modernes.
            </p>
          </div>
        </div>
      </div>

      <FrameworkNavigation />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Modules Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {developmentModules.map((module) => {
              const Icon = module.icon;
              const colorMap = {
                blue: 'bg-blue-100 text-blue-600',
                purple: 'bg-purple-100 text-purple-600',
                green: 'bg-green-100 text-green-600'
              };
              
              return (
                <div key={module.category} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-4 rounded-xl ${colorMap[module.color as keyof typeof colorMap]}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {module.category}
                      </h3>
                      <p className="text-gray-600">
                        {module.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Technologies avec niveau */}
                  <div className="space-y-4 mb-6">
                    <h4 className="font-semibold text-gray-900">Expertise Technique :</h4>
                    {module.technologies.map((tech) => (
                      <div key={tech.name} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-mono text-sm text-gray-700">{tech.name}</span>
                          <span className="text-sm text-gray-500">{tech.level}%</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${tech.level}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-gray-500">
                          {tech.projects} projets réalisés
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Features */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Fonctionnalités :</h4>
                    <div className="space-y-2">
                      {module.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-blue-500" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Projects Showcase */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Projets Réalisés
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div key={project.title} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm font-mono text-gray-500 uppercase">
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Integration Diagram */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Architecture d&apos;Intégration
            </h3>
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-blue-200 mb-4">
                  <Server className="w-12 h-12 text-blue-600 mx-auto" />
                </div>
                <div className="font-mono text-gray-900">Backend Services</div>
              </div>
              
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-purple-200 mb-4">
                  <Database className="w-12 h-12 text-purple-600 mx-auto" />
                </div>
                <div className="font-mono text-gray-900">Data Layer</div>
              </div>
              
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-green-200 mb-4">
                  <Cpu className="w-12 h-12 text-green-600 mx-auto" />
                </div>
                <div className="font-mono text-gray-900">Integration Layer</div>
              </div>
              
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-orange-200 mb-4">
                  <Monitor className="w-12 h-12 text-orange-600 mx-auto" />
                </div>
                <div className="font-mono text-gray-900">Frontend UI</div>
              </div>
            </div>
            
            <div className="mt-8 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full">
                <Zap className="w-4 h-4" />
                <span className="font-mono text-sm">Intégration complète et homogène</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}