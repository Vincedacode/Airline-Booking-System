
import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BaggageClaim,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileText,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Plane,
  RefreshCw,
  Send,
  ShieldCheck,
  Ticket,
  Video,
  Wallet,
} from 'lucide-react';

import Navbar from '../../components/layout/Navbar.jsx';
import Footer from '../../components/layout/Footer.jsx';
import Reveal from '../../components/animations/Reveal.jsx';

const helpCategories = [
  {
    title: 'Manage your booking',
    description:
      'View your itinerary, access your booking details and manage your upcoming trips.',
    icon: Ticket,
    link: '#faqs',
  },
  {
    title: 'Flight changes and cancellations',
    description:
      'Find information about changing travel dates, cancelling flights and rebooking.',
    icon: RefreshCw,
    link: '#faqs',
  },
  {
    title: 'Check-in',
    description:
      'Learn about online check-in, airport check-in and getting your boarding pass.',
    icon: CalendarDays,
    link: '#faqs',
  },
  {
    title: 'Flight status',
    description:
      'Get information about flight schedules, delays, departures and arrivals.',
    icon: Plane,
    link: '#faqs',
  },
  {
    title: 'Baggage information',
    description:
      'Understand baggage allowances, excess baggage, delayed luggage and lost items.',
    icon: BaggageClaim,
    link: '#faqs',
  },
  {
    title: 'Payments and refunds',
    description:
      'Find answers about payment methods, booking charges, cancellations and refunds.',
    icon: Wallet,
    link: '#faqs',
  },
  {
    title: 'Travel requirements',
    description:
      'Prepare for your journey with information about passports, visas and travel documents.',
    icon: FileText,
    link: '#faqs',
  },
  {
    title: 'Special assistance',
    description:
      'Explore assistance for passengers with reduced mobility and other specific needs.',
    icon: ShieldCheck,
    link: '#faqs',
  },
  {
    title: 'Feedback and complaints',
    description:
      'Share your experience, raise a concern or send suggestions to improve our service.',
    icon: MessageCircle,
    link: '#feedback',
  },
];

const faqs = [
  {
    question: 'How can I manage my flight booking?',
    answer:
      'You will be able to manage an existing reservation through the Manage Booking area using your booking reference and passenger details. This feature will be connected to the booking service.',
  },
  {
    question: 'Can I change my flight after booking?',
    answer:
      'Flight changes depend on the fare conditions and availability of alternative flights. When booking management is connected, you will be able to review the available options.',
  },
  {
    question: 'How do I check my flight status?',
    answer:
      'Flight status information will allow passengers to check scheduled departures, arrivals and possible delays. This feature will be connected to the flight service.',
  },
  {
    question: 'What should I do if my baggage is delayed?',
    answer:
      'Report the issue to the airline baggage team at the airport before leaving the arrivals area. Keep your baggage identification tag and any report reference provided.',
  },
  {
    question: 'Where can I find baggage allowance information?',
    answer:
      'Baggage allowance depends on your route, cabin and ticket conditions. Check the details associated with your booking before travelling.',
  },
  {
    question: 'How do I request a refund?',
    answer:
      'Refund eligibility depends on your ticket conditions and the reason for cancellation. The refund request feature will be available once the booking and payment services are integrated.',
  },
  {
    question: 'What travel documents should I bring?',
    answer:
      'Passengers should check the entry, transit and identification requirements for every country on their itinerary before departure. Requirements vary depending on nationality and destination.',
  },
  {
    question: 'Can I request special assistance?',
    answer:
      'Passengers who require additional assistance should communicate their needs before travelling. The available assistance request process will be provided through the booking service.',
  },
];

const contactTabs = [
  { id: 'contact', label: 'Contact us', icon: MessageCircle },
  { id: 'location', label: 'Locate us', icon: MapPin },
  { id: 'callback', label: 'Schedule a callback', icon: CalendarDays },
  { id: 'online', label: 'Online call', icon: Video },
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
          {eyebrow}
        </p>
      )}

      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#07192f] sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function ContactInformation() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
          <Mail size={22} />
        </div>

        <h3 className="mt-5 font-display text-xl font-semibold text-[#07192f]">
          Email support
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Have a question or need assistance? Send us an email.
        </p>

        <a
          href="mailto:hello@aetherisairways.example"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900"
        >
          hello@aetherisairways.example
          <ArrowUpRight size={15} />
        </a>

        <p className="mt-3 text-xs text-slate-400">
          Demonstration contact address.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
          <MessageCircle size={22} />
        </div>

        <h3 className="mt-5 font-display text-xl font-semibold text-[#07192f]">
          Live assistance
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Our online support experience is being prepared. You can use the
          email option in the meantime.
        </p>

        <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          Coming soon
        </span>
      </div>
    </div>
  );
}

function LocationPanel() {
  return (
    <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-2xl bg-[#07192f] p-7 text-white sm:p-9">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-sky-300">
          <MapPin size={23} />
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
          Our location
        </p>

        <h3 className="mt-3 font-display text-2xl font-semibold">
          Lagos, Nigeria
        </h3>

        <p className="mt-3 text-sm leading-7 text-white/60">
          Aetheris Airways is presented as a Lagos-based airline in this
          demonstration. Physical office details will be added when confirmed.
        </p>

        <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-6 text-sm text-white/70">
          <Clock3 size={17} className="text-sky-300" />
          Office hours to be announced
        </div>
      </div>

      <div className="flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl bg-slate-100 p-8">
        <div className="max-w-xs text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-sky-700 shadow-sm">
            <MapPin size={25} />
          </div>

          <h3 className="mt-5 font-display text-lg font-semibold text-[#07192f]">
            Visit information
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            A verified office address and map will be displayed here once
            official location details are available.
          </p>
        </div>
      </div>
    </div>
  );
}

function CallbackPanel() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 size={36} className="mx-auto text-emerald-600" />

        <h3 className="mt-4 font-display text-xl font-semibold text-[#07192f]">
          Request received
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          This is a frontend demonstration. Your callback request has not been
          sent to a support team.
        </p>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 text-sm font-semibold text-sky-700 hover:text-sky-900"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div className="mb-7">
        <h3 className="font-display text-xl font-semibold text-[#07192f]">
          Request a callback
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Leave your details and preferred time. This form currently
          demonstrates the interface only.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">
          Full name
          <input
            required
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Phone number
          <input
            required
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+234 ..."
            className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Preferred date
          <input
            required
            name="date"
            type="date"
            min={new Date().toISOString().split('T')[0]}
            className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Preferred time
          <select
            required
            name="time"
            defaultValue=""
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          >
            <option value="" disabled>
              Select a time
            </option>
            <option value="morning">Morning</option>
            <option value="afternoon">Afternoon</option>
            <option value="evening">Evening</option>
          </select>
        </label>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#07192f] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-sky-900"
      >
        Request callback
        <ArrowRight size={16} />
      </button>
    </form>
  );
}

function OnlineCallPanel() {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
        <Video size={28} />
      </div>

      <h3 className="mt-6 font-display text-2xl font-semibold text-[#07192f]">
        Speak with our team online
      </h3>

      <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500">
        Online calls are not available yet. This space can later connect to a
        video support service for passengers who prefer face-to-face assistance.
      </p>

      <span className="mt-6 rounded-full bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-700">
        Online calls coming soon
      </span>
    </div>
  );
}

function ContactTabs() {
  const [activeTab, setActiveTab] = useState('contact');

  return (
    <div>
      <div
        role="tablist"
        aria-label="Contact options"
        className="mb-7 flex gap-2 overflow-x-auto border-b border-slate-200 pb-px"
      >
        {contactTabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            id={`tab-${id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            aria-controls={`panel-${id}`}
            onClick={() => setActiveTab(id)}
            className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-4 text-sm font-semibold transition-colors ${
              activeTab === id
                ? 'border-sky-600 text-sky-700'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </div>

      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
      >
        {activeTab === 'contact' && <ContactInformation />}
        {activeTab === 'location' && <LocationPanel />}
        {activeTab === 'callback' && <CallbackPanel />}
        {activeTab === 'online' && <OnlineCallPanel />}
      </div>
    </div>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="mt-12 border-t border-slate-200">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;

        return (
          <div key={faq.question} className="border-b border-slate-200">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="font-display text-base font-semibold text-[#07192f] sm:text-lg">
                {faq.question}
              </span>

              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                  isOpen
                    ? 'rotate-180 bg-[#07192f] text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <ChevronDown size={17} />
              </span>
            </button>

            {isOpen && (
              <p className="max-w-3xl pb-6 pr-10 text-sm leading-7 text-slate-500">
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function FeedbackSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <section
      id="feedback"
      className="scroll-mt-24 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12">
        <Reveal direction="left">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
              Your voice matters
            </p>

            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#07192f] sm:text-4xl">
              Help us make every journey better.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Share your thoughts, suggestions or concerns. Your feedback helps
              us understand how we can improve the Aetheris experience.
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm text-slate-600">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sky-700 shadow-sm">
                <Headphones size={19} />
              </div>
              We're here to listen.
            </div>
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.15}>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2
                  size={38}
                  className="mx-auto text-emerald-600"
                />

                <h3 className="mt-4 font-display text-xl font-semibold text-[#07192f]">
                  Thank you for your feedback.
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  This is a frontend demonstration. Your feedback has not been
                  sent to a support team.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 text-sm font-semibold text-sky-700 hover:text-sky-900"
                >
                  Send more feedback
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="font-display text-xl font-semibold text-[#07192f]">
                  Send us a message
                </h3>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-medium text-slate-700">
                    Your name
                    <input
                      required
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your name"
                      className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Email address
                    <input
                      required
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    />
                  </label>
                </div>

                <label className="mt-5 block text-sm font-medium text-slate-700">
                  What is your message about?
                  <select
                    name="subject"
                    defaultValue="general"
                    className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  >
                    <option value="general">General enquiry</option>
                    <option value="booking">Booking enquiry</option>
                    <option value="complaint">Complaint</option>
                    <option value="suggestion">Suggestion</option>
                    <option value="compliment">Compliment</option>
                  </select>
                </label>

                <label className="mt-5 block text-sm font-medium text-slate-700">
                  Your message
                  <textarea
                    required
                    name="message"
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className="mt-2 w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#07192f] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-sky-900"
                >
                  Submit feedback
                  <Send size={15} />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar pastHero />

      <main>
        {/* Hero */}
        <section className="relative flex min-h-[480px] items-center overflow-hidden bg-[#07192f] pt-[76px] sm:min-h-[540px]">
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=85"
            alt="Airplane flying above the clouds"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#07192f]/95 via-[#07192f]/75 to-[#07192f]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07192f]/50 via-transparent to-[#07192f]/10" />

          <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
            <Reveal direction="up">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
                  <Headphones size={15} />
                  AETHERIS CUSTOMER CARE
                </span>

                <h1 className="mt-7 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  We're here to
                  <span className="block text-sky-300">help you.</span>
                </h1>

                <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                  From planning your next journey to getting support along the
                  way, find the information and assistance you need right here.
                </p>

                <a
                  href="#help-options"
                  className="mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#07192f] transition hover:bg-sky-50"
                >
                  Explore help options
                  <ArrowDown size={16} />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="absolute bottom-0 right-0 hidden h-1.5 w-1/3 bg-sky-400 sm:block" />
        </section>

        {/* Help categories - intentionally no entrance animation */}
        <section
          id="help-options"
          className="scroll-mt-24 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
                AETHERIS SUPPORT
              </p>

              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#07192f] sm:text-4xl">
                What do you need assistance with?
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
                Whether you're preparing for a trip or need help with an
                existing reservation, find the right information and support
                below.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {helpCategories.map(
                ({ title, description, icon: Icon, link }) => (
                  <a
                    key={title}
                    href={link}
                    className="group flex min-h-[230px] flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-200 hover:border-sky-300 hover:bg-slate-50 sm:p-7"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-700 transition-colors duration-200 group-hover:bg-[#07192f] group-hover:text-white">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>

                    <h3 className="mt-6 font-display text-lg font-semibold text-[#07192f]">
                      {title}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">
                      {description}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-700">
                      Learn more
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </span>
                  </a>
                ),
              )}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faqs"
          className="scroll-mt-24 bg-slate-50 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
              <Reveal direction="left">
                <div>
                  <SectionHeading
                    eyebrow="Helpful information"
                    title="Frequently asked questions"
                    description="Quick answers to common questions about travelling with Aetheris."
                  />

                  <a
                    href="#contact-options"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900"
                  >
                    Still need help? Contact us
                    <ArrowRight size={16} />
                  </a>
                </div>
              </Reveal>

              <Reveal direction="up" delay={0.15}>
                <FAQSection />
              </Reveal>
            </div>
          </div>
        </section>

        {/* Contact options */}
        <section
          id="contact-options"
          className="scroll-mt-24 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <Reveal direction="up">
              <SectionHeading
                eyebrow="Get in touch"
                title="We're just a message away."
                description="Choose the contact option that works best for you. Our support channels will be connected as the platform develops."
                centered
              />
            </Reveal>

            <Reveal direction="up" delay={0.15}>
              <div className="mt-12">
                <ContactTabs />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Feedback */}
        <FeedbackSection />

        {/* Closing banner */}
        <section className="bg-[#07192f] px-5 py-16 text-center sm:px-8 sm:py-20">
          <Reveal direction="up">
            <div className="mx-auto max-w-2xl">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-sky-300">
                <Plane size={22} />
              </div>

              <h2 className="mt-6 font-display text-3xl font-semibold text-white sm:text-4xl">
                Your journey matters to us.
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/60 sm:text-base">
                Wherever you're going, Aetheris is here to make the experience
                better at every step.
              </p>

              <a
                href="/#booking-anchor"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#07192f] transition hover:bg-sky-50"
              >
                Plan your journey
                <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
