import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from '../../components/layout/Navbar.jsx';
import BookingSection from '../../components/booking/BookingSection.jsx';
import { AirplaneHero } from '../../components/AirplaneHero/index.js';
import ExploreDestinations from
  '../../components/sections/ExploreDestinations/ExploreDestinations.jsx';
import PopularFlights from '../../components/sections/PoplularFlights/PopularFlights.jsx';  
import PromoBanner from '../../components/sections/PromoBanner/PromoBanner.jsx';
import Newsletter from '../../components/sections/NewsLetter/NewsLetter.jsx';
import Footer from '../../components/layout/Footer.jsx';

export default function Home() {
  const bookingSectionRef = useRef(null);
  const [pastHero, setPastHero] = useState(false);

  const scrollToBookingSection = useCallback(() => {
    bookingSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleHeroProgress = useCallback((progress) => {
    const isPast = progress >= 0.995;
    setPastHero((current) => (current === isPast ? current : isPast));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const section = bookingSectionRef.current;
      if (!section) return;
      setPastHero(section.getBoundingClientRect().top <= 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar pastHero={pastHero} onSearchFlights={scrollToBookingSection} />
      <main>
        <div id="experience">
          <AirplaneHero
            scrollControlled
            showHeadline
            showBookingCTA
            showCabinOverlay
            animationDuration={0.75}
            background="sky"
            onProgressChange={handleHeroProgress}
            onBookFlightClick={scrollToBookingSection}
          />
        </div>
       <BookingSection
  sectionRef={bookingSectionRef}
  id="booking-anchor"
/>
        <ExploreDestinations/>
        <PopularFlights/>
        <PromoBanner/>
        <Newsletter/>
        <Footer/>

      </main>
    </div>
  );
}
