import { Link } from 'react-router-dom';

export default function Navbar({ pastHero = false, onSearchFlights }) {
  const navLinkClass = `transition-colors whitespace-nowrap shrink-0 ${
    pastHero ? 'hover:text-slate-900' : 'hover:text-white'
  }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-8 px-6 py-4 transition-colors duration-200 sm:px-12 ${
        pastHero
          ? 'border-b border-slate-200 bg-white text-slate-900'
          : 'bg-gradient-to-b from-slate-950/55 to-transparent text-white'
      }`}
    >
      <Link to="/" className="shrink-0 whitespace-nowrap font-display text-lg font-semibold tracking-tight" aria-label="Aetheris Airways home">
        Aetheris Airways
      </Link>
      <nav aria-label="Main navigation" className={`hidden items-center gap-7 text-sm font-medium md:flex ${pastHero ? 'text-slate-600' : 'text-white/90'}`}>
        <a href="/#experience" className={navLinkClass}>Cabin Tour</a>
        <a href="/#booking-anchor" className={navLinkClass}>Book Flights</a>
        <a href="/#booking-anchor" className={navLinkClass}>Our Fleet</a>
        <a href="/#booking-anchor" className={navLinkClass}>Destinations</a>
      </nav>
      <div className="shrink-0">
        <button type="button" onClick={onSearchFlights} className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold shadow-sm transition-colors ${pastHero ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-white text-slate-950 hover:bg-sky-50'}`}>
          Search Flights
        </button>
      </div>
    </header>
  );
}
