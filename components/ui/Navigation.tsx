'use client';

import React, { useState } from 'react';
import { Menu, X, Home, Cpu, Briefcase, Mail, User } from 'lucide-react';
import Link from 'next/link';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Accueil', href: '/', icon: Home },
    { label: 'Framework', href: '/framework', icon: Cpu },
    { label: 'Projets', href: '/projects', icon: Briefcase },
    { label: 'Contact', href: '/contact', icon: Mail },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-engineering-gray/30 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-linear-to-br from-engineering-blue to-engineering-accent rounded-lg flex items-center justify-center">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-mono font-bold text-engineering-dark text-lg">
                MEHDI HARAKATI
              </span>
              <span className="block font-mono text-xs text-engineering-dark/60">
                INGENIEUR INFORMATIQUE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-2 font-mono text-sm text-engineering-dark/70 hover:text-engineering-blue transition-colors group"
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                  <div className="h-0.5 w-0 group-hover:w-full bg-engineering-blue transition-all duration-300"></div>
                </a>
              );
            })}
            
            <button className="px-6 py-2 bg-engineering-blue text-white font-mono text-sm rounded-lg hover:bg-engineering-blue/90 transition-colors">
              TÉLÉCHARGER CV
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-engineering-gray/20 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-engineering-gray/30 mt-2 pb-4">
            <div className="flex flex-col space-y-4 py-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-3 text-engineering-dark hover:bg-engineering-gray/20 rounded-lg transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-mono">{item.label}</span>
                  </a>
                );
              })}
              
              <button className="mx-4 mt-4 px-6 py-3 bg-engineering-blue text-white font-mono text-sm rounded-lg hover:bg-engineering-blue/90 transition-colors">
                TÉLÉCHARGER CV
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;