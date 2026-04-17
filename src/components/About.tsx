import { motion } from 'motion/react';
import { Scale, ShieldCheck, CheckCircle } from 'lucide-react';

export default function About() {
  const values = [
    { icon: <ShieldCheck size={24} />, title: "Confiance et Crédibilité", desc: "Nous adhérons aux normes les plus élevées de transparence et d'honnêteté dans le traitement de toutes les affaires de nos clients." },
    { icon: <Scale size={24} />, title: "Vaste Expérience", desc: "Des années de pratique dans les tribunaux tunisiens et de conseil juridique précis." },
    { icon: <CheckCircle size={24} />, title: "Engagement vers les Résultats", desc: "Nous étudions chaque détail minutieusement pour garantir le meilleur parcours juridique qui protège vos intérêts." }
  ];

  return (
    <section id="about" className="py-24 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-brand-accent/10 translate-x-4 translate-y-4 rounded-t-[100px] rounded-br-[100px] z-0"></div>
              <img 
                src="https://images.unsplash.com/photo-1573497161161-c3e73707e25c?auto=format&fit=crop&q=80&w=800" 
                alt="Portrait Héla Hafsa" 
                className="relative z-10 w-full h-auto aspect-[3/4] object-cover rounded-t-[100px] rounded-br-[100px] shadow-xl grayscale-[20%]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-brand-primary text-brand-bg p-6 rounded-2xl shadow-xl z-20 max-w-[200px]">
                <p className="font-serif text-3xl font-bold text-brand-accent mb-1">+10</p>
                <p className="text-sm">Années d'expertise juridique en Tunisie</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="w-12 h-[1px] bg-brand-accent"></span>
              <h2 className="text-brand-accent font-sans font-semibold tracking-wider text-sm uppercase">À Propos</h2>
            </div>
            
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary mb-6 leading-tight">
              Maître <span className="text-brand-accent italic">Héla Hafsa</span>
            </h3>
            
            <p className="text-lg text-brand-primary/80 mb-6 leading-relaxed">
              Avocate à la Cour d'Appel, nous nous consacrons à la protection de vos droits et à vous offrir l'accompagnement juridique optimal. Nous croyons que chaque client mérite une écoute minutieuse et une défense féroce.
            </p>
            <p className="text-lg text-brand-primary/80 mb-10 leading-relaxed">
              Notre cabinet est fondé sur les principes d'intégrité et de dévouement total envers les clients, qu'ils soient des particuliers ou des sociétés. Nous nous efforçons constamment d'atteindre la justice en maîtrisant tous les détails du droit tunisien.
            </p>

            <div className="space-y-6">
              {values.map((val, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-alt text-brand-accent flex items-center justify-center border border-brand-accent/20">
                    {val.icon}
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-xl text-brand-primary mb-1">{val.title}</h4>
                    <p className="text-brand-primary/70">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
