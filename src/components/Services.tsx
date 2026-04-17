import { motion } from 'motion/react';
import { Briefcase, HeartHandshake, Landmark, ArrowLeft, FormInput } from 'lucide-react'; // Using icons that fit well

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Droit Civil",
      desc: "Questions contractuelles, indemnisations, responsabilité civile et litiges immobiliers.",
      icon: <Landmark size={32} />
    },
    {
      id: 2,
      title: "Droit Pénal",
      desc: "Représentation légale à toutes les étapes de l'enquête, de l'instruction et du procès.",
      icon: <Briefcase size={32} />
    },
    {
      id: 3,
      title: "Droit de la Famille",
      desc: "Divorce, pension alimentaire, garde d'enfants et successions en toute confidentialité.",
      icon: <HeartHandshake size={32} />
    },
    {
      id: 4,
      title: "Conseil Juridique",
      desc: "Accompagnement et orientation pour les entreprises et les particuliers, rédaction de contrats.",
      icon: <FormInput size={32} />
    }
  ];

  return (
    <section id="services" className="py-24 bg-brand-alt relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="w-12 h-[1px] bg-brand-accent"></span>
            <h2 className="text-brand-accent font-sans font-semibold tracking-wider text-sm uppercase">Nos Domaines d'Expertise</h2>
            <span className="w-12 h-[1px] bg-brand-accent"></span>
          </div>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary">Services Juridiques</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-brand-bg rounded-[24px] p-8 lg:p-10 shadow-[0_4px_20px_rgba(13,64,38,0.03)] hover:shadow-[0_10px_30px_rgba(194,169,106,0.15)] hover:-translate-y-1 transition-all duration-300 group border border-transparent hover:border-brand-accent/20 flex flex-col h-full"
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-alt text-brand-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              <div className="flex items-center gap-3 mb-4">
                <h4 className="text-2xl font-serif font-bold text-brand-primary">{service.title}</h4>
              </div>
              
              <p className="text-brand-primary/70 leading-relaxed text-lg mb-8 flex-grow">
                {service.desc}
              </p>
              
              <a href="#contact" className="inline-flex items-center gap-2 text-brand-accent font-semibold group/link w-fit">
                <span>Demander une consultation</span>
                <ArrowLeft size={18} className="group-hover/link:translate-x-1 transition-transform rotate-180" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
