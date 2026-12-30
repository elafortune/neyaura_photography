import { Link } from 'react-router-dom';
import { socialLinks } from '../../data/portfolioData';

const TITLE = 'NEYAURA';
const PHOTO = '/photo_neyaura_webp/niva/photo_accueil';
const BUTTON = 'inline-flex items-center justify-center min-h-[48px] flex-1 md:flex-none px-3 md:px-7 py-3 font-sans text-sm font-medium tracking-wide text-center transition-colors duration-300';

export default function Hero() {
  return (
    <section className="flex flex-col md:grid md:grid-cols-[48%_52%] min-h-[100svh] pt-16 md:pt-20 bg-gradient-to-br from-cream via-ivory to-sand">
      {/* Photo nette, sans voile : le texte vit à côté, jamais dessus */}
      <div className="relative h-[46svh] md:h-auto md:order-last">
        <img
          src={`${PHOTO}-1600w.webp`}
          srcSet={`${PHOTO}-800w.webp 800w, ${PHOTO}-1600w.webp 1600w`}
          sizes="(min-width: 768px) 52vw, 100vw"
          alt="Neyaura, appareil photo en main, dans un jardin fleuri"
          fetchpriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-[50%_36%] md:object-[22%_36%] lg:object-[50%_36%]"
        />
      </div>

      {/* Bord gauche aligné sur le logo de la barre de navigation */}
      <div className="flex-1 flex flex-col justify-start md:justify-center px-6 py-7 md:py-16 xl:pl-[calc((100vw-80rem)/2+1.5rem)]">
        <h1 className="font-serif text-espresso">
          <span className="block whitespace-nowrap font-normal leading-none tracking-[0.12em] text-[13vw] md:text-[clamp(2.5rem,6vw,5.5rem)]" aria-hidden="true">
            {TITLE.split('').map((letter, i) => (
              <span key={i} className="hero-letter" style={{ animationDelay: `${i * 0.06}s` }}>
                {letter}
              </span>
            ))}
          </span>
          <span className="sr-only">Neyaura </span>
          <span className="block mt-3 text-2xl md:text-3xl tracking-[0.12em] text-charcoal">Photography</span>
        </h1>

        <p className="mt-4 md:mt-8 font-serif italic text-2xl md:text-[1.75rem] leading-snug text-charcoal">
          Capturer l&apos;instant, sublimer l&apos;émotion
        </p>
        <p className="mt-3 md:mt-4 font-sans text-base leading-relaxed text-espresso/80 max-w-[36ch]">
          Mariage, mode, portrait et événements, en région parisienne et partout en France.
        </p>

        <div className="mt-6 md:mt-10 flex flex-row md:flex-col lg:flex-row gap-3">
          <Link to="/portfolio" className={`${BUTTON} bg-blush text-espresso hover:bg-espresso hover:text-cream`}>
            Voir le portfolio
          </Link>
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BUTTON} border border-espresso/50 text-espresso hover:border-espresso hover:bg-espresso hover:text-cream`}
          >
            Me contacter
          </a>
        </div>
      </div>
    </section>
  );
}
