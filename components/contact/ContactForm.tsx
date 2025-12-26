'use client';

import { useState } from 'react';
import Button from '../ui/Button';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulation d'envoi
    console.log('Form data:', formData);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert('Message envoyé avec succès !');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* ... reste du formulaire ... */}
      
      <div className="flex items-center justify-between pt-4">
        <div className="text-sm text-gray-900">
          * Champs obligatoires
        </div>
        <Button 
          type="submit" 
          variant="primary"
          disabled={isSubmitting}
          className="min-w-[200px]"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
              Envoi en cours...
            </span>
          ) : (
            'Envoyer le message'
          )}
        </Button>
      </div>
    </form>
  );
}