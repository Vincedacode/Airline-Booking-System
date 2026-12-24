
import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  CalendarDays,
  ChevronDown,
  MapPin,
  Search,
  Users,
} from 'lucide-react';

import Reveal from '../animations/Reveal.jsx';

const CABIN_CLASSES = ['Economy', 'Business', 'First'];

const AIRPORTS = [
  { code: 'LOS', city: 'Lagos', airport: 'Murtala Muhammed International' },
  { code: 'ABV', city: 'Abuja', airport: 'Nnamdi Azikiwe International' },
  { code: 'LHR', city: 'London', airport: 'Heathrow Airport' },
  { code: 'LGW', city: 'London', airport: 'Gatwick Airport' },
  { code: 'DXB', city: 'Dubai', airport: 'Dubai International' },
  { code: 'CDG', city: 'Paris', airport: 'Charles de Gaulle Airport' },
  { code: 'JNB', city: 'Johannesburg', airport: 'O. R. Tambo International' },
  { code: 'ACC', city: 'Accra', airport: 'Kotoka International' },
  { code: 'HND', city: 'Tokyo', airport: 'Haneda Airport' },
];

const MAX_PASSENGERS = 9;

function getLocalDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

const today = getLocalDate();

function AirportField({ label, value, onChange, excludeCode }) {
  const selectedAirport = AIRPORTS.find(
    (airport) => airport.code === value,
  );

  return (
    <label className="block min-w-0 flex-1">
      <span className="mb-2 block text-xs font-medium text-slate-500">
        {label}
      </span>

      <div className="relative">
        <MapPin
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <select
          value={value}
          onChange={onChange}
          required
          className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-4 pl-10 pr-9 text-sm font-semibold text-slate-900 outline-none transition focus:border-sky-600 focus:ring-2 focus:ring-sky-100"
        >
          {AIRPORTS.filter(
            (airport) => airport.code !== excludeCode,
          ).map((airport) => (
            <option key={airport.code} value={airport.code}>
              {airport.city} ({airport.code})
            </option>
          ))}
        </select>

        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
      </div>

      <span className="mt-1 block truncate text-[10px] text-slate-400">
        {selectedAirport?.airport}
      </span>
    </label>
  );
}

function DateField({ label, value, onChange, min }) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-xs font-medium text-slate-500">
        {label}
      </span>

      <div className="relative">
        <CalendarDays
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="date"
          value={value}
          min={min}
          onChange={onChange}
          required
          className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-10 pr-3 text-sm font-semibold text-slate-900 outline-none transition focus:border-sky-600 focus:ring-2 focus:ring-sky-100"
        />
      </div>
    </label>
  );
}

function PassengerCounter({
  label,
  description,
  value,
  onChange,
  min = 0,
  max = MAX_PASSENGERS,
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-semibold text-slate-900">{label}</p>
        <p className="mt-1 text-xs text-slate-400">{description}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          aria-label={`Remove one ${label.toLowerCase()}`}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-slate-900 disabled:cursor-not-allowed disabled:opacity-30"
        >
          −
        </button>

        <span className="w-4 text-center text-sm font-semibold tabular-nums">
          {value}
        </span>

        <button
          type="button"
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          aria-label={`Add one ${label.toLowerCase()}`}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-slate-900 disabled:cursor-not-allowed disabled:opacity-30"
        >
          +
        </button>
      </div>
    </div>
  );
}

export default function BookingSection({ sectionRef }) {
  const passengerPanelRef = useRef(null);

  const [tripType, setTripType] = useState('roundTrip');
  const [origin, setOrigin] = useState('LOS');
  const [destination, setDestination] = useState('LHR');

  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

  const [cabinClass, setCabinClass] = useState('Economy');

  const [passengers, setPassengers] = useState({
    adults: 1,
    children: 0,
    infants: 0,
  });

  const [passengerPanelOpen, setPassengerPanelOpen] = useState(false);
  const [searchMessage, setSearchMessage] = useState('');
  const [messageType, setMessageType] = useState('info');

  const totalPassengers =
    passengers.adults + passengers.children + passengers.infants;

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        passengerPanelRef.current &&
        !passengerPanelRef.current.contains(event.target)
      ) {
        setPassengerPanelOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setPassengerPanelOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const showMessage = (message, type = 'info') => {
    setSearchMessage(message);
    setMessageType(type);
  };

  const updatePassenger = (type, value) => {
    setPassengers((current) => {
      const updated = {
        ...current,
        [type]: value,
      };

      const total =
        updated.adults + updated.children + updated.infants;

      if (total > MAX_PASSENGERS) return current;
      if (updated.infants > updated.adults) return current;

      return updated;
    });

    setSearchMessage('');
  };

  const handleTripTypeChange = (type) => {
    setTripType(type);

    if (type === 'oneWay') {
      setReturnDate('');
    }

    setSearchMessage('');
  };

  const handleSwap = () => {
    setOrigin(destination);
    setDestination(origin);
    setSearchMessage('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (origin === destination) {
      showMessage(
        'Departure and destination airports must be different.',
        'error',
      );
      return;
    }

    if (!departureDate || departureDate < today) {
      showMessage('Please select a valid departure date.', 'error');
      return;
    }

    if (tripType === 'roundTrip') {
      if (!returnDate) {
        showMessage('Please select a return date.', 'error');
        return;
      }

      if (returnDate < departureDate) {
        showMessage(
          'Return date cannot be earlier than departure date.',
          'error',
        );
        return;
      }
    }

    if (passengers.infants > passengers.adults) {
      showMessage(
        'Each infant must travel with an adult.',
        'error',
      );
      return;
    }

    if (totalPassengers > MAX_PASSENGERS) {
      showMessage(
        `A maximum of ${MAX_PASSENGERS} passengers is allowed per search.`,
        'error',
      );
      return;
    }

    const searchDetails = {
      tripType,
      origin,
      destination,
      departureDate,
      returnDate: tripType === 'roundTrip' ? returnDate : null,
      passengers: {
        adults: passengers.adults,
        children: passengers.children,
        infants: passengers.infants,
        total: totalPassengers,
      },
      cabinClass,
    };

    console.log('Flight search request:', searchDetails);

    showMessage(
      `Your ${origin} → ${destination} search details are ready. Flight availability will be connected when the backend is ready.`,
      'success',
    );

    setPassengerPanelOpen(false);
  };

  return (
    <section
      id="booking-anchor"
      ref={sectionRef}
      className="relative z-10 bg-slate-50 px-5 py-24 sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Animated section heading */}
        <Reveal className="mb-10 max-w-2xl" direction="up">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
            Aetheris Airways · Plan your journey
          </p>

          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Where would you like to go?
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
            Find your next journey with Aetheris Airways. Choose your
            destination, travel dates and preferred cabin.
          </p>
        </Reveal>

        {/* Animated booking form */}
        <Reveal
          direction="up"
          variant="pop"
          delay={0.12}
          duration={0.8}
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
          >
            {/* Trip type and cabin class */}
            <div className="flex flex-col justify-between gap-5 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                {[
                  { value: 'roundTrip', label: 'Round trip' },
                  { value: 'oneWay', label: 'One way' },
                ].map((trip) => (
                  <button
                    key={trip.value}
                    type="button"
                    onClick={() => handleTripTypeChange(trip.value)}
                    aria-pressed={tripType === trip.value}
                    className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                      tripType === trip.value
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {trip.label}
                  </button>
                ))}
              </div>

              <label className="flex items-center gap-3 text-xs font-medium text-slate-600">
                Cabin class

                <select
                  value={cabinClass}
                  onChange={(event) => {
                    setCabinClass(event.target.value);
                    setSearchMessage('');
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-900 outline-none focus:border-sky-600"
                >
                  {CABIN_CLASSES.map((cabin) => (
                    <option key={cabin} value={cabin}>
                      {cabin}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Departure and destination */}
            <div className="relative mt-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
              <AirportField
                label="From"
                value={origin}
                onChange={(event) => {
                  setOrigin(event.target.value);
                  setSearchMessage('');
                }}
                excludeCode={destination}
              />

              <button
                type="button"
                onClick={handleSwap}
                aria-label="Swap departure and destination"
                className="flex h-11 w-11 shrink-0 items-center justify-center self-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-sky-600 hover:text-sky-700 sm:mb-4"
              >
                <ArrowLeftRight size={17} />
              </button>

              <AirportField
                label="To"
                value={destination}
                onChange={(event) => {
                  setDestination(event.target.value);
                  setSearchMessage('');
                }}
                excludeCode={origin}
              />
            </div>

            {/* Travel dates and passengers */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <DateField
                label="Departure"
                value={departureDate}
                min={today}
                onChange={(event) => {
                  const nextDate = event.target.value;

                  setDepartureDate(nextDate);

                  if (returnDate && nextDate > returnDate) {
                    setReturnDate('');
                  }

                  setSearchMessage('');
                }}
              />

              {tripType === 'roundTrip' && (
                <DateField
                  label="Return"
                  value={returnDate}
                  min={departureDate || today}
                  onChange={(event) => {
                    setReturnDate(event.target.value);
                    setSearchMessage('');
                  }}
                />
              )}

              {/* Passenger selector */}
              <div className="relative" ref={passengerPanelRef}>
                <span className="mb-2 block text-xs font-medium text-slate-500">
                  Passengers
                </span>

                <button
                  type="button"
                  onClick={() => setPassengerPanelOpen((open) => !open)}
                  aria-expanded={passengerPanelOpen}
                  aria-haspopup="dialog"
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 text-left outline-none transition hover:border-sky-600"
                >
                  <span className="flex items-center gap-3">
                    <Users size={17} className="text-slate-400" />

                    <span className="text-sm font-semibold text-slate-900">
                      {totalPassengers}{' '}
                      {totalPassengers === 1 ? 'Passenger' : 'Passengers'}
                    </span>
                  </span>

                  <ChevronDown
                    size={16}
                    className={`text-slate-400 transition-transform ${
                      passengerPanelOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {passengerPanelOpen && (
                  <div
                    role="dialog"
                    aria-label="Select passengers"
                    className="absolute right-0 top-full z-30 mt-2 w-full min-w-[280px] rounded-xl border border-slate-200 bg-white p-5 shadow-xl"
                  >
                    <PassengerCounter
                      label="Adults"
                      description="12 years and above"
                      value={passengers.adults}
                      min={1}
                      max={
                        MAX_PASSENGERS -
                        passengers.children -
                        passengers.infants
                      }
                      onChange={(value) =>
                        updatePassenger('adults', value)
                      }
                    />

                    <div className="border-t border-slate-100">
                      <PassengerCounter
                        label="Children"
                        description="2–11 years"
                        value={passengers.children}
                        max={
                          MAX_PASSENGERS -
                          passengers.adults -
                          passengers.infants
                        }
                        onChange={(value) =>
                          updatePassenger('children', value)
                        }
                      />
                    </div>

                    <div className="border-t border-slate-100">
                      <PassengerCounter
                        label="Infants"
                        description="Under 2 years"
                        value={passengers.infants}
                        max={Math.min(
                          passengers.adults,
                          MAX_PASSENGERS -
                            passengers.adults -
                            passengers.children,
                        )}
                        onChange={(value) =>
                          updatePassenger('infants', value)
                        }
                      />
                    </div>

                    <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                      Maximum {MAX_PASSENGERS} passengers per search.
                      Each infant must be accompanied by an adult.
                    </p>

                    <button
                      type="button"
                      onClick={() => setPassengerPanelOpen(false)}
                      className="mt-4 w-full rounded-lg bg-slate-900 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Search and feedback */}
            <div className="mt-8 flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p
                aria-live="polite"
                className={`max-w-xl text-xs leading-relaxed ${
                  messageType === 'error'
                    ? 'text-red-600'
                    : messageType === 'success'
                      ? 'text-emerald-700'
                      : 'text-slate-500'
                }`}
              >
                {searchMessage ||
                  'Choose your travel details to start searching for available flights.'}
              </p>

              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-7 py-4 text-sm font-semibold text-white transition hover:bg-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
              >
                <Search size={17} />
                Search flights
              </button>
            </div>
          </form>
        </Reveal>

        {/* Animated bottom tagline */}
        <Reveal delay={0.2} duration={0.7}>
          <p className="mt-5 text-center text-xs text-slate-400">
            Your journey, your way. Discover more with Aetheris Airways.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
