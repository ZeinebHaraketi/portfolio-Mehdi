import FrameworkNavigation from '@/components/framework/FrameworkNavigation';
import { GitBranch, Shield, Users, CheckCircle, Clock, BarChart } from 'lucide-react';

const processModules = [
  {
    title: 'Agile/SCRUM Implementation',
    description: 'Mise en œuvre de méthodes agiles pour un développement itératif et collaboratif',
    icon: GitBranch,
    color: 'green',
    practices: [
      'Sprints de 2 semaines',
      'Daily Stand-ups',
      'Sprint Planning & Review',
      'Retrospectives'
    ],
    tools: ['Jira', 'Trello', 'Azure DevOps', 'GitLab']
  },
  {
    title: 'Quality Assurance',
    description: 'Assurance qualité et validation des solutions déployées',
    icon: Shield,
    color: 'blue',
    practices: [
      'Unit Testing (JUnit, NUnit)',
      'Integration Testing',
      'Code Review systématique',
      'Performance Testing'
    ],
    tools: ['SonarQube', 'Postman', 'Selenium', 'JMeter']
  },
  {
    title: 'Team Collaboration',
    description: 'Travail d\'équipe efficace et partage des connaissances',
    icon: Users,
    color: 'purple',
    practices: [
      'Pair Programming',
      'Knowledge Sharing Sessions',
      'Documentation collaborative',
      'Mentoring & Coaching'
    ],
    tools: ['Git', 'Confluence', 'Slack', 'Microsoft Teams']
  }
];

const agileMetrics = [
  { metric: 'Sprint Completion', value: 98, unit: '%', icon: CheckCircle },
  { metric: 'Code Coverage', value: 95, unit: '%', icon: Shield },
  { metric: 'Bug Resolution Time', value: 24, unit: 'h', icon: Clock },
  { metric: 'Team Velocity', value: 42, unit: 'points', icon: BarChart }
];

export default function ProcessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-white/20 rounded-xl">
                <GitBranch className="w-8 h-8" />
              </div>
              <div>
                <span className="font-mono text-sm opacity-90">SECTION 3/4</span>
                <h1 className="text-4xl md:text-5xl font-bold mt-2">
                  PROCESS LAYER
                </h1>
              </div>
            </div>
            
            <p className="text-xl opacity-90 max-w-3xl">
              Méthodologies et gestion de projet pour assurer la qualité, 
              la collaboration et la livraison efficace des solutions.
            </p>
          </div>
        </div>
      </div>

      <FrameworkNavigation />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Process Modules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {processModules.map((module) => {
              const Icon = module.icon;
              const colorMap = {
                green: 'bg-green-100 text-green-600 border-green-200',
                blue: 'bg-blue-100 text-blue-600 border-blue-200',
                purple: 'bg-purple-100 text-purple-600 border-purple-200'
              };
              
              return (
                <div key={module.title} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-4 rounded-xl border ${colorMap[module.color as keyof typeof colorMap]}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {module.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {module.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Practices */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Pratiques :</h4>
                    <ul className="space-y-2">
                      {module.practices.map((practice) => (
                        <li key={practice} className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                          <span className="text-gray-700">{practice}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Tools */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Outils :</h4>
                    <div className="flex flex-wrap gap-2">
                      {module.tools.map((tool) => (
                        <span key={tool} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-mono">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Agile Metrics */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Métriques Agiles
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {agileMetrics.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.metric} className="text-center p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                    <Icon className="w-8 h-8 text-green-600 mx-auto mb-4" />
                    <div className="text-3xl font-bold text-gray-900 mb-2">
                      {item.value}
                      <span className="text-lg text-gray-600">{item.unit}</span>
                    </div>
                    <div className="text-sm text-gray-600 font-mono">
                      {item.metric}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SCRUM Process Flow */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Cycle de Développement SCRUM
            </h3>
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-green-200 mb-4">
                  <span className="text-2xl font-bold text-green-600">1</span>
                </div>
                <div className="font-semibold text-gray-900">Backlog Grooming</div>
              </div>
              
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-blue-200 mb-4">
                  <span className="text-2xl font-bold text-blue-600">2</span>
                </div>
                <div className="font-semibold text-gray-900">Sprint Planning</div>
              </div>
              
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-purple-200 mb-4">
                  <span className="text-2xl font-bold text-purple-600">3</span>
                </div>
                <div className="font-semibold text-gray-900">Daily Development</div>
              </div>
              
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-orange-200 mb-4">
                  <span className="text-2xl font-bold text-orange-600">4</span>
                </div>
                <div className="font-semibold text-gray-900">Sprint Review</div>
              </div>
              
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-red-200 mb-4">
                  <span className="text-2xl font-bold text-red-600">5</span>
                </div>
                <div className="font-semibold text-gray-900">Retrospective</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-green-100 text-green-700 rounded-full">
                <Users className="w-5 h-5" />
                <span className="font-mono">
                  Process itératif et collaboratif éprouvé
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}