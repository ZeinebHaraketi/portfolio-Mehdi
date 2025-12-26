import FrameworkNavigation from '@/components/framework/FrameworkNavigation';
import { Rocket, Activity, Wrench, Cloud, Server, Shield } from 'lucide-react';

const deploymentModules = [
  {
    title: 'CI/CD Pipelines',
    description: 'Automatisation complète du déploiement',
    icon: Rocket,
    color: 'orange',
    features: [
      'Intégration Continue',
      'Déploiement Continu',
      'Tests Automatisés',
      'Rollback Automatique'
    ],
    tools: ['Jenkins', 'GitLab CI', 'GitHub Actions', 'Azure DevOps']
  },
  {
    title: 'Monitoring',
    description: 'Surveillance et métriques en temps réel',
    icon: Activity,
    color: 'blue',
    features: [
      'Performance Monitoring',
      'Error Tracking',
      'Log Management',
      'Alerting System'
    ],
    tools: ['Grafana', 'Prometheus', 'ELK Stack', 'New Relic']
  },
  {
    title: 'Maintenance',
    description: 'Maintenance évolutive et corrective',
    icon: Wrench,
    color: 'green',
    features: [
      'Updates & Patches',
      'Performance Tuning',
      'Security Updates',
      'Backup & Recovery'
    ],
    tools: ['Docker', 'Kubernetes', 'Ansible', 'Terraform']
  }
];

const deploymentStats = [
  { label: 'Déploiements réussis', value: '99.8%', icon: Shield },
  { label: 'Temps moyen de récupération', value: '< 15min', icon: Activity },
  { label: 'Disponibilité système', value: '99.95%', icon: Server },
  { label: 'Automatisation', value: '92%', icon: Cloud }
];

export default function DeploymentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-orange-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-blue-600 text-white pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-white/20 rounded-xl">
                <Rocket className="w-8 h-8" />
              </div>
              <div>
                <span className="font-mono text-sm opacity-90">SECTION 4/4</span>
                <h1 className="text-4xl md:text-5xl font-bold mt-2">
                  DEPLOYMENT SYSTEM
                </h1>
              </div>
            </div>
            
            <p className="text-xl opacity-90 max-w-3xl">
              Déploiement, surveillance et maintenance des solutions 
              pour assurer disponibilité, performance et évolutivité.
            </p>
          </div>
        </div>
      </div>

      <FrameworkNavigation />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Deployment Modules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {deploymentModules.map((module) => {
              const Icon = module.icon;
              const colorMap = {
                orange: 'bg-orange-100 text-orange-600 border-orange-200',
                blue: 'bg-blue-100 text-blue-600 border-blue-200',
                green: 'bg-green-100 text-green-600 border-green-200'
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
                      <p className="text-gray-600">
                        {module.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Fonctionnalités :</h4>
                    <ul className="space-y-2">
                      {module.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                          <span className="text-gray-700">{feature}</span>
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

          {/* Deployment Stats */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Statistiques de Déploiement
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {deploymentStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center p-6 border border-gray-200 rounded-xl">
                    <Icon className="w-8 h-8 text-orange-600 mx-auto mb-4" />
                    <div className="text-3xl font-bold text-gray-900 mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CI/CD Pipeline Visualization */}
          <div className="bg-gradient-to-r from-orange-50 to-blue-50 border border-orange-200 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Pipeline CI/CD Complet
            </h3>
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-blue-200 mb-4">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <div className="font-semibold text-gray-900">Code Commit</div>
                <div className="text-sm text-gray-600">Git Push</div>
              </div>
              
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-green-200 mb-4">
                  <span className="text-2xl font-bold text-green-600">2</span>
                </div>
                <div className="font-semibold text-gray-900">Build</div>
                <div className="text-sm text-gray-600">Compilation & Tests</div>
              </div>
              
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-purple-200 mb-4">
                  <span className="text-2xl font-bold text-purple-600">3</span>
                </div>
                <div className="font-semibold text-gray-900">Test</div>
                <div className="text-sm text-gray-600">QA Automatisée</div>
              </div>
              
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-orange-200 mb-4">
                  <span className="text-2xl font-bold text-orange-600">4</span>
                </div>
                <div className="font-semibold text-gray-900">Deploy</div>
                <div className="text-sm text-gray-600">Staging → Production</div>
              </div>
              
              <div className="text-center">
                <div className="p-6 bg-white rounded-xl border border-red-200 mb-4">
                  <span className="text-2xl font-bold text-red-600">5</span>
                </div>
                <div className="font-semibold text-gray-900">Monitor</div>
                <div className="text-sm text-gray-600">Surveillance continue</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-orange-100 text-orange-700 rounded-full">
                <Rocket className="w-5 h-5" />
                <span className="font-mono">
                  Déploiement automatisé et fiable
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}