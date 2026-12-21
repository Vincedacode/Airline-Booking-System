
import { ArrowUpRight } from "lucide-react";
import Reveal from "../../animations/Reveal";

export default function BrandPhilosophy() {
  return (
    <section
      id="our-philosophy"
      className="bg-white px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Image - intentionally not wrapped in animation */}
        <div className="relative">
          <div className="h-[420px] overflow-hidden rounded-2xl sm:h-[540px]">
            <img
              src="https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=1200&q=85"
              alt="Airplane wing above the clouds"
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          <div className="absolute -bottom-7 right-5 max-w-[230px] rounded-xl bg-[#07192f] p-6 text-white shadow-xl sm:right-8">
            <p className="font-display text-3xl font-semibold">Every mile</p>
            <p className="mt-2 text-sm leading-6 text-white/65">
              An opportunity to make the journey matter.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="pt-5 lg:pt-0">
          <Reveal direction="left">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-sky-700">
              Who we are
            </span>

            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-[#07192f] sm:text-5xl">
              Every journey
              <br />
              has a story.
            </h2>

            <p className="mt-7 text-base leading-8 text-slate-500">
              Travel is about more than reaching a destination. It's about
              the experiences along the way, the people we meet and the
              possibilities that open up when we explore the world.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-500">
              At Aetheris Airways, our vision is to make those journeys
              simpler, more comfortable and more meaningful. We want every
              passenger to feel informed, supported and confident throughout
              their travel experience.
            </p>

            <div className="mt-9 flex items-center gap-3 border-t border-slate-100 pt-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-50 text-sky-700">
                <ArrowUpRight size={20} />
              </span>

              <span className="text-sm font-semibold text-[#07192f]">
                Travel beyond expectations.
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
