import { useState } from 'react';
import { Calendar, MapPin, Plane, Users } from 'lucide-react';

const CABIN_CLASSES = ['Economy', 'Business', 'First'];

function BookingDetail({ icon: Icon, label, children }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3">
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <p className="mt-1 text-sm font-semibold text-slate-900">{children}</p>
    </div>
  );
}

export default function BookingSection({ sectionRef }) {
  const [selectedCabinClass, setSelectedCabinClass] = useState('Business');
  const [bookingNotice, setBookingNotice] = useState(null);

  const handleContinue = () => {
    setBookingNotice(`Flight search triggered for ${selectedCabinClass} Class (LHR → HND).`);
  };

  return (
    <section id="booking-anchor" ref={sectionRef} className="relative z-10 flex min-h-screen flex-col justify-center bg-slate-50 px-6 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-sky-700">Aetheris Airways · Worldwide Departures</p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl" style={{ textWrap: 'balance' }}>
            Ready to reserve your seat onboard?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Scroll back up at any time to exit the cabin and glide back outside above the clouds, or preview your departure preferences below.
          </p>
        </div>

        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {CABIN_CLASSES.map((tier) => (
                <button key={tier} type="button" onClick={() => setSelectedCabinClass(tier)} aria-pressed={selectedCabinClass === tier}
                  className={`shrink-0 whitespace-nowrap rounded-md px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${selectedCabinClass === tier ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
                  {tier}
                </button>
              ))}
            </div>
            <span className="text-xs text-slate-500">Nonstop international service · 142 destinations</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <BookingDetail icon={MapPin} label="From">London Heathrow (LHR)</BookingDetail>
            <BookingDetail icon={Plane} label="To">Tokyo Haneda (HND)</BookingDetail>
            <BookingDetail icon={Calendar} label="Departure"><time dateTime="2026-05-14">14 May 2026</time></BookingDetail>
            <BookingDetail icon={Users} label="Passengers">1 Adult · {selectedCabinClass}</BookingDetail>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-500" aria-live="polite">
              {bookingNotice ?? 'Hero component integration preview — connect your Spring Boot flight search endpoint here.'}
            </p>
            <button type="button" onClick={handleContinue} className="shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800">
              Continue to Flight Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
