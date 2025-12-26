interface ProjectDetailProps {
  project: {
    longDescription: string;
    challenges: string[];
    solutions: string[];
    results: string[];
  };
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <div className="space-y-12">
      {/* Description */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Description du Projet
        </h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 whitespace-pre-line">
            {project.longDescription}
          </p>
        </div>
      </div>

      {/* Challenges & Solutions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Défis Rencontrés
          </h3>
          <ul className="space-y-3">
            {project.challenges.map((challenge, index) => (
              <li key={index} className="flex items-start gap-3 p-4 bg-red-50 border border-red-100 rounded-xl">
                <div className="text-red-600 font-bold">!</div>
                <span className="text-gray-700">{challenge}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Solutions Implémentées
          </h3>
          <ul className="space-y-3">
            {project.solutions.map((solution, index) => (
              <li key={index} className="flex items-start gap-3 p-4 bg-green-50 border border-green-100 rounded-xl">
                <div className="text-green-600 font-bold">✓</div>
                <span className="text-gray-700">{solution}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Results */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Résultats & Impacts
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {project.results.map((result, index) => (
            <div key={index} className="p-6 bg-blue-50 border border-blue-100 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {result.split(' ')[0]}
              </div>
              <div className="text-gray-700">
                {result.split(' ').slice(1).join(' ')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}