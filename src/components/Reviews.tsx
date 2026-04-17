import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "Ahmed K.",
      role: "Client",
      text: "Une excellente expérience avec Maître Hafsa. Un grand professionnalisme et une transparence totale dès la première séance. Elle a réussi à résoudre mon affaire en un temps record.",
      rating: 5
    },
    {
      id: 2,
      name: "Sami M.",
      role: "Gérant de société",
      text: "Un cabinet très professionnel. Maître Hafsa a su nous conseiller et nous accompagner avec une grande expertise dans nos affaires commerciales.",
      rating: 5
    },
    {
      id: 3,
      name: "Nour B.",
      role: "Client",
      text: "Une avocate très compétente. J'ai été très rassurée par sa façon de traiter les dossiers et son écoute des détails. Je la recommande vivement à tous ceux qui recherchent confiance et engagement.",
      rating: 5
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-brand-bg relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24 items-center mb-16">
          <div className="md:w-1/3 text-center md:text-right">
            <div className="flex items-center gap-4 mb-4 justify-center md:justify-start">
              <span className="w-12 h-[1px] bg-brand-accent"></span>
              <h2 className="text-brand-accent font-sans font-semibold tracking-wider text-sm uppercase">Avis Clients</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary mb-6">
              Votre confiance est <br/>notre capital
            </h3>
            
            <div className="flex flex-col items-center md:items-start gap-2 bg-brand-alt/50 p-6 rounded-2xl inline-flex border border-brand-primary/5">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} className="fill-brand-accent text-brand-accent" />
                ))}
              </div>
              <p className="text-brand-primary font-bold text-lg mt-2">5.0 <span className="font-normal text-brand-primary/60">/ 5 sur Google Avis</span></p>
            </div>
          </div>

          <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {reviews.map((review, idx) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`bg-white p-8 rounded-[24px] shadow-sm border border-brand-primary/5 relative ${idx === 2 ? 'md:col-span-2 md:w-1/2 md:mx-auto' : ''}`}
              >
                <Quote size={40} className="absolute top-6 left-6 text-brand-alt/80 rotate-180" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-brand-accent text-brand-accent" />
                  ))}
                </div>
                
                <p className="text-brand-primary/80 leading-relaxed mb-6 font-medium relative z-10">"{review.text}"</p>
                
                <div className="flex items-center gap-3 border-t border-brand-primary/10 pt-4 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-brand-primary text-brand-bg flex items-center justify-center font-serif font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-primary font-sans">{review.name}</h5>
                    <p className="text-xs text-brand-primary/60 font-sans">{review.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
