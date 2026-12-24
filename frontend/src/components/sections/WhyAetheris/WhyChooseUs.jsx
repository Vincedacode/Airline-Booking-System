
import {
  HeartHandshake,
  Armchair,
  Globe2,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import Reveal from "../../animations/Reveal";

const benefits = [
  {
    number: "01",
    icon: HeartHandshake,
    title: "Passenger-first service",
    description:
      "A thoughtful approach to travel, with an experience designed around the needs and convenience of passengers.",
  },
  {
    number: "02",
    icon: Armchair,
    title: "Comfort in every mile",
    description:
      "We believe the journey should feel as rewarding as the destination, with comfort at the heart of the experience.",
  },
  {
    number: "03",
    icon: Globe2,
    title: "A world to explore",
    description:
      "Discover new places, experience different cultures and create opportunities through the freedom to travel.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Safety and trust",
    description:
      "We value responsible travel, clear communication and the confidence passengers deserve throughout their journey.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#f4f8fc] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <Reveal direction="up">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-sky-700">
              The Aetheris difference
            </span>

            <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-[#07192f] sm:text-5xl">
              A better journey starts with us.
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-500">
              The little details shape the entire experience. These are the
              principles that guide the way we think about travel.
            </p>
          </div>
        </Reveal>

        {/* Benefit cards - no animation wrappers */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.number}
                className="group flex h-full min-h-[290px] flex-col rounded-2xl border border-slate-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-sky-200 hover:shadow-xl hover:shadow-slate-200/60"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-slate-300">
                    {benefit.number}
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-700 transition-colors duration-300 group-hover:bg-[#07192f] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.8} />
                  </span>
                </div>

                <h3 className="mt-9 font-display text-xl font-semibold text-[#07192f]">
                  {benefit.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-slate-500">
                  {benefit.description}
                </p>

                <div className="mt-6 flex justify-end text-sky-700 transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowUpRight size={19} />
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
