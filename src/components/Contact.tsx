import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-brand-primary text-brand-bg relative overflow-hidden">
      {/* Texture background */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#C2A96A 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-brand-accent font-sans font-semibold tracking-wider text-sm uppercase mb-4">Contact</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Réservez une consultation dès maintenant</h3>
          <p className="max-w-2xl mx-auto text-brand-bg/80 text-lg">
            Nous sommes là pour répondre à vos questions et vous fournir le soutien juridique dont vous avez besoin. Contactez-nous par téléphone, WhatsApp, ou rendez-nous visite.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Actions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <a 
              href="tel:98312691"
              dir="ltr"
              className="flex items-center gap-6 p-6 md:p-8 rounded-[24px] bg-white/5 hover:bg-white/10 border border-white/10 transition-all group"
            >
              <div className="w-16 h-16 rounded-full bg-brand-bg text-brand-primary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Phone size={28} />
              </div>
              <div>
                <p className="text-brand-accent text-sm font-semibold mb-1 tracking-wider uppercase">Appelez-nous</p>
                <p className="text-2xl md:text-3xl font-bold font-serif text-white tracking-wider">+216 98 312 691</p>
              </div>
            </a>

            <a 
              href="https://wa.me/21698312691?text=Bonjour,%20je%20souhaiterais%20me%20renseigner%20sur%20vos%20services%20juridiques"
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="flex items-center gap-6 p-6 md:p-8 rounded-[24px] bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 transition-all group"
            >
              <div className="w-16 h-16 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <MessageCircle size={30} />
              </div>
              <div>
                <p className="text-green-400 text-sm font-semibold mb-1 tracking-wider uppercase">WhatsApp</p>
                <p className="text-2xl md:text-3xl font-bold font-serif text-white tracking-wider">+216 98 312 691</p>
              </div>
            </a>

            <div className="flex items-center gap-6 p-6 md:p-8 rounded-[24px] border border-white/10 bg-white/5">
              <div className="w-16 h-16 rounded-full bg-brand-bg/10 text-brand-bg flex items-center justify-center shrink-0">
                <Clock size={28} />
              </div>
              <div>
                <p className="text-brand-accent text-sm font-semibold mb-1 tracking-wider uppercase">Heures d'ouverture</p>
                <p className="text-xl font-bold font-serif text-white">Ouvert 24/7</p>
              </div>
            </div>
          </motion.div>

          {/* Map Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col h-full bg-white/5 rounded-[32px] overflow-hidden border border-white/10"
          >
            <div className="p-8 pb-6 flex items-start gap-4">
              <MapPin size={24} className="text-brand-accent shrink-0 mt-1" />
              <div>
                <h4 className="text-xl font-bold font-serif text-white mb-2">Emplacement du Cabinet</h4>
                <p className="text-brand-bg/80 leading-relaxed font-sans" dir="ltr">
                  Rue Fatma Ennechi,<br/>
                  Ariana 1024, Tunisie<br/><br/>
                  <span className="text-sm opacity-60">Plus code: R5XG+RP Ariana</span>
                </p>
              </div>
            </div>
            
            <div className="flex-grow w-full min-h-[300px] relative mt-auto border-t border-white/10 filter grayscale-[20%] sepia-[10%] opacity-90 hover:opacity-100 hover:grayscale-0 transition-all duration-500">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3192.146522533355!2d10.187889!3d36.862278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12e2cb4a4aaaaaab%3A0xcb4aaaaaa!2sRue%20Fatma%20Ennechi%2C%20Ariana!5e0!3m2!1sen!2stn!4v1700000000000!5m2!1sen!2stn" 
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
