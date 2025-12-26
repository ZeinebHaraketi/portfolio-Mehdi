import { Mail, Phone, MapPin, Clock, Globe } from 'lucide-react';

const contactDetails = [
  {
    icon: <Mail className="w-5 h-5" />,
    title: 'Email',
    value: 'mahdi.haraketi@gmail.com',
    subtitle: 'Réponse sous 24h',
    color: 'text-engineering-light-blue',
    bgColor: 'bg-engineering-light-blue/10',
  },
  {
    icon: <Phone className="w-5 h-5" />,
    title: 'Téléphone',
    value: '+216 XX XXX XXX',
    subtitle: 'Lun-Ven, 9h-18h (CET+1)',
    color: 'text-engineering-success',
    bgColor: 'bg-engineering-success/10',
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    title: 'Localisation',
    value: 'Ariana, Tunisie',
    subtitle: '2080 · Tunis Nord',
    color: 'text-engineering-accent',
    bgColor: 'bg-engineering-accent/10',
  },
  {
    icon: <Globe className="w-5 h-5" />,
    title: 'Fuseau horaire',
    value: 'UTC+1 (CET)',
    subtitle: 'Heure de Tunis',
    color: 'text-engineering-warning',
    bgColor: 'bg-engineering-warning/10',
  },
];

export default function ContactInfo() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <h3 className="text-xl font-bold text-gray-900 mb-6">
        Informations de contact
      </h3>
      <div className="space-y-6">
        {contactDetails.map((item, index) => (
          <div key={index} className="flex items-start gap-4">
            <div className={`p-3 rounded-lg ${item.bgColor} ${item.color}`}>
              {item.icon}
            </div>
            <div>
              <h4 className="font-medium text-gray-900">{item.title}</h4>
              <p className="text-lg font-semibold mt-1 text-gray-800">{item.value}</p>
              <p className="text-sm text-gray-500 mt-1">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-gray-100">
        <p className="text-sm text-gray-600">
          💡 <span className="text-gray-900 font-medium">Disponible pour :</span> 
          <span className="ml-2 text-engineering-success">Projets locaux</span> · 
          <span className="mx-2 text-engineering-light-blue">Remote International</span> · 
          <span className="text-engineering-accent">Consultation</span>
        </p>
      </div>
    </div>
  );
}