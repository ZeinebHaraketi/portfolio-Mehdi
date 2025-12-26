import FrameworkNavigation from '@/components/framework/FrameworkNavigation';
import { Brain, Target, Layout, FileCode, Cpu, Zap } from 'lucide-react';

const coreModules = [
  {
    title: 'Analysis Module',
    description: 'Analyse des besoins et conception de solutions adaptées',
    icon: Brain,
    color: 'blue',
    features: [
      'Analyse des exigences métier',
      'Spécifications techniques détaillées',
      'User Stories et Use Cases',
      'Wireframes et maquettes'
    ],
    technologies: ['UML', 'BPMN', 'User Stories', 'Mockups']
  },
  {
    title: 'Design Patterns',
    description: 'Application de patterns éprouvés pour des architectures robustes',
    icon: Target,
    color: 'purple',
    features: [
      'Patterns de création (Factory, Singleton)',
      'Patterns structurels (Adapter, Composite)',
      'Patterns comportementaux (Observer, Strategy)',
      'Patterns architecturaux (MVC, Layered)'
    ],
    technologies: ['GoF Patterns', 'Architecture Patterns', 'Enterprise Patterns']
  },
  {
    title: 'Architecture Templates',
    description: 'Modèles d’architecture pré-définis pour un démarrage rapide',
    icon: Layout,
    color: 'green',
    features: [
      'Architecture en couches',
      'Microservices prêts à l’emploi',
      'Modèles événementiels',
      'Templates de sécurité'
    ],
    technologies: ['Layered', 'Microservices', 'Event-Driven', 'CQRS']
  }
];

const methodologies = [
  {
    name: 'Approche Systémique',
    description: 'Vision holistique des systèmes informatiques',
    icon: Cpu
  },
  {
    name: 'Design Thinking',
    description: 'Centré sur l’utilisateur et l’expérience',
    icon: Brain
  },
  {
    name: 'Prototypage Rapide',
    description: 'Validation itérative des concepts',
    icon: Zap
  },
  {
    name: 'Documentation Technique',
    description: 'Documentation exhaustive et maintenable',
    icon: FileCode
  }
];

export default function CorePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-white/20 rounded-xl">
                <Cpu className="w-8 h-8" />
              </div>
              <div>
                <span className="font-mono text-sm opacity-90">SECTION 1/4</span>
                <h1 className="text-4xl md:text-5xl font-bold mt-2">
                  CORE ENGINE
                </h1>
              </div>
            </div>
            
            <p className="text-xl opacity-90 max-w-3xl">
              Fondations théoriques et méthodologiques pour des solutions logicielles robustes, 
              évolutives et maintenables. Le moteur conceptuel du framework.
            </p>
          </div>
        </div>
      </div>

      <FrameworkNavigation />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Modules Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {coreModules.map((module) => {
              const Icon = module.icon;
              const colorMap = {
                blue: 'bg-blue-100 text-blue-600 border-blue-200',
                purple: 'bg-purple-100 text-purple-600 border-purple-200',
                green: 'bg-green-100 text-green-600 border-green-200'
              };
              
              return (
                <div key={module.title} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                  <div className={`inline-flex p-4 rounded-xl mb-6 ${colorMap[module.color as keyof typeof colorMap]}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {module.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6">
                    {module.description}
                  </p>
                  
                  <div className="space-y-4 mb-6">
                    <h4 className="font-semibold text-gray-900">Fonctionnalités :</h4>
                    <ul className="space-y-2">
                      {module.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2"></div>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Technologies :</h4>
                    <div className="flex flex-wrap gap-2">
                      {module.technologies.map((tech) => (
                        <span key={tech} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Methodologies */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Méthodologies d&apos;Ingénierie
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {methodologies.map((method) => {
                const Icon = method.icon;
                return (
                  <div key={method.name} className="text-center">
                    <div className="inline-flex p-4 bg-blue-50 rounded-xl mb-4">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {method.name}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {method.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Use Case */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Cas d&apos;Application : Projet de Fin d&apos;Études
                </h3>
                <p className="text-gray-700 mb-4">
                  Application de vérification de signatures sur tablette graphique Wacom.
                  Le Core Engine a permis une analyse précise des besoins, 
                  la sélection des design patterns adaptés et la définition 
                  d&apos;une architecture robuste.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                    Analyse exhaustive
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full">
                    Patterns adaptés
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                    Architecture scalable
                  </span>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
                  <div className="text-sm text-gray-600">Précision du système</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}