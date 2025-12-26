'use client';

import { useState } from 'react';
import { MapPin, Navigation, Maximize2, Globe } from 'lucide-react';

export default function MapLocation() {
  const [isExpanded, setIsExpanded] = useState(false);

  const locations = [
    { 
      name: 'Ariana', 
      coordinates: '36.8665, 10.1647',
      description: 'Siège principal',
      color: 'bg-engineering-accent',
      textColor: 'text-engineering-accent',
    },
    { 
      name: 'Tunis Centre', 
      coordinates: '36.8065, 10.1815',
      description: 'Bureau client',
      color: 'bg-engineering-light-blue',
      textColor: 'text-engineering-light-blue',
    },
    { 
      name: 'Remote', 
      coordinates: 'Partout en Tunisie',
      description: 'Télétravail',
      color: 'bg-engineering-success',
      textColor: 'text-engineering-success',
    },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-engineering-blue/10">
            <Globe className="w-5 h-5 text-engineering-blue" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Localisation - Tunisie</h3>
            <p className="text-sm text-gray-500">Ingénieur logiciel basé à Ariana</p>
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 hover:bg-gray-50 rounded-lg transition"
          aria-label={isExpanded ? "Réduire la carte" : "Agrandir la carte"}
        >
          <Maximize2 className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Carte avec fond blanc */}
      <div className="relative h-96 bg-gradient-to-br from-white to-engineering-blue/5">
        {/* Carte de la Tunisie stylisée */}
        <div className="absolute inset-4 border border-gray-200 rounded-lg bg-gradient-to-br from-white to-blue-50">
          
          {/* Points de localisation */}
          <div className="absolute left-[45%] top-[35%]">
            <div className="relative">
              {/* Zone de rayonnement */}
              <div className="absolute -inset-4 bg-engineering-accent/10 rounded-full animate-pulse"></div>
              
              {/* Point principal Ariana */}
              <div className="relative z-10">
                <div className="w-6 h-6 bg-engineering-accent rounded-full animate-ping opacity-70"></div>
                <div className="absolute top-0 w-6 h-6 bg-engineering-accent rounded-full flex items-center justify-center shadow-lg">
                  <MapPin className="w-3 h-3 text-white" />
                </div>
              </div>

              {/* Label Ariana */}
              <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-white px-3 py-2 rounded-lg border border-engineering-accent/30 shadow-lg min-w-[120px]">
                <div className="text-center">
                  <div className="font-bold text-engineering-accent">Ariana</div>
                  <div className="text-xs text-gray-500">Tunis Nord</div>
                </div>
              </div>
            </div>
          </div>

          {/* Légende */}
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-lg p-4 max-w-xs shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Navigation className="w-4 h-4 text-engineering-blue" />
              <span className="text-sm font-medium text-gray-900">Zones de travail</span>
            </div>
            <div className="space-y-3">
              {locations.map((loc) => (
                <div key={loc.name} className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <div className={`w-3 h-3 rounded-full mt-1 ${loc.color}`}></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <span className={`text-sm font-medium ${loc.textColor}`}>{loc.name}</span>
                      <span className="text-xs text-gray-500">{loc.coordinates}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{loc.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Échelle */}
          <div className="absolute bottom-4 right-4">
            <div className="text-xs text-gray-500 bg-white/95 px-3 py-2 rounded border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span>0</span>
                <span>100 km</span>
                <span>200 km</span>
              </div>
              <div className="w-32 h-1 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full">
                <div className="w-full h-full relative">
                  <div className="absolute left-0 w-1/3 h-full bg-engineering-blue rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Informations supplémentaires */}
      <div className="p-4 bg-gray-50 border-t border-gray-100">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-xs text-gray-500">Fuseau horaire</div>
            <div className="text-sm font-medium text-gray-900">CET (UTC+1)</div>
          </div>
          <div>
            <div className="text-xs text-gray-500">Distance de Tunis</div>
            <div className="text-sm font-medium text-gray-900">10 km</div>
          </div>
          <div>
            <div className="text-xs text-gray-500">Disponibilité</div>
            <div className="text-sm font-medium text-engineering-success">En ligne</div>
          </div>
          <div>
            <div className="text-xs text-gray-500">Type de travail</div>
            <div className="text-sm font-medium text-gray-900">Hybride</div>
          </div>
        </div>
      </div>
    </div>
  );
}