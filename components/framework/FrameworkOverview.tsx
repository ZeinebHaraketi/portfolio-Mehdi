export default function FrameworkOverview() {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8 mb-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">
        Vue d&apos;Ensemble du Framework
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Principes Fondamentaux
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
              <span className="text-gray-700">
                <strong>Modularité :</strong> Composants indépendants et réutilisables
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-purple-500 mt-2"></div>
              <span className="text-gray-700">
                <strong>Scalabilité :</strong> Architecture conçue pour l&apos;évolution
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
              <span className="text-gray-700">
                <strong>Maintenabilité :</strong> Code structuré et documenté
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-orange-500 mt-2"></div>
              <span className="text-gray-700">
                <strong>Sécurité :</strong> Principes security-by-design intégrés
              </span>
            </li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Avantages Clés
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <div className="font-semibold text-blue-900 mb-2">
                🚀 Rapidité de développement
              </div>
              <p className="text-blue-700 text-sm">
                Templates et patterns pré-définis accélèrent le démarrage
              </p>
            </div>
            
            <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
              <div className="font-semibold text-green-900 mb-2">
                🛡️ Qualité garantie
              </div>
              <p className="text-green-700 text-sm">
                Processus de QA intégré à chaque étape
              </p>
            </div>
            
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl">
              <div className="font-semibold text-purple-900 mb-2">
                🔄 Évolutivité native
              </div>
              <p className="text-purple-700 text-sm">
                Architecture conçue pour la croissance
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}