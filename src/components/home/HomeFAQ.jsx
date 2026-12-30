import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';

// Sélection courte : toutes les questions sont sur la page /faq
const questions = [
  {
    q: 'Comment réserver une séance photo\u00A0?',
    a: "La réservation se fait via le formulaire de contact ou en message direct sur Instagram. Après échange sur votre projet, je vous envoie un devis personnalisé. La séance est confirmée à réception d'un acompte de 50 %.",
  },
  {
    q: 'Quels sont vos tarifs\u00A0?',
    a: "Les tarifs varient selon le type de prestation, la durée et les déplacements éventuels. Un devis sur-mesure vous est envoyé après discussion de votre projet.",
  },
  {
    q: 'Combien de temps dure une séance\u00A0?',
    a: "Comptez 1 h à 2 h pour un portrait ou shooting mode, une demi-journée à une journée complète pour un mariage, et 2 h à 4 h pour un événement.",
  },
  {
    q: 'Combien de photos vais-je recevoir\u00A0?',
    a: "En moyenne : 30 à 80 retouches pour un portrait, 200 à 400 pour un mariage, 50 à 150 pour un événement. Toutes les photos sont sélectionnées et retouchées avec soin.",
  },
  {
    q: 'Sous quel délai recevrai-je mes photos\u00A0?',
    a: "Les photos sont livrées sous 2 à 4 semaines. Pour les mariages, comptez 4 à 6 semaines. Vous recevrez une galerie privée en ligne en haute résolution.",
  },
];

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-sand last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        aria-expanded={open}
      >
        <span className="font-sans text-base md:text-[1.0625rem] font-medium text-espresso">
          {question}
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-blush transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div className={`faq-body ${open ? 'open' : ''}`}>
        <div>
          <p className="font-sans text-base leading-relaxed text-espresso/90 pb-5 pr-8">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function HomeFAQ() {
  const ref = useScrollReveal(0.1);

  return (
    <section id="faq" className="bg-ivory py-20 md:py-28">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6 lg:grid lg:grid-cols-[1fr_2fr] lg:gap-16">
        <SectionHeading title="FAQ" subtitle="Questions fréquentes" />

        <div>
          {questions.map((item) => (
            <FAQItem key={item.q} question={item.q} answer={item.a} />
          ))}

          <Link
            to="/faq"
            className="inline-flex items-center min-h-[48px] mt-10 px-7 py-3 font-sans text-sm font-medium tracking-wide border border-espresso/50 text-espresso hover:bg-espresso hover:text-cream transition-colors duration-300"
          >
            Voir toutes les questions
          </Link>
        </div>
      </div>
    </section>
  );
}
