
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, Plane, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '/#top' },
  { label: 'Destinations', href: '/americas', isRoute: true },
  { label: 'Flights', href: '/#popular-flights' },
  { label: 'Why Aetheris', href: '/why-aetheris', isRoute: true },
  { label: 'Contact', href: '/contact', isRoute: true },
];

export default function Navbar({ pastHero = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const textColor = pastHero ? 'text-slate-900' : 'text-white';
  const mutedColor = pastHero ? 'text-slate-600' : 'text-white/80';

  const closeMenu = () => setMenuOpen(false);

  // Handle navigation to homepage sections from any page.
 const handleSectionNavigation = (event, href) => {
  event.preventDefault();
  closeMenu();

  navigate(href);
};

useEffect(() => {
  if (location.pathname !== '/' || !location.hash) return;

  const hash = location.hash.slice(1);

  let attempts = 0;
  let frameId;

  const scrollToTarget = () => {
    const target = document.getElementById(hash);

    if (target) {
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 76,
        behavior: 'smooth',
      });
      return;
    }

    // Retry briefly if the homepage section hasn't rendered yet.
    if (attempts < 10) {
      attempts += 1;
      frameId = requestAnimationFrame(scrollToTarget);
    }
  };

  frameId = requestAnimationFrame(scrollToTarget);

  return () => cancelAnimationFrame(frameId);
}, [location.pathname, location.hash]);

  // Scroll after the homepage has rendered.
  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) return;

    const hash = location.hash.slice(1);

    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash);

      if (target) {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - 76,
          behavior: 'smooth',
        });
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  const renderNavLink = (link) => {
    const className = `text-[13px] font-medium transition-colors hover:opacity-70 ${mutedColor}`;

    if (link.isRoute) {
      return (
        <Link
          key={link.label}
          to={link.href}
          onClick={closeMenu}
          className={className}
        >
          {link.label}
        </Link>
      );
    }

    return (
      <a
        key={link.label}
        href={link.href}
        onClick={(event) => handleSectionNavigation(event, link.href)}
        className={className}
      >
        {link.label}
      </a>
    );
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        pastHero
          ? 'bg-white/95 shadow-sm backdrop-blur-md'
          : 'bg-gradient-to-b from-slate-950/50 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          onClick={closeMenu}
          className={`group flex shrink-0 items-center gap-3 ${textColor}`}
          aria-label="Aetheris Airways home"
        >
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
              pastHero
                ? 'bg-slate-900 text-white'
                : 'bg-white/15 text-white backdrop-blur-sm'
            }`}
          >
            <Plane size={21} strokeWidth={1.8} />
          </span>

          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-[0.12em]">
              AETHERIS
            </span>
            <span
              className={`mt-1 text-[9px] font-semibold tracking-[0.32em] ${mutedColor}`}
            >
              AIRWAYS
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_LINKS.map(renderNavLink)}
        </nav>

        {/* Desktop authentication links */}
        <div className="hidden items-center gap-5 lg:flex">
          <Link
            to="/login"
            className={`text-sm font-semibold transition-opacity hover:opacity-70 ${textColor}`}
          >
            Log In
          </Link>

          <Link
            to="/register"
            className={`group flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all ${
              pastHero
                ? 'bg-slate-900 text-white hover:bg-slate-800'
                : 'bg-white text-slate-950 hover:bg-sky-50'
            }`}
          >
            Sign Up
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors lg:hidden ${
            pastHero
              ? 'text-slate-900 hover:bg-slate-100'
              : 'text-white hover:bg-white/10'
          }`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen ? 'max-h-[480px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div
          className={`space-y-5 px-6 pb-7 pt-3 ${
            pastHero ? 'bg-white' : 'bg-slate-950/95 backdrop-blur-xl'
          }`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => {
              const className = `border-b py-3 text-sm font-medium transition-colors ${
                pastHero
                  ? 'border-slate-100 text-slate-700 hover:text-slate-950'
                  : 'border-white/10 text-white/85 hover:text-white'
              }`;

              return link.isRoute ? (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={closeMenu}
                  className={className}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(event) =>
                    handleSectionNavigation(event, link.href)
                  }
                  className={className}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              to="/login"
              onClick={closeMenu}
              className={`flex-1 rounded-lg border py-3 text-center text-sm font-semibold transition-colors ${
                pastHero
                  ? 'border-slate-200 text-slate-900 hover:bg-slate-50'
                  : 'border-white/20 text-white hover:bg-white/10'
              }`}
            >
              Log In
            </Link>

            <Link
              to="/register"
              onClick={closeMenu}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition-colors ${
                pastHero
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'bg-white text-slate-950 hover:bg-sky-50'
              }`}
            >
              Sign Up
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
