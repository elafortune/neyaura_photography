import { Link } from 'react-router-dom';

const base =
  'inline-flex items-center justify-center min-h-[48px] px-7 py-3 font-sans text-sm font-medium tracking-wide transition-colors duration-300';

const variants = {
  primary: `${base} bg-blush text-espresso hover:bg-blush-dark`,
  outline: `${base} border border-espresso/50 text-espresso hover:bg-espresso hover:text-cream`,
};

export default function Button({ children, variant = 'primary', to, href, ...props }) {
  const className = variants[variant];

  if (to) {
    return (
      <Link to={to} className={className} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={className} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}
