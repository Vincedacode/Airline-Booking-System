
import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  Compass,
  Globe2,
  HelpCircle,
  Plane,
  Sparkles,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import BookingSection from "../../components/booking/BookingSection";

import {
  DESTINATIONS,
  HELP_CENTER_ITEMS,
} from "./americasData";

const REGIONS = [
  "All",
  "United States",
  "Canada",
  "South America",
];

export default function Americas() {
  const [regionFilter, setRegionFilter] = useState("All");
  const bookingRef = useRef(null);

  const filteredDestinations = useMemo(() => {
    if (regionFilter === "All") {
      return DESTINATIONS;
    }

    return DESTINATIONS.filter(
      (destination) => destination.region === regionFilter
    );
  }, [regionFilter]);

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSelectDestination = () => {
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-white text-[#07192f]">
      <Navbar pastHero />

      {/* Hero */}
      <section
        id="top"
        className="relative flex min-h-[540px] items-center overflow-hidden bg-[#07192f] pt-24 sm:min-h-[600px]"
      >
        <img
          src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1920&q=85"
          alt="New York City skyline"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#07192f]/95 via-[#07192f]/75 to-[#07192f]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07192f]/60 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-16 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-white/70">
              <Link to="/" className="transition hover:text-white">
                Home
              </Link>
              <ChevronRight size={14} />
              <span>Destinations</span>
              <ChevronRight size={14} />
              <span className="text-sky-300">Americas</span>
            </div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-white backdrop-blur-sm">
              <Globe2 size={15} className="text-sky-300" />
              Discover somewhere new
            </div>

            <h1 className="font-display text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              The Americas,
              <span className="block text-sky-300">
                waiting to be explored.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              From vibrant city streets to breathtaking natural wonders,
              discover remarkable destinations across North and South America
              with Aetheris Airways.
            </p>

            <button
              type="button"
              onClick={scrollToBooking}
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#07192f] transition duration-300 hover:bg-sky-100"
            >
              Explore flights
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-sky-300 via-white/50 to-transparent" />
      </section>

      {/* Shared booking form */}
      <div
        ref={bookingRef}
        className="relative z-20 scroll-mt-24 bg-[#f5f8fc] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <BookingSection />
        </div>
      </div>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
              <Sparkles size={16} />
              A world of possibilities
            </div>

            <h2 className="font-display text-3xl font-semibold leading-tight text-[#07192f] sm:text-4xl lg:text-5xl">
              Two continents.
              <span className="block text-sky-700">
                Countless experiences.
              </span>
            </h2>
          </div>

          <div className="space-y-5 text-[15px] leading-8 text-slate-600 lg:col-span-7">
            <p>
              The Americas offer an extraordinary variety of experiences.
              Discover the energy of New York, enjoy the sunshine of Miami,
              or take in the impressive landscapes that stretch across
              Canada and the United States.
            </p>

            <p>
              Further south, explore the rhythm of Rio de Janeiro, the
              character of Bogotá, and the natural beauty of destinations
              across South America. Whether you're travelling for business,
              adventure or a well-deserved holiday, your next experience
              begins with a journey.
            </p>

            <p>
              Wherever your plans take you, let Aetheris Airways help you
              make the journey part of the experience.
            </p>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section
        id="destinations"
        className="scroll-mt-24 bg-[#f5f8fc] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
                <Compass size={16} />
                Find your destination
              </div>

              <h2 className="font-display text-3xl font-semibold text-[#07192f] sm:text-4xl">
                Explore the Americas
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Discover the cities, cultures and experiences waiting for
                you across the continent.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {REGIONS.map((region) => {
                const isActive = regionFilter === region;

                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setRegionFilter(region)}
                    aria-pressed={isActive}
                    className={`rounded-full border px-4 py-2 text-xs font-medium transition duration-200 ${
                      isActive
                        ? "border-[#07192f] bg-[#07192f] text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-sky-600 hover:text-sky-700"
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-6 text-xs text-slate-500">
            Showing {filteredDestinations.length} destination
            {filteredDestinations.length !== 1 ? "s" : ""}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDestinations.map((destination) => (
              <article
                key={destination.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <button
                  type="button"
                  onClick={handleSelectDestination}
                  className="relative block h-56 w-full overflow-hidden text-left"
                  aria-label={`Explore flights to ${destination.city}`}
                >
                  <img
                    src={destination.image}
                    alt={`${destination.city}, ${destination.country}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#07192f]/80 via-transparent to-transparent" />

                  <span className="absolute right-4 top-4 rounded-full border border-white/30 bg-[#07192f]/70 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {destination.airportCode}
                  </span>

                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 text-white">
                    <div>
                      <h3 className="font-display text-2xl font-semibold">
                        {destination.city}
                      </h3>
                      <p className="mt-1 text-xs text-white/80">
                        {destination.country}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="block text-[10px] uppercase tracking-wider text-white/70">
                        From
                      </span>
                      <span className="text-sm font-semibold">
                        {destination.priceFrom}
                      </span>
                    </div>
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                  <div>
                    <p className="text-sm leading-6 text-slate-600">
                      {destination.tagline}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {destination.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-full bg-[#f1f5f9] px-3 py-1 text-[11px] font-medium text-slate-600"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleSelectDestination}
                    className="flex w-full items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-[#07192f] transition hover:text-sky-700"
                  >
                    <span>Explore flights to {destination.city}</span>
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredDestinations.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
              <p className="font-medium text-[#07192f]">
                No destinations found in this region.
              </p>
              <button
                type="button"
                onClick={() => setRegionFilter("All")}
                className="mt-3 text-sm font-semibold text-sky-700 hover:underline"
              >
                View all destinations
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Quick destination links */}
      <section className="border-b border-slate-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
              Start exploring
            </span>

            <h2 className="mt-3 font-display text-2xl font-semibold text-[#07192f] sm:text-3xl">
              Popular destinations across the Americas
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Choose a destination and start planning your next journey.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {DESTINATIONS.map((destination) => (
              <button
                key={destination.id}
                type="button"
                onClick={handleSelectDestination}
                className="rounded-full border border-slate-200 bg-[#f5f8fc] px-4 py-2.5 text-sm text-slate-700 transition hover:border-[#07192f] hover:bg-[#07192f] hover:text-white"
              >
                Flights to {destination.city}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Help centre */}
      <section className="bg-[#f5f8fc] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#07192f] text-white">
              <HelpCircle size={21} />
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-[#07192f]">
                How can we help?
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Find help with your travel plans and booking.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {HELP_CENTER_ITEMS.map((item) => (
              <Link
                key={item}
                to="/contact"
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 text-sm font-medium text-slate-700 transition hover:border-sky-300 hover:shadow-md"
              >
                <span>{item}</span>
                <ChevronRight
                  size={17}
                  className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-sky-700"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#07192f] py-16 sm:py-20">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
              <Plane size={16} />
              Your journey starts here
            </div>

            <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Ready to discover the Americas?
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/65">
              Find your destination, plan your journey and let Aetheris
              Airways take you there.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToBooking}
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#07192f] transition hover:bg-sky-100"
          >
            Book your flight
            <ArrowRight size={17} />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
