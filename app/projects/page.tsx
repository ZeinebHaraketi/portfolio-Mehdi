"use client"
import ProjectsNavigation from '@/components/projects/ProjectsNavigation';
import ProjectCard from '@/components/projects/ProjectCard';
import ProjectsFilter from '@/components/projects/ProjectsFilter';
import ProjectsStats from '@/components/projects/ProjectsStats';
import { Code2 } from 'lucide-react';

// Import des constantes
import { 
  ALL_PROJECTS, 
  CATEGORIES 
} from '@/lib/constants';
import { useState } from 'react';

export default function ProjectsPage() {
    const [activeFilter, setActiveFilter] = useState<string>('all');

  // Filtrer les projets basé sur le filtre actif
  const filteredProjects = activeFilter === 'all' 
    ? ALL_PROJECTS 
    : ALL_PROJECTS.filter(project => project.category === activeFilter);
    
  return (
    <div className="min-h-screen bg-linear-to-b from-engineering-white to-engineering-gray/10">
      {/* Header Hero */}
      <div className="relative overflow-hidden bg-linear-to-br from-engineering-blue/5 to-engineering-accent/5 pt-24 pb-16">
        <div className="absolute top-0 right-0 w-64 h-64 bg-engineering-blue/10 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-engineering-accent/10 rounded-full blur-3xl opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-engineering-blue/10 border border-engineering-blue/20 rounded-full mb-6">
              <Code2 className="w-4 h-4 text-engineering-blue" />
              <span className="font-mono text-sm text-engineering-blue font-bold">
                PORTFOLIO TECHNIQUE
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-engineering-dark">Projets</span>
              <span className="text-engineering-blue"> Réalisés</span>
            </h1>
            
            <p className="text-xl text-engineering-dark/60 mb-8 max-w-3xl mx-auto">
              Découvrez une sélection de mes réalisations techniques mettant en œuvre 
              diverses technologies, architectures et méthodologies de développement.
            </p>
            
            <ProjectsStats />
          </div>
        </div>
      </div>

      <ProjectsNavigation />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Introduction */}
          <div className="bg-engineering-white border border-engineering-gray rounded-2xl p-8 mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-bold text-engineering-dark mb-4">
                  Expertise Technique Diversifiée
                </h2>
                <p className="text-engineering-dark/70 mb-6">
                  {activeFilter === 'all' ? (
                    <>Découvrez mes {ALL_PROJECTS.length} projets réalisés dans différents secteurs.</>
                  ) : activeFilter === 'healthcare' ? (
                    <>Spécialisé dans les solutions santé et pharmaceutiques.</>
                  ) : activeFilter === 'enterprise' ? (
                    <>Expert en applications d&apos;entreprise robustes et scalables.</>
                  ) : activeFilter === 'integration' ? (
                    <>Spécialiste en intégration de systèmes d&apos;information.</>
                  ) : (
                    <>Projets académiques et de recherche innovants.</>
                  )}
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="px-4 py-2 bg-engineering-blue/10 text-engineering-blue rounded-full font-mono text-sm">
                    {filteredProjects.length} projet{filteredProjects.length > 1 ? 's' : ''}
                  </div>
                  <div className="px-4 py-2 bg-engineering-success/10 text-engineering-success rounded-full font-mono text-sm">
                    Filtré
                  </div>
                </div>
              </div>
              
              <div className="bg-linear-to-br from-engineering-blue/5 to-engineering-accent/5 border border-engineering-blue/20 rounded-xl p-6">
                <h3 className="font-mono font-bold text-engineering-dark mb-4">
                  Filtre actif
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-engineering-dark">Catégorie</span>
                    <span className="text-xs font-mono bg-engineering-blue/10 text-engineering-blue px-2 py-1 rounded">
                      {CATEGORIES.find(c => c.id === activeFilter)?.label || 'Tous'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-engineering-dark">Projets affichés</span>
                    <span className="text-xs font-mono bg-engineering-success/10 text-engineering-success px-2 py-1 rounded">
                      {filteredProjects.length}/{ALL_PROJECTS.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
  {/* Filter Section */}
          <ProjectsFilter 
            categories={CATEGORIES} 
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-engineering-gray/20 rounded-2xl mb-16">
              <div className="max-w-md mx-auto">
                <div className="p-6 bg-engineering-white rounded-2xl inline-flex mb-6">
                  <span className="text-4xl">🔍</span>
                </div>
                <h3 className="text-2xl font-bold text-engineering-dark mb-4">
                  Aucun projet trouvé
                </h3>
                <p className="text-engineering-dark/60 mb-8">
                  Aucun projet ne correspond au filtre sélectionné. 
                  Essayez avec une autre catégorie.
                </p>
                <button
                  onClick={() => setActiveFilter('all')}
                  className="px-8 py-3 bg-engineering-blue text-engineering-white font-mono rounded-lg hover:bg-engineering-blue/90 transition-colors"
                >
                  VOIR TOUS LES PROJETS
                </button>
              </div>
            </div>
          )}
{/* Stats après filtrage */}
          <div className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-engineering-white border border-engineering-gray rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-engineering-blue mb-2">
                  {filteredProjects.length}
                </div>
                <div className="text-sm text-engineering-dark/60">Projets affichés</div>
              </div>
              <div className="bg-engineering-white border border-engineering-gray rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-engineering-success mb-2">
                  {filteredProjects.filter(p => p.status === 'completed').length}
                </div>
                <div className="text-sm text-engineering-dark/60">Projets terminés</div>
              </div>
              <div className="bg-engineering-white border border-engineering-gray rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-engineering-accent mb-2">
                  {new Set(filteredProjects.flatMap(p => p.technologies)).size}
                </div>
                <div className="text-sm text-engineering-dark/60">Technologies utilisées</div>
              </div>
            </div>
          </div>

      {/* Tech Stack Footer */}
      <div className="bg-engineering-dark text-engineering-gray py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-8 text-engineering-white">
              Technologies Utilisées
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {[
                'Java/Spring',
                '.NET/C#',
                'Symfony',
                'Angular',
                'SQL Server',
                'PostgreSQL',
                'SAP',
                'Active Directory',
                'Docker',
                'Jenkins',
                'Git',
                'Agile/SCRUM'
              ].map((tech) => (
                <div key={tech} className="text-center group">
                  <div className="p-4 bg-engineering-dark border border-engineering-gray rounded-xl mb-3 hover:border-engineering-accent transition-colors">
                    <span className="font-mono text-sm text-engineering-gray group-hover:text-engineering-white">
                      {tech}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>

    </div>
    </div> 
  )}

