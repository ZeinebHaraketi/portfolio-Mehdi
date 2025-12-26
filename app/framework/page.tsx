import FrameworkNavigation from "@/components/framework/FrameworkNavigation";
import FrameworkOverview from "@/components/framework/FrameworkOverview";
import FrameworkUsage from "@/components/framework/FrameworkUsage";

import {
  Cpu,
  Code2,
  GitBranch,
  Rocket,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const frameworkSections = [
  {
    id: "core",
    title: "CORE ENGINE",
    description: "Fondations théoriques et méthodologiques",
    icon: Cpu,
    color: "blue",
    features: ["Analysis Module", "Design Patterns", "Architecture Templates"],
    link: "/framework/core",
  },
  {
    id: "modules",
    title: "DEVELOPMENT MODULES",
    description: "Modules de développement spécialisés",
    icon: Code2,
    color: "accent",
    features: [
      "Backend Development",
      "Frontend Development",
      "System Integration",
    ],
    link: "/framework/modules",
  },
  {
    id: "process",
    title: "PROCESS LAYER",
    description: "Méthodologies et gestion de projet",
    icon: GitBranch,
    color: "success",
    features: ["Agile/SCRUM", "Quality Assurance", "Team Collaboration"],
    link: "/framework/process",
  },
  {
    id: "deployment",
    title: "DEPLOYMENT SYSTEM",
    description: "Déploiement et maintenance",
    icon: Rocket,
    color: "warning",
    features: ["CI/CD Pipelines", "Monitoring", "Maintenance"],
    link: "/framework/deployment",
  },
];

const colorClasses = {
  blue: "from-blue-500 to-blue-600",
  accent: "from-purple-500 to-purple-600",
  success: "from-green-500 to-green-600",
  warning: "from-orange-500 to-orange-600",
};

export default function FrameworkPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50">
      {/* Header Hero */}
      <div className="relative overflow-hidden bg-linear-to-br from-blue-50 to-purple-50 pt-24 pb-16">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 border border-blue-200 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="font-mono text-sm text-blue-600 font-bold">
                HARAKATI ENGINEERING FRAMEWORK
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-gray-900">Framework d&apos;</span>
              <span className="text-blue-600">Ingénierie Logicielle</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Une méthodologie structurée et éprouvée pour la conception, le
              développement et le déploiement de solutions logicielles
              d&apos;entreprise.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <div className="px-4 py-2 bg-white border border-gray-200 rounded-full">
                <span className="font-mono text-sm text-gray-700">
                  Version 2.1
                </span>
              </div>
              <div className="px-4 py-2 bg-white border border-gray-200 rounded-full">
                <span className="font-mono text-sm text-gray-700">
                  Production Ready
                </span>
              </div>
              <div className="px-4 py-2 bg-white border border-gray-200 rounded-full">
                <span className="font-mono text-sm text-gray-700">
                  Enterprise Grade
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Framework */}
      <FrameworkNavigation />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Sections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {frameworkSections.map((section) => {
              const Icon = section.icon;
              const gradient =
                colorClasses[section.color as keyof typeof colorClasses];

              return (
                <Link key={section.id} href={section.link} className="group">
                  <div className="h-full bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-2xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-start gap-4 mb-6">
                      <div
                        className={`p-4 rounded-xl bg-linear-to-br ${gradient}`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">
                          {section.title}
                        </h2>
                        <p className="text-gray-600">{section.description}</p>
                      </div>
                      <div className="text-blue-500 group-hover:translate-x-2 transition-transform">
                        →
                      </div>
                    </div>

                    <div className="space-y-3">
                      {section.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="font-mono text-sm text-gray-700">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-mono text-gray-500">
                          Cliquez pour explorer
                        </span>
                        <span className="text-xs font-mono px-3 py-1 bg-blue-50 text-blue-600 rounded-full">
                          {section.id.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Framework Overview */}
          <FrameworkOverview />

          {/* Usage Example */}
          <FrameworkUsage />
        </div>
      </div>

      <div className="mt-16 text-center">
        <h3 className="text-3xl font-bold text-gray-900 mb-6">
          Applications Réelles
        </h3>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Découvrez comment ce framework a été appliqué dans des projets
          concrets.
        </p>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-8 py-3 bg-linear-to-r from-blue-600 to-purple-600 text-white font-mono rounded-lg hover:opacity-90 transition-all"
        >
          <span>EXPLORER LES PROJETS</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      {/* Stats Footer */}
      <div className="bg-linear-to-r from-blue-50 to-purple-50 border-t border-gray-200">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">6+</div>
                <div className="text-sm font-mono text-gray-600">
                  Années d&apos;expérience
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">
                  12+
                </div>
                <div className="text-sm font-mono text-gray-600">
                  Projets réalisés
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">8+</div>
                <div className="text-sm font-mono text-gray-600">
                  Technologies maîtrisées
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">
                  100%
                </div>
                <div className="text-sm font-mono text-gray-600">
                  Satisfaction client
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
