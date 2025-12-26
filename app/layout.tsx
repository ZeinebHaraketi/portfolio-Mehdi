import type { Metadata } from 'next';
import { Inter, Fira_Code } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/ui/Navigation';

const inter = Inter({ subsets: ['latin'] });
const firaCode = Fira_Code({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Mehdi Harakati - Ingénieur Informatique',
  description: 'Portfolio technique de Mehdi Harakati - Ingénieur informatique spécialisé en développement full-stack et architecture système',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.className} ${firaCode.className}`}>
      <body className="min-h-screen bg-engineering-white text-engineering-dark">
        <Navigation />
        <main className="pt-16">
          {children}
        </main>
        <footer className="bg-engineering-dark text-engineering-gray py-8 text-center font-mono text-sm">
          <div className="container mx-auto px-4">
            <p>© {new Date().getFullYear()} Mehdi Harakati - HARAKATI ENGINEERING FRAMEWORK v2.1</p>
            <p className="mt-2 text-engineering-gray/60">Built with Next.js 16 & Tailwind CSS</p>
          </div>
        </footer>
      </body>
    </html>
  );
}