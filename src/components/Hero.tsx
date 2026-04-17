import { motion } from 'motion/react';
import { ArrowLeft, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background with abstract lawyer aesthetics */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-bg opacity-90 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000" 
          alt="Justice Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Soft gradient mask mimicking 'atmospheric' style */}
        <div className="absolute inset-0 bg-gradient-to-l from-brand-bg/40 to-brand-bg z-10"></div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-brand-alt text-brand-accent font-semibold text-sm mb-6 tracking-wide uppercase border border-brand-accent/20">
              Cabinet d'Avocats
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-bold text-brand-primary leading-[1.1] mb-6"
          >
            Défendre vos droits avec assurance et professionnalisme
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-brand-primary/80 mb-10 max-w-2xl leading-relaxed"
          >
            Une expertise juridique complète pour accompagner les particuliers et les entreprises en Tunisie avec des solutions innovantes et efficaces.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href="#contact"
              className="flex items-center justify-center gap-2 bg-brand-primary text-brand-bg px-8 py-4 rounded-full text-lg font-semibold hover:bg-brand-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 group"
            >
              <span>Demander une consultation</span>
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform rotate-180" />
            </a>
            
            <a 
              href="https://wa.me/21698312691?text=Bonjour,%20je%20souhaiterais%20me%20renseigner%20sur%20vos%20services%20juridiques"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white text-green-600 border border-green-100 px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-50 transition-all shadow-md group"
            >
              <MessageCircle size={22} className="fill-green-600/10 text-green-600 group-hover:scale-110 transition-transform" />
              <span className="text-brand-primary">Nous contacter sur WhatsApp</span>
            </a>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-16 bg-brand-primary/20 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-brand-primary animate-[scroll_2s_ease-in-out_infinite]"></div>
        </div>
      </motion.div>
    </section>
  );
}
