import { useEffect, useRef } from 'react';
import { categories } from '../../data/portfolioData';

export default function CategoryTabs({ active, onChange }) {
  const barRef = useRef(null);

  // Sur téléphone, garde la catégorie active visible dans la barre défilante
  useEffect(() => {
    const bar = barRef.current;
    const tab = bar?.querySelector('[aria-current="true"]');
    if (tab) bar.scrollTo({ left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  return (
    <div className="sticky top-16 md:top-20 z-40 bg-cream/95 backdrop-blur-md border-b border-sand">
      <div ref={barRef} className="relative max-w-7xl mx-auto px-6 overflow-x-auto [scrollbar-width:none]">
        <div className="flex items-center gap-1 py-1.5 min-w-max">
          {categories.map((cat) => (
            <button
              key={cat.id}
              aria-current={active === cat.id}
              onClick={() => onChange(cat.id)}
              className={`font-sans text-xs tracking-[0.15em] uppercase px-4 min-h-[44px] transition-all duration-300 whitespace-nowrap ${
                active === cat.id
                  ? 'text-blush border-b-2 border-blush'
                  : 'text-charcoal/80 hover:text-charcoal'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
