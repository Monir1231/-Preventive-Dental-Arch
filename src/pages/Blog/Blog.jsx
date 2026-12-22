import PageHero from '../../components/common/PageHero.jsx';
import ArticleCard from '../../components/cards/ArticleCard.jsx';
import CtaBand from '../../components/common/CtaBand.jsx';
import { articles } from '../../constants/site.js';
import usePageTitle from '../../hooks/usePageTitle.js';
export default function Blog() {
  usePageTitle('Blog');
  return (
    <>
      <PageHero eyebrow="Blog" title="Smile care" accent="notes" sub="General dental education articles, clearly labelled for this demo. For advice about your own teeth, book a consultation." crumb={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />
      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-8 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => <ArticleCard key={a.slug} article={a} index={i} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
