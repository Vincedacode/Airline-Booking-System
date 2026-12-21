
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../../animations/Reveal";

export default function WhyCTA() {
  return (
    <section className="relative overflow-hidden bg-[#07192f] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <img
        src="https://images.unsplash.com/photo-1474302770737-173ee21bab63?auto=format&fit=crop&w=2000&q=85"
        alt="Airplane flying through the sky"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#07192f] via-[#07192f]/90 to-[#07192f]/60" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <Reveal direction="up">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-sky-300">
              Your next chapter awaits
            </span>

            <h2 className="mt-6 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Your next journey
              <br />
              starts with Aetheris.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/65">
              Wherever life takes you, make the journey part of the
              experience. Start planning your next adventure today.
            </p>

            <Link
              to="/#booking-anchor"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#07192f] transition hover:bg-sky-100"
            >
              Book your flight
              <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
