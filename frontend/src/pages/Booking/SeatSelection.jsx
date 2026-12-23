
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Plane,
  Armchair,
  Check,
  Users,
  AlertCircle,
} from 'lucide-react';

// Demonstration seats that are already occupied.
const OCCUPIED_SEATS = [
  '1A', '1F', '2C', '3D',
  '4B', '5E', '6A', '6F',
  '7C', '8D', '9B', '10E',
];

const ROWS = Array.from({ length: 12 }, (_, index) => index + 1);
const LEFT_SEATS = ['A', 'B', 'C'];
const RIGHT_SEATS = ['D', 'E', 'F'];

export default function SeatSelection() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    searchDetails,
    selectedFlight,
    passengers = [],
    contact,
  } = location.state || {};

  const [activePassenger, setActivePassenger] = useState(0);
  const [selectedSeats, setSelectedSeats] = useState({});
  const [error, setError] = useState('');

  // Prevent direct access without passenger and flight information.
  if (!searchDetails || !selectedFlight || passengers.length === 0) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-5">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
          <AlertCircle size={40} className="mx-auto mb-4 text-amber-500" />

          <h1 className="text-2xl font-bold text-slate-900">
            Booking information missing
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Please complete your passenger details before selecting seats.
          </p>

          <button
            onClick={() => navigate('/booking/passengers')}
            className="mt-6 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
          >
            Back to passenger details
          </button>
        </div>
      </main>
    );
  }

  const currentPassenger = passengers[activePassenger];

  const getPassengerName = (passenger) => {
    const name = `${passenger.firstName || ''} ${passenger.lastName || ''}`.trim();
    return name || `${passenger.type} passenger`;
  };

  const handleSeatSelection = (seatNumber) => {
    if (OCCUPIED_SEATS.includes(seatNumber)) return;

    const existingPassenger = Object.entries(selectedSeats).find(
      ([passengerId, seat]) =>
        seat === seatNumber && passengerId !== currentPassenger.id
    );

    if (existingPassenger) {
      setError('This seat has already been selected by another passenger.');
      return;
    }

    setSelectedSeats((current) => {
      const updated = { ...current };

      if (updated[currentPassenger.id] === seatNumber) {
        delete updated[currentPassenger.id];
      } else {
        updated[currentPassenger.id] = seatNumber;
      }

      return updated;
    });

    setError('');
  };

  const handleContinue = () => {
    const missingSeats = passengers.filter(
      (passenger) => !selectedSeats[passenger.id]
    );

    if (missingSeats.length > 0) {
      setError(
        `Please select a seat for every passenger. ${missingSeats.length} passenger(s) still need a seat.`
      );
      return;
    }

    const passengerSeats = passengers.map((passenger) => ({
      passengerId: passenger.id,
      passengerName: getPassengerName(passenger),
      seat: selectedSeats[passenger.id],
    }));

    navigate('/booking/review', {
      state: {
        searchDetails,
        selectedFlight,
        passengers,
        contact,
        passengerSeats,
      },
    });
  };

  const getSeatStatus = (seatNumber) => {
    if (OCCUPIED_SEATS.includes(seatNumber)) return 'occupied';

    if (selectedSeats[currentPassenger.id] === seatNumber) {
      return 'selected';
    }

    if (Object.values(selectedSeats).includes(seatNumber)) {
      return 'assigned';
    }

    return 'available';
  };

  const renderSeat = (row, letter) => {
    const seatNumber = `${row}${letter}`;
    const status = getSeatStatus(seatNumber);

    const seatStyles = {
      available:
        'border-slate-300 bg-white text-slate-700 hover:border-sky-500 hover:bg-sky-50',
      occupied:
        'border-slate-400 bg-slate-300 text-slate-500 cursor-not-allowed',
      selected:
        'border-sky-700 bg-sky-700 text-white shadow-md',
      assigned:
        'border-indigo-600 bg-indigo-100 text-indigo-700 cursor-not-allowed',
    };

    return (
      <button
        key={seatNumber}
        type="button"
        disabled={status === 'occupied' || status === 'assigned'}
        onClick={() => handleSeatSelection(seatNumber)}
        title={`${seatNumber} - ${status}`}
        className={`flex h-9 w-9 items-center justify-center rounded-lg border text-xs font-semibold transition sm:h-10 sm:w-10 ${seatStyles[status]}`}
      >
        {status === 'selected' ? (
          <Check size={17} />
        ) : (
          letter
        )}
      </button>
    );
  };

  const selectedCount = Object.keys(selectedSeats).length;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <button
            onClick={() => navigate('/')}
            className="text-lg font-bold tracking-tight"
          >
            AETHERIS <span className="text-sky-700">AIRWAYS</span>
          </button>

          <span className="text-sm text-slate-500">
            Secure booking
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        {/* Progress */}
        <div className="mb-10">
          <div className="mb-3 flex justify-between">
            <span className="text-sm font-semibold">
              Step 3 of 5
            </span>
            <span className="text-sm text-slate-500">
              Seat selection
            </span>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-3/5 rounded-full bg-sky-600" />
          </div>

          <div className="mt-3 grid grid-cols-5 gap-2 text-[11px] text-slate-500 sm:text-xs">
            <span>Flight</span>
            <span>Passengers</span>
            <span className="font-semibold text-sky-700">Seats</span>
            <span>Review</span>
            <span>Confirmation</span>
          </div>
        </div>

        {/* Heading */}
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
            Make yourself comfortable
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Choose your seats
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
            Select a seat for each passenger. You can see which seats
            are available and which have already been taken.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_330px]">
          {/* Seat selection */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            {/* Passenger tabs */}
            <div className="mb-8">
              <div className="mb-4 flex items-center gap-2">
                <Users size={18} className="text-sky-700" />
                <h2 className="font-semibold">
                  Select passenger
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                {passengers.map((passenger, index) => {
                  const isActive = activePassenger === index;
                  const hasSeat = Boolean(selectedSeats[passenger.id]);

                  return (
                    <button
                      key={passenger.id}
                      type="button"
                      onClick={() => {
                        setActivePassenger(index);
                        setError('');
                      }}
                      className={`min-w-32 rounded-xl border px-4 py-3 text-left transition ${
                        isActive
                          ? 'border-sky-600 bg-sky-50 ring-1 ring-sky-100'
                          : 'border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <p className="text-xs text-slate-500">
                        Passenger {index + 1}
                      </p>

                      <p className="mt-1 max-w-32 truncate text-sm font-semibold">
                        {getPassengerName(passenger)}
                      </p>

                      <p className={`mt-2 text-xs font-medium ${
                        hasSeat ? 'text-emerald-600' : 'text-amber-600'
                      }`}>
                        {hasSeat
                          ? `Seat ${selectedSeats[passenger.id]}`
                          : 'Choose a seat'}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Seat legend */}
            <div className="mb-8 flex flex-wrap gap-x-5 gap-y-3 border-y border-slate-100 py-5">
              {[
                { label: 'Available', style: 'bg-white border-slate-300' },
                { label: 'Occupied', style: 'bg-slate-300 border-slate-400' },
                { label: 'Selected', style: 'bg-sky-700 border-sky-700' },
                { label: 'Other passenger', style: 'bg-indigo-100 border-indigo-600' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className={`h-4 w-4 rounded border ${item.style}`} />
                  <span className="text-xs text-slate-500">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Aircraft seat map */}
            <div className="mx-auto max-w-md">
              {/* Front of aircraft */}
              <div className="mb-6 flex flex-col items-center">
                <Plane
                  size={34}
                  className="mb-3 rotate-[-90deg] text-sky-700"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Front of aircraft
                </p>
              </div>

              <div className="rounded-t-[100px] border border-b-0 border-slate-300 bg-slate-50 px-4 pb-8 pt-10 sm:px-8">
                <div className="mb-5 flex items-center justify-between px-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Window
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Window
                  </span>
                </div>

                <div className="space-y-3">
                  {ROWS.map((row) => (
                    <div
                      key={row}
                      className="grid grid-cols-[1fr_24px_1fr] items-center gap-2 sm:gap-4"
                    >
                      <div className="flex justify-center gap-1.5 sm:gap-2">
                        {LEFT_SEATS.map((letter) =>
                          renderSeat(row, letter)
                        )}
                      </div>

                      <span className="text-center text-xs font-medium text-slate-400">
                        {row}
                      </span>

                      <div className="flex justify-center gap-1.5 sm:gap-2">
                        {RIGHT_SEATS.map((letter) =>
                          renderSeat(row, letter)
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex justify-center">
                  <div className="rounded-lg border border-slate-200 bg-white px-5 py-2 text-xs text-slate-400">
                    Rear cabin
                  </div>
                </div>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="mt-6 flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            {/* Navigation */}
            <div className="mt-8 flex flex-col-reverse justify-between gap-3 border-t border-slate-100 pt-6 sm:flex-row">
              <button
                type="button"
                onClick={() =>
                  navigate('/booking/passengers', {
                    state: {
                      searchDetails,
                      selectedFlight,
                    },
                  })
                }
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <ArrowLeft size={17} />
                Back to passengers
              </button>

              <button
                type="button"
                onClick={handleContinue}
                className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800"
              >
                Continue to review
                <ArrowRight size={17} />
              </button>
            </div>
          </section>

          {/* Booking summary */}
          <aside className="lg:sticky lg:top-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="bg-slate-900 p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Booking summary
                </p>
                <h2 className="mt-2 text-lg font-bold">
                  Your journey
                </h2>
              </div>

              <div className="space-y-5 p-5">
                <div>
                  <p className="text-xs text-slate-400">
                    Flight
                  </p>
                  <p className="mt-1 font-bold">
                    {selectedFlight.flightNumber}
                  </p>
                  <p className="text-xs text-slate-500">
                    {selectedFlight.airline}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold">
                      {searchDetails.origin}
                    </p>
                    <p className="text-xs text-slate-400">From</p>
                  </div>

                  <Plane size={20} className="text-sky-600" />

                  <div className="text-right">
                    <p className="text-2xl font-bold">
                      {searchDetails.destination}
                    </p>
                    <p className="text-xs text-slate-400">To</p>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm text-slate-500">
                      Passengers
                    </span>
                    <span className="text-sm font-semibold">
                      {passengers.length}
                    </span>
                  </div>

                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm text-slate-500">
                      Seats selected
                    </span>
                    <span className="text-sm font-semibold">
                      {selectedCount} / {passengers.length}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-sky-600 transition-all"
                      style={{
                        width: `${(selectedCount / passengers.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h3 className="mb-3 text-sm font-semibold">
                    Selected seats
                  </h3>

                  <div className="space-y-3">
                    {passengers.map((passenger, index) => (
                      <div
                        key={passenger.id}
                        className="flex items-center justify-between gap-3 text-sm"
                      >
                        <span className="truncate text-slate-500">
                          Passenger {index + 1}
                        </span>

                        <span className="font-semibold">
                          {selectedSeats[passenger.id] || 'Not selected'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-sky-50 p-4">
                  <div className="flex items-center gap-2 text-sky-800">
                    <Armchair size={18} />
                    <span className="text-sm font-semibold">
                      Standard seat selection
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Seat selection is free in this demonstration.
                    Seat charges can be introduced when fare rules
                    are connected to the backend.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
