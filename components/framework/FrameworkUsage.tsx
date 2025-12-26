export default function FrameworkUsage() {
  const codeExample = `// HARAKATI ENGINEERING FRAMEWORK v2.1
import { HarakatiEngine } from '@mehdi/hef';

// Configuration du projet
const projectConfig = {
  domain: 'Healthcare',
  complexity: 'Enterprise',
  teamSize: 5,
  timeline: '6 months',
  quality: 'Production Grade'
};

// Initialisation du framework
const engine = new HarakatiEngine(projectConfig);

// Construction de la solution
const solution = await engine.build({
  backend: {
    framework: 'Java/Spring',
    database: 'PostgreSQL',
    cache: 'Redis'
  },
  frontend: {
    framework: 'Angular',
    styling: 'Tailwind CSS',
    state: 'NgRx'
  },
  deployment: {
    platform: 'Kubernetes',
    monitoring: 'Prometheus + Grafana',
    ciCd: 'GitLab CI'
  }
});

// Vérification et déploiement
if (solution.validate()) {
  await solution.deploy();
  console.log('✅ Solution déployée avec succès!');
}`;

  return (
    <div className="bg-linear-to-r from-gray-900 to-gray-800 text-gray-100 rounded-2xl p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold mb-2">
            Exemple d&apos;Utilisation
          </h3>
          <p className="text-gray-400">
            Intégration du framework dans un projet réel
          </p>
        </div>
        <div className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-full">
          <span className="font-mono text-sm">TypeScript</span>
        </div>
      </div>
      
      <div className="bg-black/50 rounded-xl p-6 mb-6">
        <pre className="font-mono text-sm overflow-x-auto">
          <code className="text-gray-300">{codeExample}</code>
        </pre>
      </div>
      
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm font-mono text-gray-400">
              Framework prêt à l&apos;emploi
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span className="text-sm font-mono text-gray-400">
              Documentation complète disponible
            </span>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button className="px-6 py-3 bg-blue-600 text-white font-mono text-sm rounded-lg hover:bg-blue-700 transition-colors">
            COPIER LE CODE
          </button>
          <button className="px-6 py-3 bg-gray-800 border border-gray-700 text-gray-300 font-mono text-sm rounded-lg hover:bg-gray-700 transition-colors">
            VOIR LA DOC
          </button>
        </div>
      </div>
    </div>
  );
}