import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, FileText } from 'lucide-react';

const ContactSection = () => {
  return (
    <div className="bg-engineering-white border-t border-engineering-gray/50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-engineering-blue/10 border border-engineering-blue/30 rounded-full mb-4">
              <span className="text-sm font-mono text-engineering-blue font-bold">
                CONTACT & CONNECT
              </span>
            </div>
            <h2 className="text-3xl font-bold text-engineering-dark mb-4">
              Disponible pour de nouveaux défis
            </h2>
            <p className="text-engineering-dark/60 max-w-2xl mx-auto">
              Ingénieur informatique disponible pour des missions en développement full-stack, 
              architecture système, ou intégration d&apos;outils d&apos;entreprise.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-engineering-white border border-engineering-gray/50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-engineering-dark mb-6 flex items-center gap-2">
                  <div className="w-2 h-6 bg-engineering-blue rounded"></div>
                  Informations de contact
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 hover:bg-engineering-gray/20 rounded-lg transition-colors">
                    <div className="p-2 bg-engineering-blue/10 rounded-lg">
                      <Mail className="w-5 h-5 text-engineering-blue" />
                    </div>
                    <div>
                      <p className="text-sm text-engineering-dark/60">Email</p>
                      <p className="font-mono text-engineering-dark">mehdi.harakati@example.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 hover:bg-engineering-gray/20 rounded-lg transition-colors">
                    <div className="p-2 bg-engineering-accent/10 rounded-lg">
                      <Phone className="w-5 h-5 text-engineering-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-engineering-dark/60">Téléphone</p>
                      <p className="font-mono text-engineering-dark">+216 XX XXX XXX</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 hover:bg-engineering-gray/20 rounded-lg transition-colors">
                    <div className="p-2 bg-engineering-success/10 rounded-lg">
                      <MapPin className="w-5 h-5 text-engineering-success" />
                    </div>
                    <div>
                      <p className="text-sm text-engineering-dark/60">Localisation</p>
                      <p className="font-mono text-engineering-dark">Tunis, Tunisie</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Social Links */}
              <div className="bg-engineering-white border border-engineering-gray/50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-engineering-dark mb-6 flex items-center gap-2">
                  <div className="w-2 h-6 bg-engineering-accent rounded"></div>
                  Réseaux professionnels
                </h3>
                
                <div className="flex gap-4">
                  <a href="#" className="flex-1 group">
                    <div className="flex flex-col items-center p-4 border border-engineering-gray/50 rounded-lg hover:border-engineering-blue hover:bg-engineering-blue/5 transition-all group-hover:scale-105">
                      <Linkedin className="w-6 h-6 text-engineering-blue mb-2" />
                      <span className="font-mono text-sm">LinkedIn</span>
                    </div>
                  </a>
                  
                  <a href="#" className="flex-1 group">
                    <div className="flex flex-col items-center p-4 border border-engineering-gray/50 rounded-lg hover:border-engineering-dark hover:bg-engineering-dark/5 transition-all group-hover:scale-105">
                      <Github className="w-6 h-6 text-engineering-dark mb-2" />
                      <span className="font-mono text-sm">GitHub</span>
                    </div>
                  </a>
                  
                  <a href="#" className="flex-1 group">
                    <div className="flex flex-col items-center p-4 border border-engineering-gray/50 rounded-lg hover:border-engineering-success hover:bg-engineering-success/5 transition-all group-hover:scale-105">
                      <FileText className="w-6 h-6 text-engineering-success mb-2" />
                      <span className="font-mono text-sm">CV</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            
            {/* Quick Contact Form */}
            <div className="bg-engineering-white border border-engineering-gray/50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-engineering-dark mb-6 flex items-center gap-2">
                <div className="w-2 h-6 bg-engineering-success rounded"></div>
                Envoyez un message
              </h3>
              
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-mono text-engineering-dark/60 mb-2">
                    Votre nom
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-engineering-gray rounded-lg focus:outline-none focus:border-engineering-blue focus:ring-2 focus:ring-engineering-blue/20 font-mono"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-mono text-engineering-dark/60 mb-2">
                    Votre email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-engineering-gray rounded-lg focus:outline-none focus:border-engineering-blue focus:ring-2 focus:ring-engineering-blue/20 font-mono"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-mono text-engineering-dark/60 mb-2">
                    Sujet
                  </label>
                  <select className="w-full px-4 py-3 border border-engineering-gray rounded-lg focus:outline-none focus:border-engineering-blue focus:ring-2 focus:ring-engineering-blue/20 font-mono bg-white">
                    <option value="">Sélectionnez un sujet</option>
                    <option value="project">Projet de développement</option>
                    <option value="consulting">Consulting technique</option>
                    <option value="collaboration">Collaboration</option>
                    <option value="other">Autre</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-mono text-engineering-dark/60 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-engineering-gray rounded-lg focus:outline-none focus:border-engineering-blue focus:ring-2 focus:ring-engineering-blue/20 font-mono"
                    placeholder="Décrivez votre projet ou demande..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-engineering-blue text-white font-mono rounded-lg hover:bg-engineering-blue/90 transition-colors hover:scale-105 transform"
                >
                  ENVOYER LE MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;