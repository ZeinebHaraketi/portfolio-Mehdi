import React from 'react';
import { frameworkData, usageExample } from '@/lib/data/frameworkData';
import { Terminal, Cpu, Code, GitBranch, Rocket } from 'lucide-react';

const FrameworkWindow = () => {
  const icons = {
    core: Cpu,
    development: Code,
    process: GitBranch,
    deployment: Rocket
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Terminal Header */}
      <div className="bg-engineering-gray rounded-t-2xl p-4 flex items-center justify-between border-b border-engineering-gray/50">
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-engineering-blue" />
            <span className="font-mono text-sm text-engineering-dark">
              HARAKATI_ENGINEERING_FRAMEWORK v2.1
            </span>
          </div>
        </div>
        <div className="text-xs text-engineering-dark/60 font-mono">
          STATUS: <span className="text-engineering-success">OPERATIONAL</span>
        </div>
      </div>

      {/* Terminal Body */}
      <div className="bg-white rounded-b-2xl p-8 border border-engineering-gray/50 shadow-xl">
        {/* Framework Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-engineering-dark mb-2">
            HARAKATI ENGINEERING FRAMEWORK
          </h1>
          <p className="text-engineering-dark/60 font-mono">
            v2.1 | Production Ready | Enterprise Grade
          </p>
        </div>

        {/* Framework Components Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {frameworkData.map((component) => {
            const Icon = icons[component.id as keyof typeof icons];
            return (
              <div key={component.id} className="bg-engineering-white border border-engineering-gray rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-engineering-blue/10 rounded-lg">
                    <Icon className="w-6 h-6 text-engineering-blue" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-engineering-dark">
                      {component.title}
                    </h3>
                    <p className="text-sm text-engineering-dark/60">
                      {component.description}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  {component.modules.map((module, index) => (
                    <div key={module.name} className="flex items-start gap-3 p-3 bg-engineering-white border border-engineering-gray/50 rounded-lg hover:bg-engineering-gray/20 transition-colors">
                      <span className="font-mono text-sm text-engineering-blue font-bold">
                        {index + 1}.
                      </span>
                      <div className="flex-1">
                        <h4 className="font-semibold text-engineering-dark">
                          {module.name}
                        </h4>
                        <p className="text-sm text-engineering-dark/60 mt-1">
                          {module.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {module.technologies.map((tech) => (
                            <span key={tech} className="px-2 py-1 bg-engineering-blue/10 text-engineering-blue text-xs rounded font-mono">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Usage Example */}
        <div className="bg-engineering-dark rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white font-mono">
              USAGE EXAMPLE
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-xs text-engineering-gray font-mono">
                index.ts
              </span>
              <div className="w-2 h-2 rounded-full bg-engineering-success animate-pulse"></div>
            </div>
          </div>
          
          <pre className="font-mono text-sm text-engineering-gray overflow-x-auto p-4 bg-black/30 rounded-lg">
            <code>{usageExample}</code>
          </pre>
          
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-engineering-success"></div>
              <span className="text-xs text-engineering-gray">
                Framework initialized successfully
              </span>
            </div>
            <button className="px-4 py-2 bg-engineering-accent text-white text-sm font-mono rounded-lg hover:bg-engineering-accent/90 transition-colors">
              COPY CONFIG
            </button>
          </div>
        </div>

        {/* Status Footer */}
        <div className="mt-8 pt-6 border-t border-engineering-gray/30">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-engineering-success animate-pulse"></div>
                <span className="text-sm text-engineering-dark/60 font-mono">
                  SYSTEM: <span className="text-engineering-success">ONLINE</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-engineering-warning animate-pulse-slow"></div>
                <span className="text-sm text-engineering-dark/60 font-mono">
                  LOAD: <span className="text-engineering-warning">78%</span>
                </span>
              </div>
            </div>
            
            <div className="text-sm text-engineering-dark/60 font-mono">
              LAST UPDATE: {new Date().toISOString().split('T')[0]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FrameworkWindow;