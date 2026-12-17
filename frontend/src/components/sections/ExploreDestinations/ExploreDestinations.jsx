
import { ArrowUpRight, ArrowRight } from "lucide-react";

const destinations = [
  {
    city: "London",
    country: "United Kingdom",
    code: "LHR",
    description: "Discover iconic landmarks, timeless culture and vibrant city life.",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=85",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    city: "Dubai",
    country: "United Arab Emirates",
    code: "DXB",
    description: "Experience extraordinary architecture and unforgettable luxury.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
  {
    city: "Paris",
    country: "France",
    code: "CDG",
    description: "Fall in love with art, architecture and effortless elegance.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
  {
    city: "Cape Town",
    country: "South Africa",
    code: "CPT",
    description: "Explore breathtaking coastlines and natural wonders.",
    image:
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
  {
    city: "Tokyo",
    country: "Japan",
    code: "HND",
    description: "Discover a fascinating blend of tradition and innovation.",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
];

function DestinationCard({ destination }) {
  return (
    <article
      className={`group relative min-h-[280px] overflow-hidden rounded-2xl bg-slate-800 md:min-h-0 ${destination.className}`}
    >
      <img
        src={destination.image}
        alt={`${destination.city}, ${destination.country}`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
        <div className="max-w-sm text-white">
          <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
            {destination.country} · {destination.code}
          </span>

          <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            {destination.city}
          </h3>

          <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/80 sm:text-sm">
            {destination.description}
          </p>
        </div>

        <a
          href="#booking-anchor"
          aria-label={`Explore flights to ${destination.city}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-slate-950"
        >
          <ArrowUpRight size={19} />
        </a>
      </div>
    </article>
  );
}

export default function ExploreDestinations() {
  return (
    <section
      id="destinations"
      className="bg-white px-5 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-700">
              The world awaits
            </span>

            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Somewhere extraordinary
              <span className="block text-slate-400">
                is waiting for you.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-500 sm:text-base">
              From iconic cities to unforgettable landscapes, discover
              destinations that make every journey worth taking.
            </p>
          </div>

          <a
            href="#booking-anchor"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-900 transition-colors hover:text-sky-700"
          >
            Discover your next journey
            <ArrowRight size={17} />
          </a>
        </div>

        <div className="grid auto-rows-[280px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[260px] lg:grid-cols-4 lg:auto-rows-[250px]">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.code}
              destination={destination}
            />
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-400">
          Discover destinations available through Aetheris Airways.
        </p>
      </div>
    </section>
  );
}
