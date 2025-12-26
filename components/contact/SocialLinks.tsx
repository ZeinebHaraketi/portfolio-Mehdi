'use client';

import { Github, Linkedin, Twitter, Instagram, Send } from 'lucide-react';

const socialLinks = [
  {
    platform: 'GitHub',
    icon: <Github className="w-5 h-5" />,
    url: 'https://github.com/mridi',
    color: 'hover:bg-gray-50 border-gray-200',
    iconColor: 'text-gray-700',
    description: 'Voir mes projets',
  },
  {
    platform: 'LinkedIn',
    icon: <Linkedin className="w-5 h-5" />,
    url: 'https://linkedin.com/in/mridi',
    color: 'hover:bg-blue-50 border-blue-100',
    iconColor: 'text-blue-600',
    description: 'Profil professionnel',
  },
  {
    platform: 'Twitter',
    icon: <Twitter className="w-5 h-5" />,
    url: 'https://twitter.com/mridi',
    color: 'hover:bg-sky-50 border-sky-100',
    iconColor: 'text-sky-500',
    description: 'Suivez-moi',
  },
  {
    platform: 'Instagram',
    icon: <Instagram className="w-5 h-5" />,
    url: 'https://instagram.com/mridi',
    color: 'hover:bg-pink-50 border-pink-100',
    iconColor: 'text-pink-600',
    description: 'Photos & stories',
  },
];

export default function SocialLinks() {
  const handleSocialClick = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Send className="w-5 h-5 text-engineering-blue" />
        Réseaux sociaux
      </h3>
      <div className="grid grid-cols-2 gap-4">
        {socialLinks.map((social) => (
          <button
            key={social.platform}
            onClick={() => handleSocialClick(social.url)}
            className={`flex flex-col items-center justify-center p-4 rounded-lg bg-white border transition-all hover:scale-105 ${social.color}`}
          >
            <div className={`mb-2 ${social.iconColor}`}>
              {social.icon}
            </div>
            <span className="text-sm font-medium text-gray-900">
              {social.platform}
            </span>
            <span className="text-xs text-gray-500 mt-1">
              {social.description}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}