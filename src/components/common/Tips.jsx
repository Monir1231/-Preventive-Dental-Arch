import { Link } from 'react-router';
import { articles } from '../../constants/site.js';
import ArticleCard from '../cards/ArticleCard.jsx';
import SectionHeading from './SectionHeading.jsx';
export default function Tips() {
  return (
    <section className="bg-brand-soft py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading eyebrow="Dental Education" title="Smile care" accent="notes" sub="General dental education articles for this demo — not a substitute for advice about your own teeth." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 3).map((a, i) => <ArticleCard key={a.slug} article={a} index={i} />)}
        </div>
        <div className="mt-10 text-center"><Link to="/blog" className="btn-outline">All Articles</Link></div>
      </div>
    </section>
  );
}
