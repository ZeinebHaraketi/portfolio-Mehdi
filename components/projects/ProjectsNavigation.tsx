'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  Home, 
  Folder, 
  Cpu
} from 'lucide-react';
import { ALL_PROJECTS } from '@/lib/constants';

const navItems = [
  { href: '/', label: 'Accueil', icon: Home },
  { href: '/framework', label: 'Framework', icon: Cpu },
  { href: '/projects', label: 'Tous les projets', icon: Folder },
];

export default function ProjectsNavigation() {
  const pathname = usePathname();
  
  return (
    <div className="sticky top-16 z-40 bg-engineering-white/90 backdrop-blur-md border-b border-engineering-gray">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Navigation Links */}
          <div className="flex items-center gap-1 overflow-x-auto pb-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href || 
                (item.href !== '/' && pathname?.startsWith(item.href));
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                    isActive 
                      ? 'bg-engineering-blue/10 text-engineering-blue border border-engineering-blue/20' 
                      : 'text-engineering-dark/60 hover:text-engineering-blue hover:bg-engineering-gray/20'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-mono text-sm font-medium">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
          
          {/* Stats */}
          <div className="hidden md:flex items-center gap-4">
            <div className="px-4 py-2 bg-engineering-blue/10 border border-engineering-blue/20 rounded-full">
              <span className="font-mono text-sm text-engineering-blue">
                <span className="font-bold">{ALL_PROJECTS.length}</span> projets
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}