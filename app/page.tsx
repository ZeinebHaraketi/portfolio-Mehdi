import HeroSection from '@/components/sections/HeroSection';
import FrameworkWindow from '@/components/ui/FrameworkWindow';
import ContactSection from '@/components/sections/ContactSection';
import ProjectsShowcase from '@/components/sections/ProjectsShowcase';

export default function Home() {
  return (
    <>
      <HeroSection />
      
      <div className="py-16 bg-linear-to-b from-engineering-white to-engineering-gray/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-engineering-accent/10 border border-engineering-accent/30 rounded-full mb-4">
              <span className="text-sm font-mono text-engineering-accent font-bold">
                ENGINEERING FRAMEWORK
              </span>
            </div>
            <h2 className="text-4xl font-bold text-engineering-dark mb-4">
              Approche Systémique du Développement
            </h2>
            <p className="text-engineering-dark/60 max-w-2xl mx-auto">
              Une méthodologie structurée et éprouvée pour la conception, 
              le développement et le déploiement de solutions logicielles d&apos;entreprise.
            </p>
          </div>
          
          <FrameworkWindow />
        </div>
      </div>
      
      <ProjectsShowcase />
      <ContactSection />
    </>
  );
}