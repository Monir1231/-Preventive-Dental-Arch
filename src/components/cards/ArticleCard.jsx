import { Link } from 'react-router';
import { Icon } from '../../assets/icons/icons.jsx';
import Reveal from '../common/Reveal.jsx';
export default function ArticleCard({ article, index = 0 }) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-brand/10 bg-white shadow-card transition hover:-translate-y-1">
        <img src={article.image} alt="" className="h-44 w-full object-cover" loading="lazy" />
        <div className="flex flex-1 flex-col p-6">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-gold-dark">{article.category} · {article.readMins} min read</p>
          <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-brand-deep">{article.title}</h3>
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">{article.body}</p>
          <Link to={`/blog/${article.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-gold-dark">Read article <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
      </article>
    </Reveal>
  );
}
