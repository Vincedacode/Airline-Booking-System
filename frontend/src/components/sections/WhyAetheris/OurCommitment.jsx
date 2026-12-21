
import { MessageCircle, ShieldCheck, TrendingUp } from "lucide-react";
import Reveal from "../../animations/Reveal";

const commitments = [
  {
    icon: ShieldCheck,
    title: "Safety comes first",
    description:
      "We believe passenger wellbeing should always be central to every travel decision and operational process.",
  },
  {
    icon: MessageCircle,
    title: "Clear communication",
    description:
      "Passengers deserve understandable information about their bookings, travel requirements and available services.",
  },
  {
    icon: TrendingUp,
    title: "Always moving forward",
    description:
      "We believe a better travel experience comes from listening, learning and continually improving.",
  },
];

export default function OurCommitment() {
  return (
    <section className="bg-[#f4f8fc] px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal direction="left">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-sky-700">
              What guides us
            </span>

            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-[#07192f] sm:text-5xl">
              A commitment that goes beyond the journey.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-500">
              The way we approach travel matters. Our values shape the
              experience we aim to create for every passenger, every time.
            </p>
          </div>
        </Reveal>

        <div className="space-y-4">
          {commitments.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} direction="right" delay={index * 0.12}>
                <article className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-sky-200 hover:shadow-lg sm:p-7">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                    <Icon size={23} strokeWidth={1.8} />
                  </span>

                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#07192f]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
