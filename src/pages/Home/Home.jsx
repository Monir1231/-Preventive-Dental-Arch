import Hero from '../../components/common/Hero.jsx';
import About from '../../components/common/About.jsx';
import Services from '../../components/common/Services.jsx';
import Doctor from '../../components/common/Doctor.jsx';
import WhyChoose from '../../components/common/WhyChoose.jsx';
import Gallery from '../../components/common/Gallery.jsx';
import Tips from '../../components/common/Tips.jsx';
import Videos from '../../components/common/Videos.jsx';
import Faq from '../../components/common/Faq.jsx';
import CtaBand from '../../components/common/CtaBand.jsx';
import usePageTitle from '../../hooks/usePageTitle.js';
export default function Home() {
  usePageTitle('');
  return <><Hero /><About /><Services /><Doctor /><WhyChoose /><Gallery /><Tips /><Videos /><Faq /><CtaBand /></>;
}
