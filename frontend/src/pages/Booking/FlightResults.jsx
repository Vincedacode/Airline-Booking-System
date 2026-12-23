import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  CalendarDays,
  Check,
  Clock3,
  Plane,
  Users,
} from 'lucide-react';

const AIRPORTS = {
  LOS: { city: 'Lagos', name: 'Murtala Muhammed International Airport' },
  ABV: { city: 'Abuja', name: 'Nnamdi Azikiwe International Airport' },
  LHR: { city: 'London', name: 'Heathrow Airport' },
  LGW: { city: 'London', name: 'Gatwick Airport' },
  DXB: { city: 'Dubai', name: 'Dubai International Airport' },
  CDG: { city: 'Paris', name: 'Charles de Gaulle Airport' },
  JNB: { city: 'Johannesburg', name: 'O. R. Tambo International Airport' },
  ACC: { city: 'Accra', name: 'Kotoka International Airport' },
  HND: { city: 'Tokyo', name: 'Haneda Airport' },
};

const SAMPLE_FLIGHTS = [
  {
    id: 'AET101',
    airline: 'Aetheris Airways',
    flightNumber: 'AE 101',
    departure: '08:30',
    arrival: '14:45',
    duration: '6h 15m',
    stops: 'Non-stop',
    price: 850000,
  },
  {
    id: 'AET205',
    airline: 'Aetheris Airways',
    flightNumber: 'AE 205',
    departure: '13:15',
    arrival: '19:50',
    duration: '6h 35m',
    stops: 'Non-stop',
    price: 920000,
  },
  {
    id: 'AET309',
    airline: 'Aetheris Airways',
    flightNumber: 'AE 309',
    departure: '21:40',
    arrival: '04:05',
    duration: '6h 25m',
    stops: 'Non-stop',
    price: 780000,
  },
];

const formatPrice = (amount) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);

const formatDate = (date) => {
  if (!date) return 'Not selected';

  return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

function FlightCard({ flight, selected, onSelect }) {
  return (
    <article
      className={`rounded-2xl border bg-white p-5 transition sm:p-6 ${
        selected
          ? 'border-sky-600 ring-2 ring-sky-100'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
            <Plane size={20} />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">
              {flight.airline}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {flight.flightNumber}
            </p>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-between gap-3 sm:justify-center sm:gap-8">
          <div>
            <p className="text-2xl font-semibold tracking-tight text-slate-900">
              {flight.departure}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500">
              Departure
            </p>
          </div>

          <div className="flex flex-1 flex-col items-center">
            <p className="mb-2 text-xs text-slate-500">{flight.duration}</p>
            <div className="relative flex w-full items-center">
              <div className="h-px w-full bg-slate-300" />
              <Plane
                size={15}
                className="absolute left-1/2 -translate-x-1/2 rotate-90 bg-white text-sky-700"
              />
            </div>
            <p className="mt-2 text-xs font-medium text-emerald-700">
              {flight.stops}
            </p>
          </div>

          <div className="text-right">
            <p className="text-2xl font-semibold tracking-tight text-slate-900">
              {flight.arrival}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500">
              Arrival
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 lg:min-w-44 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <p className="text-xs text-slate-500">Price per passenger</p>
          <p className="mt-1 text-xl font-bold text-slate-900">
            {formatPrice(flight.price)}
          </p>

          <button
            type="button"
            onClick={() => onSelect(flight)}
            className={`mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
              selected
                ? 'bg-sky-50 text-sky-800'
                : 'bg-slate-900 text-white hover:bg-sky-800'
            }`}
          >
            {selected ? (
              <>
                <Check size={16} />
                Selected
              </>
            ) : (
              <>
                Select flight
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function FlightResults() {
  const location = useLocation();
  const navigate = useNavigate();

  const searchDetails = location.state?.searchDetails;

 const [selectedFlight, setSelectedFlight] = useState(null);

  if (!searchDetails) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5">
        <div className="max-w-md text-center">
          <Plane className="mx-auto mb-5 text-sky-700" size={36} />
          <h1 className="text-2xl font-semibold text-slate-900">
            Start your journey
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            You need to search for a flight before viewing available options.
          </p>
          <button
            onClick={() => navigate('/')}
            className="mt-6 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-800"
          >
            Back to homepage
          </button>
        </div>
      </main>
    );
  }

  const origin = AIRPORTS[searchDetails.origin];
  const destination = AIRPORTS[searchDetails.destination];

const handleSelectFlight = (flight) => {
  setSelectedFlight(flight);
};

const handleContinue = () => {
  if (!selectedFlight) return;

  navigate('/booking/passengers', {
    state: {
      searchDetails,
      selectedFlight,
    },
  });
};

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-sky-700"
          >
            <ArrowLeft size={17} />
            Back to homepage
          </button>

          <span className="text-lg font-bold tracking-tight text-slate-900">
            AETHERIS <span className="text-sky-700">AIRWAYS</span>
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        {/* Page heading */}
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
            Your journey starts here
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Choose your flight
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
            Compare your flight options and select the journey that works best
            for you.
          </p>
        </div>

        {/* Search summary */}
        <section className="mb-9 rounded-2xl bg-slate-900 p-5 text-white sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-3xl font-semibold">
                  {searchDetails.origin}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {origin?.city || 'Departure'}
                </p>
              </div>

              <ArrowRight className="text-sky-400" size={22} />

              <div>
                <p className="text-3xl font-semibold">
                  {searchDetails.destination}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {destination?.city || 'Destination'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              <div className="flex items-center gap-2">
                <CalendarDays size={17} className="text-sky-400" />
                <div>
                  <p className="text-[11px] text-slate-400">Departure</p>
                  <p className="mt-1 text-sm font-medium">
                    {formatDate(searchDetails.departureDate)}
                  </p>
                </div>
              </div>

              {searchDetails.tripType === 'roundTrip' && (
                <div className="flex items-center gap-2">
                  <ArrowUpDown size={17} className="text-sky-400" />
                  <div>
                    <p className="text-[11px] text-slate-400">Return</p>
                    <p className="mt-1 text-sm font-medium">
                      {formatDate(searchDetails.returnDate)}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2">
                <Users size={17} className="text-sky-400" />
                <div>
                  <p className="text-[11px] text-slate-400">Passengers</p>
                  <p className="mt-1 text-sm font-medium">
                    {searchDetails.passengers.total}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[11px] text-slate-400">Cabin class</p>
                <p className="mt-1 text-sm font-medium">
                  {searchDetails.cabinClass}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Results heading */}
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Available flights
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {SAMPLE_FLIGHTS.length} sample flight options
            </p>
          </div>

          <p className="text-xs text-slate-400">
            <Clock3 className="mr-1 inline" size={13} />
            Times shown are illustrative
          </p>
        </div>

        {/* Flight cards */}
        <div className="space-y-4">
          {SAMPLE_FLIGHTS.map((flight) => (
            <FlightCard
              key={flight.id}
              flight={flight}
              selected={selectedFlight?.id === flight.id}
              onSelect={handleSelectFlight}
            />
          ))}
        </div>

        {/* Selection summary */}
        {selectedFlight && (
          <section className="mt-8 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                  Flight selected
                </p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  {selectedFlight.flightNumber} · {selectedFlight.departure} –{' '}
                  {selectedFlight.arrival}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {formatPrice(selectedFlight.price)} per passenger
                </p>
              </div>

<button
  type="button"
  onClick={handleContinue}
  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800"
>
  Continue to passenger details
  <ArrowRight size={16} />
</button>
            </div>
          </section>
        )}

        <p className="mt-8 text-center text-xs leading-5 text-slate-400">
          Demonstration results only. Flight schedules, fares and availability
          will be supplied by the Aetheris Flight Service when integrated.
        </p>
      </div>
    </main>
  );
}
