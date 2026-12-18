
import { useState } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";

import Reveal from "../../animations/Reveal.jsx";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setStatus("error");
      return;
    }

    // Temporary frontend demonstration.
    // Connect this to the backend newsletter endpoint later.
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="bg-[#07192f] px-5 py-20 sm:px-10 sm:py-24 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
        {/* Newsletter introduction */}
        <Reveal direction="up">
          <div className="max-w-xl">
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-sky-300">
              Stay in the loop
            </span>

            <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              A little inspiration,
              <span className="block text-sky-300">delivered.</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
              Be the first to hear about exciting destinations, travel inspiration
              and exclusive offers from Aetheris Airways.
            </p>
          </div>
        </Reveal>

        {/* Subscription form */}
        <Reveal direction="up" variant="pop" delay={0.15} duration={0.8}>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300">
                <Mail size={20} />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  Join our travel community
                </h3>
                <p className="mt-1 text-xs text-white/50">
                  Occasional updates. No unnecessary noise.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <label
                htmlFor="newsletter-email"
                className="mb-2 block text-xs font-medium text-white/75"
              >
                Email address
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setStatus("idle");
                  }}
                  placeholder="you@example.com"
                  required
                  className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 transition-colors focus:border-sky-300"
                />

                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-100"
                >
                  Subscribe
                  <ArrowRight size={16} />
                </button>
              </div>

              {status === "success" && (
                <p
                  role="status"
                  className="mt-4 flex items-center gap-2 text-xs text-emerald-300"
                >
                  <CheckCircle2 size={15} />
                  Thanks for subscribing! Newsletter integration is coming soon.
                </p>
              )}

              {status === "error" && (
                <p role="alert" className="mt-4 text-xs text-red-300">
                  Please enter a valid email address.
                </p>
              )}
            </form>

            <p className="mt-5 text-[10px] leading-relaxed text-white/40">
              By subscribing, you agree to receive occasional updates from
              Aetheris Airways. You can unsubscribe at any time.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
