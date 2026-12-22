import PageHero from '../../components/common/PageHero.jsx';
import Doctor from '../../components/common/Doctor.jsx';
import Faq from '../../components/common/Faq.jsx';
export default function Testimonials() {
  return (<>
    <PageHero eyebrow="Patient Guidance" title="Why Patients Choose Us" sub="Real patient reviews will be added here after the clinic confirms them — this demo does not invent testimonials. Until then, here is what patients can expect, plus answers to common questions." />
    <Doctor /><Faq />
  </>);
}
