import { Link } from 'react-router-dom';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { categories } from '../../data/portfolioData';

// Versions légères générées par `npm run optimize-images`
const coverSrc = (cover, width) => cover.replace('.webp', `-${width}w.webp`);

export default function PortfolioPreview() {
  const ref = useScrollReveal();
  const gridRef = useScrollReveal(0.1);

  return (
    <section id="portfolio-preview" className="bg-cream py-20 md:py-28">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6">
        <SectionHeading title="Portfolio" subtitle="Mes univers" />

        <div ref={gridRef} className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-8">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/portfolio?category=${cat.id}`}
              className="block group relative aspect-[4/5] overflow-hidden"
            >
              {/* Image */}
              <img
                src={coverSrc(cat.cover, 800)}
                srcSet={`${coverSrc(cat.cover, 400)} 400w, ${coverSrc(cat.cover, 800)} 800w`}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                alt={cat.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />

              {/* Permanent gradient + title */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-espresso/85 to-transparent transition-opacity duration-500 group-hover:opacity-70" />
              <div className="absolute inset-0 flex flex-col justify-end px-6 py-6">
                <span className="block font-serif text-2xl md:text-3xl tracking-[0.2em] text-cream">
                  {cat.label}
                </span>
                <span className="block font-sans text-sm text-cream mt-1 underline underline-offset-4 decoration-cream/40 group-hover:decoration-cream transition-colors duration-300">
                  Voir la galerie
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <Button to="/portfolio" variant="outline">
            Voir tout le portfolio
          </Button>
        </div>
      </div>
    </section>
  );
}
