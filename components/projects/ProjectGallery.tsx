'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface ProjectGalleryProps {
  projectId: string;
}

export default function ProjectGallery({ projectId }: ProjectGalleryProps) {
  // Données simulées - en pratique, viendrait d'une API
  const images = [
    { id: 1, url: '/api/placeholder/800/600', alt: 'Architecture du système' },
    { id: 2, url: '/api/placeholder/800/600', alt: 'Interface utilisateur' },
    { id: 3, url: '/api/placeholder/800/600', alt: 'Diagramme de base de données' },
    { id: 4, url: '/api/placeholder/800/600', alt: 'Code source exemple' },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className={`${isFullscreen ? 'fixed inset-0 z-50 bg-black' : ''}`}>
      <div className={`${isFullscreen ? 'h-full flex flex-col' : ''}`}>
        {/* Header en mode fullscreen */}
        {isFullscreen && (
          <div className="flex items-center justify-between p-6 bg-black/50 text-white">
            <div className="font-mono">
              {images[currentIndex].alt}
            </div>
            <button
              onClick={() => setIsFullscreen(false)}
              className="p-2 hover:bg-white/20 rounded-lg"
            >
              ✕
            </button>
          </div>
        )}

        {/* Gallery Container */}
        <div className={`relative ${isFullscreen ? 'flex-1' : 'rounded-2xl overflow-hidden'}`}>
          {/* Main Image */}
          <div className={`${isFullscreen ? 'h-full' : 'h-96'} relative`}>
            <img
              src={images[currentIndex].url}
              alt={images[currentIndex].alt}
              className={`w-full h-full object-contain ${isFullscreen ? '' : 'rounded-2xl'}`}
            />
            
            {/* Fullscreen Button */}
            {!isFullscreen && (
              <button
                onClick={() => setIsFullscreen(true)}
                className="absolute top-4 right-4 p-3 bg-black/50 text-white rounded-xl hover:bg-black/70 transition-colors"
              >
                <Maximize2 className="w-5 h-5" />
              </button>
            )}
            
            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 text-white rounded-xl hover:bg-black/70 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 text-white rounded-xl hover:bg-black/70 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Thumbnails */}
          {!isFullscreen && (
            <div className="mt-4 grid grid-cols-4 gap-4">
              {images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setCurrentIndex(index)}
                  className={`relative h-20 rounded-lg overflow-hidden ${
                    index === currentIndex ? 'ring-2 ring-blue-500' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Caption */}
        {!isFullscreen && (
          <div className="mt-4 text-center">
            <p className="text-gray-600">
              {currentIndex + 1} / {images.length} - {images[currentIndex].alt}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}