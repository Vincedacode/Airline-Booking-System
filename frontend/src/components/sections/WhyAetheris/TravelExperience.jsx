
import {
  Search,
  CalendarCheck,
  PlaneTakeoff,
  MapPin,
} from "lucide-react";

import Reveal from "../../animations/Reveal";

const journeySteps = [
  {
    number: "01",
    icon: Search,
    title: "Plan your journey",
    description:
      "Explore available flights, compare destinations and find a journey that works for you.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Prepare for departure",
    description:
      "Keep your booking information organised and get ready for your upcoming trip.",
  },
  {
    number: "03",
    icon: PlaneTakeoff,
    title: "Enjoy the journey",
    description:
      "Set off with the information and confidence you need for your travel experience.",
  },
  {
    number: "04",
    icon: MapPin,
    title: "Arrive and explore",
    description:
      "Reach your destination, discover new experiences and make lasting memories.",
  },
];

export default function TravelExperience() {
  return (
    <section className="overflow-hidden bg-[#07192f] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal direction="up">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-sky-300">
              From start to destination
            </span>

            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              The journey is
              <br />
              part of the destination.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-white/60">
              A great travel experience starts long before take-off. We want
              every step of your journey to feel clear, convenient and
              connected.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-white/15 lg:block" />

          {journeySteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal key={step.number} direction="up" delay={index * 0.12}>
                <article className="relative">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-300/30 bg-[#0d2947] text-sky-300">
                    <Icon size={24} strokeWidth={1.7} />
                  </div>

                  <p className="mt-7 text-xs font-bold tracking-[0.2em] text-sky-300">
                    STEP {step.number}
                  </p>

                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/55">
                    {step.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
