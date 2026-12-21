
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

import WhyHero from "../../components/sections/WhyAetheris/WhyHero";
import BrandPhilosophy from "../../components/sections/WhyAetheris/BrandPhilosophy";
import WhyChooseUs from "../../components/sections/WhyAetheris/WhyChooseUs";
import TravelExperience from "../../components/sections/WhyAetheris/TravelExperience";
import DestinationShowcase from "../../components/sections/WhyAetheris/DestinationShowcase";
import OurCommitment from "../../components/sections/WhyAetheris/OurCommitment";
import WhyCTA from "../../components/sections/WhyAetheris/WhyCTA";

export default function WhyAetheris() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar pastHero />

      <main>
        <WhyHero />
        <BrandPhilosophy />
        <WhyChooseUs />
        <TravelExperience />
        <DestinationShowcase />
        <OurCommitment />
        <WhyCTA />
      </main>

      <Footer />
    </div>
  );
}
