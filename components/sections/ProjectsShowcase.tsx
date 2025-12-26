import React from 'react';
import { Code2, Database, Cpu, Users, Shield, Zap } from 'lucide-react';

const projects = [
  {
    title: "Système de Gestion Pharmaceutique",
    description: "Application .NET/C# de gestion complète pour cabinet médical",
    technologies: [".NET/C#", "jQuery", "SQL Server"],
    icon: Database,
    color: "blue"
  },
  {
    title: "Plateforme de Covoiturage",
    description: "Solution Symfony + AngularJS avec méthodologie Agile SCRUM",
    technologies: ["Symfony", "AngularJS", "MySQL"],
    icon: Users,
    color: "accent"
  },
  {
    title: "Vérification de Signature",
    description: "Application J2EE avec tablette graphique Wacom - Projet de fin d'études",
    technologies: ["J2EE", "Spring", "JSF", "Angular"],
    icon: Shield,
    color: "success"
  },
  {
    title: "Sécurité Sociale Digitale",
    description: "Plateforme ASP.NET MVC avec architecture moderne",
    technologies: ["ASP.NET MVC", "AngularJS", "Entity Framework"],
    icon: Zap,
    color: "warning"
  },
  {
    title: "Échange de Connaissances",
    description: "Application J2EE basée sur Spring et JSF (PrimeFaces)",
    technologies: ["J2EE", "Spring", "JSF", "Hibernate"],
    icon: Code2,
    color: "blue"
  },
  {
    title: "Intégration SAP/AD",
    description: "Administration et intégration de systèmes d'entreprise",
    technologies: ["SAP", "Active Directory", "Cisco Tools"],
    icon: Cpu,
    color: "accent"
  }
];

const ProjectsShowcase = () => {
  const colorClasses = {
    blue: "bg-engineering-blue/10 text-engineering-blue border-engineering-blue/30",
    accent: "bg-engineering-accent/10 text-engineering-accent border-engineering-accent/30",
    success: "bg-engineering-success/10 text-engineering-success border-engineering-success/30",
    warning: "bg-engineering-warning/10 text-engineering-warning border-engineering-warning/30"
  };

  return (
    <div className="bg-engineering-white py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-engineering-warning/10 border border-engineering-warning/30 rounded-full mb-4">
            <span className="text-sm font-mono text-engineering-warning font-bold">
              PROJETS REALISES
            </span>
          </div>
          <h2 className="text-4xl font-bold text-engineering-dark mb-4">
            Applications & Solutions Déployées
          </h2>
          <p className="text-engineering-dark/60 max-w-2xl mx-auto">
            Une sélection de projets techniques mettant en œuvre diverses 
            technologies et méthodologies de développement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={project.title}
                className="group bg-engineering-white border border-engineering-gray/50 rounded-xl p-6 hover:shadow-xl hover:border-engineering-blue/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-lg ${colorClasses[project.color as keyof typeof colorClasses]}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-engineering-dark mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-engineering-dark/60">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-engineering-gray/20 text-engineering-dark text-xs rounded-full font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-engineering-gray/30">
                  <span className="text-xs font-mono text-engineering-dark/40">
                    PROJET #{String(index + 1).padStart(2, '0')}
                  </span>
                  <button className="text-sm font-mono text-engineering-blue hover:text-engineering-blue/80 transition-colors group-hover:translate-x-1">
                    DÉTAILS →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectsShowcase;