
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../../animations/Reveal";

const destinations = [
  {
    city: "London",
    country: "United Kingdom",
    code: "LHR",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=85",
  },
  {
    city: "Dubai",
    country: "United Arab Emirates",
    code: "DXB",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    city: "Paris",
    country: "France",
    code: "CDG",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=85",
  },
  {
    city: "Cape Town",
    country: "South Africa",
    code: "CPT",
    image:
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function DestinationShowcase() {
  return (
    <section className="bg-white px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <Reveal direction="up">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-sky-700">
                Discover somewhere new
              </span>

              <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-[#07192f] sm:text-5xl">
                A world of possibilities awaits.
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-slate-500">
                From iconic city skylines to unforgettable landscapes,
                there's always somewhere new to discover.
              </p>
            </div>
          </Reveal>

          <Link
            to="/#destinations"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-sky-700 transition hover:gap-3 hover:text-sky-900"
          >
            Explore destinations
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination, index) => (
            <Reveal key={destination.code} direction="up" delay={index * 0.1}>
              <article className="group relative h-[350px] overflow-hidden rounded-2xl bg-slate-200">
                <img
                  src={destination.image}
                  alt={`${destination.city}, ${destination.country}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#07192f]/90 via-[#07192f]/10 to-transparent" />

                <div className="absolute left-5 top-5 rounded-lg border border-white/30 bg-[#07192f]/30 px-3 py-2 text-xs font-bold tracking-widest text-white backdrop-blur-sm">
                  {destination.code}
                </div>

                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {destination.city}
                    </h3>
                    <p className="mt-1 text-sm text-white/70">
                      {destination.country}
                    </p>
                  </div>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#07192f] transition group-hover:bg-sky-300">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
