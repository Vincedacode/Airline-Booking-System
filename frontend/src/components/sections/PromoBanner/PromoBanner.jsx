import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function PromoBanner() {
  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="group relative isolate min-h-[420px] overflow-hidden rounded-3xl bg-[#07192f] sm:min-h-[460px]">
          {/* Background image */}
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=90"
            alt="Airplane wing above a sea of clouds"
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
          />

          {/* Overlays */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07192f]/95 via-[#07192f]/75 to-[#07192f]/10" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07192f]/45 via-transparent to-transparent" />

          <div className="flex min-h-[420px] items-center px-7 py-14 sm:min-h-[460px] sm:px-12 lg:px-16">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-sky-300">
                <span className="h-px w-7 bg-sky-300" />
                The world is yours
              </span>

              <h2 className="font-display mt-5 text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Your next great
                <span className="block text-sky-300">escape starts here.</span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
                From spontaneous getaways to long-awaited adventures, let
                Aetheris Airways take you somewhere extraordinary.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#destinations"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-all hover:bg-sky-100"
                >
                  Explore destinations
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href="#booking-anchor"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/15"
                >
                  Book your journey
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Decorative corner detail */}
          <div className="pointer-events-none absolute bottom-7 right-8 hidden items-center gap-3 text-white/65 lg:flex">
            <span className="h-px w-10 bg-white/40" />
            <span className="text-[10px] font-medium uppercase tracking-[0.2em]">
              Aetheris Airways
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}