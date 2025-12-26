'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { ALL_PROJECTS } from '@/lib/constants';

interface Category {
  id: string;
  label: string;
  count: number;
  icon: string;
  description: string;
}

interface ProjectsFilterProps {
  categories: Category[];
  activeFilter: string;
  onFilterChange: (filterId: string) => void;
}

export default function ProjectsFilter({ 
  categories, 
  activeFilter, 
  onFilterChange 
}: ProjectsFilterProps) {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Configuration des couleurs basée sur l'ID
  const getCategoryColors = (id: string) => {
    const colors = {
      all: {
        bg: 'bg-engineering-blue/10',
        text: 'text-engineering-blue',
        border: 'border-engineering-blue/20',
        accent: 'bg-engineering-blue'
      },
      healthcare: {
        bg: 'bg-engineering-blue/10',
        text: 'text-engineering-blue',
        border: 'border-engineering-blue/20',
        accent: 'bg-engineering-blue'
      },
      enterprise: {
        bg: 'bg-engineering-accent/10',
        text: 'text-engineering-accent',
        border: 'border-engineering-accent/20',
        accent: 'bg-engineering-accent'
      },
      integration: {
        bg: 'bg-engineering-success/10',
        text: 'text-engineering-success',
        border: 'border-engineering-success/20',
        accent: 'bg-engineering-success'
      },
      personal: {
        bg: 'bg-engineering-warning/10',
        text: 'text-engineering-warning',
        border: 'border-engineering-warning/20',
        accent: 'bg-engineering-warning'
      }
    };
    return colors[id as keyof typeof colors] || colors.all;
  };

  const handleFilterClick = (categoryId: string) => {
    onFilterChange(categoryId);
    setShowMobileFilters(false);
  };

  return (
    <>
      {/* Desktop Filters */}
      <div className="hidden md:flex flex-wrap gap-4 mb-12">
        {categories.map((category) => {
          const colors = getCategoryColors(category.id);
          const isActive = activeFilter === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => handleFilterClick(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all ${
                isActive
                  ? `${colors.accent} text-engineering-white border-transparent`
                  : `bg-engineering-white text-engineering-dark border-engineering-gray hover:border-${colors.accent.split('-')[1]}-${colors.accent.split('-')[2]} hover:text-${colors.text}`
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              <span className="font-mono text-sm font-medium">
                {category.label}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                isActive 
                  ? 'bg-engineering-white/20' 
                  : 'bg-engineering-gray text-engineering-dark/60'
              }`}>
                {category.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile Filter Toggle */}
      <div className="md:hidden mb-6">
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="flex items-center gap-2 px-6 py-3 bg-engineering-white border border-engineering-gray rounded-full w-full justify-center hover:border-engineering-blue transition-colors"
        >
          <span className="text-lg">📁</span>
          <span className="font-mono text-sm text-engineering-dark">
            {activeFilter === 'all' 
              ? 'Tous les projets' 
              : categories.find(c => c.id === activeFilter)?.label}
            <span className="text-engineering-dark/40 ml-2">
              ({categories.find(c => c.id === activeFilter)?.count || ALL_PROJECTS.length})
            </span>
          </span>
        </button>
      </div>

      {/* Mobile Filters Dropdown */}
      {showMobileFilters && (
        <div className="md:hidden mb-8 bg-engineering-white border border-engineering-gray rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-mono font-semibold text-engineering-dark">Filtrer par catégorie</h3>
            <button
              onClick={() => setShowMobileFilters(false)}
              className="p-2 hover:bg-engineering-gray rounded-lg"
            >
              <X className="w-4 h-4 text-engineering-dark" />
            </button>
          </div>
          <div className="space-y-2">
            {categories.map((category) => {
              const colors = getCategoryColors(category.id);
              const isActive = activeFilter === category.id;
              
              return (
                <button
                  key={category.id}
                  onClick={() => handleFilterClick(category.id)}
                  className={`flex items-center justify-between w-full p-3 rounded-lg transition-colors ${
                    isActive ? `${colors.bg} ${colors.text} border ${colors.border}` : 'hover:bg-engineering-gray/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{category.icon}</span>
                    <div className="text-left">
                      <span className="font-mono text-sm">{category.label}</span>
                      <p className="text-xs text-engineering-dark/50 mt-1">{category.description}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    isActive 
                      ? 'bg-engineering-white/20' 
                      : 'bg-engineering-gray/30 text-engineering-dark/60'
                  }`}>
                    {category.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Filter Display */}
      {activeFilter !== 'all' && (
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-engineering-blue/10 border border-engineering-blue/20 rounded-full">
            <span className="font-mono text-sm text-engineering-blue">
              Filtre actif: {categories.find(c => c.id === activeFilter)?.label}
            </span>
            <button
              onClick={() => handleFilterClick('all')}
              className="text-engineering-blue/60 hover:text-engineering-blue"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}