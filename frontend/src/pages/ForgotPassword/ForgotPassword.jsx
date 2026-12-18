
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  Plane,
} from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    // Temporary frontend demonstration.
    // Connect to the password-reset API later.
    setSubmitted(true);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f8fc] px-5 py-12">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sky-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />

      {/* Brand */}
      <Link
        to="/"
        className="absolute left-6 top-7 flex items-center gap-3 sm:left-10 sm:top-9"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#07192f] text-white">
          <Plane size={21} />
        </span>

        <span className="text-sm font-bold tracking-[0.12em] text-[#07192f]">
          AETHERIS
          <span className="ml-1 font-normal tracking-[0.18em]">
            AIRWAYS
          </span>
        </span>
      </Link>

      {/* Back to home */}
      <Link
        to="/"
        className="absolute right-6 top-9 hidden items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#07192f] sm:flex"
      >
        Back to home
        <ArrowRight size={15} />
      </Link>

      {/* Recovery card */}
      <section className="relative z-10 w-full max-w-[470px] rounded-[28px] border border-white bg-white p-7 shadow-[0_20px_70px_rgba(7,25,47,0.08)] sm:p-10">

        {!submitted ? (
          <>
            {/* Icon */}
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
              <Mail size={29} strokeWidth={1.7} />
            </div>

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">
              Account recovery
            </span>

            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#07192f] sm:text-4xl">
              Forgot your password?
            </h1>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              It happens. Enter the email address associated with your
              Aetheris Airways account and we'll help you get back on board.
            </p>

            <form onSubmit={handleSubmit} className="mt-9 space-y-6">
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="h-13 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-[#07192f] outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-sky-600 focus:bg-white focus:ring-4 focus:ring-sky-100"
                />
              </div>

              <button
                type="submit"
                className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#07192f] px-5 text-sm font-semibold text-white transition hover:bg-sky-900 focus:outline-none focus:ring-4 focus:ring-sky-100"
              >
                Send reset instructions
                <ArrowRight size={17} />
              </button>
            </form>
          </>
        ) : (
          <>
            {/* Success state */}
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={31} strokeWidth={1.7} />
            </div>

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">
              Request received
            </span>

            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#07192f] sm:text-4xl">
              Check your inbox.
            </h1>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              If an account exists with this email address, you'll receive
              instructions to reset your password.
            </p>

            <div className="mt-7 flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
              <Mail size={20} className="shrink-0 text-sky-700" />
              <p className="break-all text-sm font-semibold text-[#07192f]">
                {email}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-7 w-full rounded-xl bg-[#07192f] py-3.5 text-sm font-semibold text-white transition hover:bg-sky-900"
            >
              Try another email
            </button>
          </>
        )}

        {/* Back to login */}
        <div className="mt-8 border-t border-slate-100 pt-6">
          <Link
            to="/login"
            className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-[#07192f]"
          >
            <ArrowLeft size={16} />
            Back to sign in
          </Link>
        </div>
      </section>

      {/* Footer */}
      <p className="absolute bottom-6 px-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Aetheris Airways. Travel beyond expectations.
      </p>
    </main>
  );
}
