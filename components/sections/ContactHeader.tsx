export default function ContactHeader() {
  return (
    <header className="relative overflow-hidden border-b border-gray-200 bg-gradient-to-r from-white to-blue-50">
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5"></div>
      
      <div className="relative max-w-6xl mx-auto px-6 py-16">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full mb-6 shadow-sm">
            <span className="text-xl">🇹🇳</span>
            <span className="text-sm text-gray-600">Ingénieur Logiciel · Tunisie</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Contactez-moi
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Basé à Ariana, je travaille sur des projets innovants en Tunisie et à l'international.
            Discutons de votre prochain projet ou collaboration.
          </p>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-engineering-accent/20 rounded-full shadow-sm">
            <span className="w-2 h-2 bg-engineering-success rounded-full animate-pulse"></span>
            <span className="text-sm text-gray-600">Disponible pour de nouveaux projets</span>
          </div>
        </div>
      </div>
    </header>
  );
}