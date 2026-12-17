import { ArrowRight, ArrowUpRight, Plane } from "lucide-react";

const popularRoutes = [
  {
    destination: "London",
    country: "United Kingdom",
    code: "LHR",
    price: "₦850,000",
    duration: "6h 45m",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85",
  },
  {
    destination: "Dubai",
    country: "United Arab Emirates",
    code: "DXB",
    price: "₦720,000",
    duration: "7h 10m",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85",
  },
  {
    destination: "Johannesburg",
    country: "South Africa",
    code: "JNB",
    price: "₦650,000",
    duration: "6h 15m",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85",
  },
  {
    destination: "Accra",
    country: "Ghana",
    code: "ACC",
    price: "₦280,000",
    duration: "1h 10m",
    image:
      "https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?auto=format&fit=crop&w=900&q=85",
  },
];

function FlightCard({ flight }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10">
      <div className="relative h-52 overflow-hidden">
        <img
          src={flight.image}
          alt={`${flight.destination}, ${flight.country}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />

        <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
          Popular route
        </span>

        <button
          type="button"
          aria-label={`View flights to ${flight.destination}`}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-900 transition-colors hover:bg-sky-100"
        >
          <ArrowUpRight size={17} />
        </button>
      </div>

      <div className="p-5">
        <div>
          <h3 className="font-display text-xl font-semibold text-slate-900">
            {flight.destination}
          </h3>
          <p className="mt-1 text-xs text-slate-500">{flight.country}</p>
        </div>

        <div className="my-5 flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-slate-400">
              From
            </span>
            <span className="mt-1 block text-sm font-semibold text-slate-900">
              LOS
            </span>
            <span className="text-[10px] text-slate-400">Lagos</span>
          </div>

          <div className="flex flex-1 items-center gap-2">
            <div className="h-px flex-1 border-t border-dashed border-slate-300" />
            <Plane size={16} className="rotate-90 text-sky-700" />
            <div className="h-px flex-1 border-t border-dashed border-slate-300" />
          </div>

          <div className="text-right">
            <span className="block text-[10px] uppercase tracking-wider text-slate-400">
              To
            </span>
            <span className="mt-1 block text-sm font-semibold text-slate-900">
              {flight.code}
            </span>
            <span className="text-[10px] text-slate-400">
              {flight.destination}
            </span>
          </div>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div>
            <span className="block text-[10px] text-slate-400">
              Indicative fare
            </span>
            <span className="font-display text-lg font-semibold text-slate-900">
              {flight.price}
            </span>
            <span className="block text-[10px] text-slate-400">
              Per passenger · Sample price
            </span>
          </div>

          <a
            href="#booking-anchor"
            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 transition-colors hover:text-sky-900"
          >
            View flights
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function PopularFlights() {
  return (
    <section
      id="popular-flights"
      className="bg-slate-50 px-5 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-700">
              Your journey starts here
            </span>

            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Popular flights from Lagos.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Explore some of the destinations travellers love. Your next
              journey could be closer than you think.
            </p>
          </div>

          <a
            href="#booking-anchor"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-900 transition-colors hover:text-sky-700"
          >
            Explore all flights
            <ArrowRight size={17} />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popularRoutes.map((flight) => (
            <FlightCard key={flight.code} flight={flight} />
          ))}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-slate-400">
          Fares shown are illustrative examples for this project and are not
          live booking prices. Actual fares will be supplied by the flight
          service when the backend is integrated.
        </p>
      </div>
    </section>
  );
}