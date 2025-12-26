import React from 'react';
import { ArrowRight, Code2, Cpu, Sparkles } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-engineering-white via-engineering-gray/10 to-engineering-blue/5"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-engineering-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-engineering-blue/10 rounded-full blur-3xl"></div>
      
      <div className="relative container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-engineering-blue/10 border border-engineering-blue/30 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-engineering-blue" />
            <span className="text-sm font-mono text-engineering-blue font-bold">
              INGENIEUR INFORMATIQUE
            </span>
          </div>
          
          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-engineering-dark">MEHDI</span>{' '}
            <span className="text-engineering-blue">HARAKATI</span>
          </h1>
          
          {/* Subtitle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-engineering-gray"></div>
            <p className="text-xl text-engineering-dark/60 font-mono">
              Full-Stack Engineer & System Architect
            </p>
            <div className="h-px w-12 bg-engineering-gray"></div>
          </div>
          
          {/* Description */}
          <p className="text-lg text-engineering-dark/70 mb-12 max-w-2xl mx-auto">
            Ingénieur informatique spécialisé dans le développement d&apos;applications 
            d&apos;entreprise, l&apos;intégration de systèmes et la mise en œuvre 
            de méthodologies Agile. Passionné par les architectures techniques 
            robustes et les solutions innovantes.
          </p>
          
          {/* Tech Stack Indicators */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-engineering-success animate-pulse"></div>
              <span className="font-mono text-sm text-engineering-dark">Java/Spring</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-engineering-warning animate-pulse"></div>
              <span className="font-mono text-sm text-engineering-dark">.NET/C#</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-engineering-accent animate-pulse"></div>
              <span className="font-mono text-sm text-engineering-dark">Angular</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-engineering-blue animate-pulse"></div>
              <span className="font-mono text-sm text-engineering-dark">SAP/AD</span>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group inline-flex items-center justify-center gap-2 px-8 py-3 bg-engineering-blue text-white font-mono rounded-lg hover:bg-engineering-blue/90 transition-all hover:scale-105">
              <span>EXPLORE FRAMEWORK</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-transparent border border-engineering-gray text-engineering-dark font-mono rounded-lg hover:bg-engineering-gray/20 transition-all">
              <Code2 className="w-4 h-4" />
              <span>VIEW PROJECTS</span>
            </button>
          </div>
        </div>
        
        {/* Floating Icons */}
        <div className="hidden lg:block">
          <div className="absolute top-1/4 left-10 animate-float">
            <Cpu className="w-8 h-8 text-engineering-blue/30" />
          </div>
          <div className="absolute top-1/3 right-20 animate-float" style={{ animationDelay: '1s' }}>
            <Code2 className="w-8 h-8 text-engineering-accent/30" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;