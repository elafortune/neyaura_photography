export default function SectionHeading({ title, subtitle, light = false }) {
  return (
    <div className="mb-10 md:mb-12">
      <h2
        className={`font-serif text-3xl md:text-4xl lg:text-5xl font-light tracking-wide ${
          light ? 'text-cream' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 font-sans text-sm md:text-base tracking-widest uppercase ${
            light ? 'text-warm-gray' : 'text-charcoal/85'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
