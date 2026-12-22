import { Link } from 'react-router';
export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm font-semibold text-cream/60">
      {items.map((it, i) => (
        <span key={it.label}>
          {i > 0 && <span className="mx-2 text-gold">/</span>}
          {it.href ? <Link to={it.href} className="hover:text-gold">{it.label}</Link> : <span className="text-cream">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}
