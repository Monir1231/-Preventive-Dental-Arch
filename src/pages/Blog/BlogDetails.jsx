import { Link, useParams } from 'react-router';
import ArticleCard from '../../components/cards/ArticleCard.jsx';
import CtaBand from '../../components/common/CtaBand.jsx';
import { articles } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import usePageTitle from '../../hooks/usePageTitle.js';
export default function BlogDetails() {
  const { slug } = useParams();
  const a = articles.find((x) => x.slug === slug);
  usePageTitle(a ? a.title : 'Blog');
  if (!a) return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-semibold text-brand-deep">Article not found</h1>
      <Link to="/blog" className="btn-primary mt-6">Back to Blog</Link>
    </section>
  );
  const more = articles.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <article className="mx-auto max-w-4xl px-4 py-14 lg:px-8">
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-gold-dark"><Icon name="arrow" className="h-4 w-4 rotate-180" />All articles</Link>
        <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.18em] text-gold-dark">{a.category} · {a.readMins} min read · {a.tag}</p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-brand-deep sm:text-5xl">{a.title}</h1>
        <img src={a.image} alt="" className="mt-8 aspect-[16/8] w-full rounded-t-[5rem] rounded-b-[2rem] object-cover shadow-card" />
        <p className="mt-3 text-xs text-slate-500">Demo stock photo.</p>
        <p className="mt-7 text-lg leading-relaxed text-slate-700">{a.body}</p>
      </article>
      <section className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
        <h2 className="font-display text-3xl font-semibold text-brand-deep">More smile care notes</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{more.map((m, i) => <ArticleCard key={m.slug} article={m} index={i} />)}</div>
      </section>
      <CtaBand />
    </>
  );
}
