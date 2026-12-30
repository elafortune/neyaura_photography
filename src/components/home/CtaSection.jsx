import useScrollReveal from '../../hooks/useScrollReveal';

export default function CtaSection() {
  const ref = useScrollReveal();

  return (
    <section className="relative bg-espresso overflow-hidden py-24 md:py-32">
      {/* Texture subtile — lignes diagonales */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #FAF7F2 0, #FAF7F2 1px, transparent 0, transparent 50%)',
          backgroundSize: '24px 24px',
        }}
      />

      <div ref={ref} className="reveal relative z-10 text-center px-6 max-w-2xl mx-auto">
        {/* Ornement */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <span className="w-8 sm:w-12 h-px bg-cream/20" />
          <span className="font-sans text-xs tracking-[0.12em] sm:tracking-[0.25em] whitespace-nowrap uppercase text-cream/80">
            Parlons de votre projet
          </span>
          <span className="w-8 sm:w-12 h-px bg-cream/20" />
        </div>

        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light tracking-[0.1em] text-cream leading-snug">
          Votre histoire mérite
          <br />
          <span className="italic text-blush">d'être immortalisée</span>
        </h2>

        <p className="mt-5 font-sans text-base text-cream/80 leading-relaxed">
          Chaque séance est unique — réservons un moment pour en parler.
        </p>

        <a
          href="https://www.instagram.com/neyaura_photography?igsh=cnU1Y2VsdTY4ZTUw&utm_source=qr"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center min-h-[52px] mt-10 px-10 py-3 font-sans text-sm font-medium tracking-wide bg-blush text-espresso transition-colors duration-300 hover:bg-cream"
        >
          Me contacter
        </a>
      </div>
    </section>
  );
}
