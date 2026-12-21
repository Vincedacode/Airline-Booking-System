
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../../animations/Reveal";

export default function WhyHero() {
  const scrollToStory = () => {
    document.getElementById("our-philosophy")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="relative flex min-h-[680px] items-center overflow-hidden bg-[#07192f] lg:min-h-[760px]">
      <img
        src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2200&q=90"
        alt="Passenger airplane flying above the clouds"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#07192f]/95 via-[#07192f]/65 to-[#07192f]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07192f]/60 via-transparent to-[#07192f]/10" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-36 sm:px-10 lg:px-16">
        <div className="max-w-3xl">
          <Reveal direction="up">
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-sky-300">
              <span className="h-px w-9 bg-sky-300" />
              The Aetheris difference
            </span>
          </Reveal>

          <Reveal direction="up" delay={0.12}>
            <h1 className="mt-7 font-display text-5xl font-semibold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
              More than a flight.
              <br />
              <span className="text-sky-300">
                A better way to travel.
              </span>
            </h1>
          </Reveal>

          <Reveal direction="up" delay={0.22}>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              We believe every journey should feel effortless, comfortable
              and memorable. Discover a more thoughtful way to plan, manage
              and experience your travels with Aetheris Airways.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.32}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToStory}
                className="inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#07192f] transition hover:bg-sky-100"
              >
                Discover our story
                <ArrowRight size={17} />
              </button>

              <Link
                to="/#booking-anchor"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
              >
                Book a flight
              </Link>
            </div>
          </Reveal>
        </div>

        <button
          type="button"
          onClick={scrollToStory}
          className="absolute bottom-8 left-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:text-white sm:left-10 lg:left-16"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30">
            <ArrowDown size={16} />
          </span>
          Scroll to explore
        </button>
      </div>
    </section>
  );
}
