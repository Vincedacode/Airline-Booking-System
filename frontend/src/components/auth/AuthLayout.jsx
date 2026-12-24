
import { Link } from 'react-router-dom';
import { ArrowLeft, Plane } from 'lucide-react';

export default function AuthLayout({
  children,
  image,
  imageAlt,
  headline,
  description,
  label,
}) {
  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-2">
      {/* Left visual panel */}
      <section className="relative hidden min-h-screen overflow-hidden bg-[#07192f] lg:block">
        <img
          src={image}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#07192f] via-[#07192f]/55 to-[#07192f]/10" />

        <div className="relative z-10 flex min-h-screen flex-col justify-between p-12 xl:p-16">
          <Link to="/" className="inline-flex w-fit items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#07192f]">
              <Plane size={23} />
            </span>

            <span className="font-display text-2xl font-bold tracking-wide text-white">
              AETHERIS
            </span>
          </Link>

          <div className="max-w-lg pb-8">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200 backdrop-blur-sm">
              {label}
            </span>

            <h1 className="mt-7 font-display text-5xl font-semibold leading-tight tracking-tight text-white xl:text-6xl">
              {headline}
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-white/70">
              {description}
            </p>

            <div className="mt-10 flex items-center gap-3">
              <span className="h-1 w-10 rounded-full bg-sky-400" />
              <span className="h-1 w-5 rounded-full bg-white/40" />
              <span className="h-1 w-5 rounded-full bg-white/40" />
            </div>
          </div>

          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Aetheris Airways. All rights reserved.
          </p>
        </div>
      </section>

      {/* Right form panel */}
      <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-12 xl:px-20">
        <div className="flex items-center justify-between lg:justify-end">
          <Link to="/" className="inline-flex items-center gap-2 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#07192f] text-white">
              <Plane size={19} />
            </span>

            <span className="font-display text-lg font-bold tracking-wide text-[#07192f]">
              AETHERIS
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#07192f]"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to home</span>
            <span className="sm:hidden">Home</span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-md">
            {children}
          </div>
        </div>

        <p className="pb-2 text-center text-xs text-slate-400 lg:text-right">
          Your journey begins with Aetheris.
        </p>
      </section>
    </main>
  );
}
