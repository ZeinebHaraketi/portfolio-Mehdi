'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Home, Cpu, Code2, GitBranch, Rocket } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Accueil', icon: Home },
  { href: '/framework', label: 'Framework', icon: Cpu },
  { href: '/framework/core', label: 'Core', icon: Cpu },
  { href: '/framework/modules', label: 'Modules', icon: Code2 },
  { href: '/framework/process', label: 'Process', icon: GitBranch },
  { href: '/framework/deployment', label: 'Deployment', icon: Rocket },
];

export default function FrameworkNavigation() {
  const pathname = usePathname();
  
  return (
    <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2">
            {navItems.map((item, index) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              
              return (
                <div key={item.href} className="flex items-center">
                  {index > 0 && (
                    <span className="mx-2 text-gray-400">/</span>
                  )}
                  <Link
                    href={item.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                      isActive 
                        ? 'bg-blue-50 text-blue-600' 
                        : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-mono text-sm font-medium">
                      {item.label}
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
          
          {/* Status */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="font-mono text-sm text-gray-600">
                STATUS: <span className="text-green-600 font-bold">OPERATIONAL</span>
              </span>
            </div>
            
            <div className="px-4 py-2 bg-blue-50 border border-blue-200 rounded-full">
              <span className="font-mono text-sm text-blue-600">
                v2.1
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}