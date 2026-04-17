import { Scale } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-primary border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent">
              <Scale size={24} />
            </div>
            <div className="font-serif font-bold text-white flex flex-col">
              <span className="text-xl">Héla Hafsa</span>
              <span className="text-brand-accent text-xs font-sans tracking-widest uppercase">Avocate</span>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-brand-bg/60">
            <a href="#hero" className="hover:text-brand-accent transition-colors">Accueil</a>
            <a href="#about" className="hover:text-brand-accent transition-colors">À Propos</a>
            <a href="#services" className="hover:text-brand-accent transition-colors">Services</a>
            <a href="#contact" className="hover:text-brand-accent transition-colors">Contact</a>
          </div>

        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-brand-bg/40 text-sm gap-4 text-center md:text-right">
          <p>© {currentYear} Cabinet Héla Hafsa. Tous droits réservés.</p>
          <p dir="ltr" className="font-sans">Rue Fatma Ennechi, Ariana 1024</p>
        </div>
      </div>
    </footer>
  );
}
