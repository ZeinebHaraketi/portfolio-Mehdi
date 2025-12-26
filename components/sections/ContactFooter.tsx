export default function ContactFooter() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-12">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="font-bold text-gray-900 mb-4">🇹🇳 Heures tunisiennes</h4>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-engineering-blue rounded-full"></div>
                Lundi - Vendredi : 9h - 18h
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-engineering-light-blue rounded-full"></div>
                Réunions : 10h - 17h
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-engineering-accent rounded-full"></div>
                Fuseau : CET+1 (Tunis)
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-4">📞 Contact direct</h4>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>• Email : contact@mridi.tn</li>
              <li>• Téléphone : +216 XX XXX XXX</li>
              <li>• WhatsApp : Disponible</li>
              <li>• Réponse sous 24h</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-4">📍 Couverture</h4>
            <p className="text-gray-600 text-sm mb-3">
              Basé à Ariana, disponible pour des projets dans toute la Tunisie et en remote international.
            </p>
            <div className="text-xs text-gray-500">
              © {new Date().getFullYear()} MRIDI Portfolio · Tunisie
              <span className="block mt-1 text-gray-400">
                Ingénieur Logiciel · Ariana 2080
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}