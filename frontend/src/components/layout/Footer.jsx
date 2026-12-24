import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Plane,
  Twitter,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const footerGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'Destinations', href: '/#destinations' },
      { label: 'Popular Flights', href: '/#popular-flights' },
      { label: 'Book a Flight', href: '/#booking-anchor' },
      { label: 'Cabin Experience', href: '/#experience' },
    ],
  },
  {
    title: 'Travel Information',
    links: [
      { label: 'Baggage Information', href: '/contact#faqs' },
      { label: 'Travel Requirements', href: '/contact#faqs' },
      { label: 'Check-in', href: '/contact#faqs' },
      { label: 'Flight Status', href: '/contact#faqs' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Aetheris', href: '/#top' },
      { label: 'Our Fleet', href: '/#top' },
      { label: 'Careers', href: '/#top' },
      { label: 'Contact Us', href: '/contact', isRoute: true },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Centre', href: '/contact', isRoute: true },
      { label: 'FAQs', href: '/contact#faqs' },
      { label: 'Privacy Policy', href: '/contact#footer-legal' },
      { label: 'Terms & Conditions', href: '/contact#footer-legal' },
    ],
  },
];

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { label: 'Twitter', href: 'https://x.com', icon: Twitter },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
];

export default function Footer() {
  return (
    <footer className="bg-[#07192f] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-10 lg:px-16 lg:pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.4fr_2fr] lg:gap-16">
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-display text-xl font-semibold tracking-tight"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#07192f]">
                <Plane size={19} />
              </span>
              Aetheris Airways
            </Link>

            <p className="mt-5 text-sm leading-7 text-white/55">
              Every journey tells a story. Discover the world with a travel
              experience designed around comfort, connection and possibility.
            </p>

            <div className="mt-7 space-y-3">
              <a
                href="mailto:hello@aetherisairways.example"
                className="flex items-center gap-3 text-xs text-white/65 transition-colors hover:text-sky-300"
              >
                <Mail size={15} />
                hello@aetherisairways.example
              </a>

              <div className="flex items-center gap-3 text-xs text-white/65">
                <MapPin size={15} />
                Lagos, Nigeria
              </div>
            </div>

            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/65 transition-all hover:border-sky-300 hover:bg-sky-300/10 hover:text-sky-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                  {group.title}
                </h3>

                <ul className="mt-5 space-y-4">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      {link.isRoute ? (
                        <Link
                          to={link.href}
                          className="group inline-flex items-center gap-1 text-xs leading-relaxed text-white/50 transition-colors hover:text-sky-300"
                        >
                          {link.label}
                          <ArrowUpRight
                            size={11}
                            className="opacity-0 transition-opacity group-hover:opacity-100"
                          />
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="group inline-flex items-center gap-1 text-xs leading-relaxed text-white/50 transition-colors hover:text-sky-300"
                        >
                          {link.label}
                          <ArrowUpRight
                            size={11}
                            className="opacity-0 transition-opacity group-hover:opacity-100"
                          />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          id="footer-legal"
          className="flex flex-col gap-5 pt-7 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between"
        >
          <p>
            © {new Date().getFullYear()} Aetheris Airways. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#footer-legal" className="transition-colors hover:text-white">
              Privacy
            </a>
            <a href="#footer-legal" className="transition-colors hover:text-white">
              Terms
            </a>
            <a href="/#top" className="transition-colors hover:text-white">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}