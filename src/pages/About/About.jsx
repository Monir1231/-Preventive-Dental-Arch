import PageHero from "../../components/common/PageHero.jsx";
import AboutSection from "../../components/common/About.jsx";
import Doctor from "../../components/common/Doctor.jsx";
import Gallery from "../../components/common/Gallery.jsx";
export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Preventing Problems, Preserving Smiles"
        sub="Preventive Dental Arch, Khilgaon — we care about your smile, from root to crown. Your dental health is our top priority."
      />
      <AboutSection />
      <Doctor />
      <Gallery />
    </>
  );
}
