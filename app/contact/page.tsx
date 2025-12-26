import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import MapLocation from "@/components/contact/MapLocation";
import SocialLinks from "@/components/contact/SocialLinks";
import ContactFooter from "@/components/sections/ContactFooter";
import ContactHeader from "@/components/sections/ContactHeader";


export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <ContactHeader />
      
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Formulaire de contact */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-engineering-blue mb-6">
                Envoyer un message
              </h2>
              <ContactForm />
            </div>
          </div>

          {/* Informations de contact */}
          <div className="space-y-8">
            <ContactInfo />
            <SocialLinks />
          </div>
        </div>

        {/* Carte de localisation */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-engineering-blue mb-6">
            Localisation
          </h2>
          <MapLocation />
        </div>
      </main>

      <ContactFooter />
    </div>
  );
}