
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Plane,
  UserRound,
  Armchair,
  Mail,
  Phone,
  CalendarDays,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

const formatPrice = (amount) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount || 0);

const formatDate = (date) => {
  if (!date) return 'Not specified';

  return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const getPassengerName = (passenger) =>
  `${passenger.firstName || ''} ${passenger.lastName || ''}`.trim() ||
  'Passenger';

export default function BookingReview() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    searchDetails,
    selectedFlight,
    passengers = [],
    contact,
    passengerSeats = [],
  } = location.state || {};

  if (
    !searchDetails ||
    !selectedFlight ||
    passengers.length === 0 ||
    passengerSeats.length !== passengers.length ||
    !contact
  ) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
          <AlertCircle size={40} className="mx-auto mb-4 text-amber-500" />

          <h1 className="text-2xl font-bold text-slate-900">
            Booking information missing
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Please complete your flight, passenger and seat selections
            before reviewing your booking.
          </p>

          <button
            onClick={() => navigate('/')}
            className="mt-6 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
          >
            Back to homepage
          </button>
        </div>
      </main>
    );
  }

  const pricePerPassenger = Number(selectedFlight.price || 0);
  const passengerTotal = passengers.length;
  const baseFare = pricePerPassenger * passengerTotal;
  const taxesAndFees = 0;
  const total = baseFare + taxesAndFees;

  const handleContinue = () => {
    navigate('/booking/payment', {
      state: {
        searchDetails,
        selectedFlight,
        passengers,
        contact,
        passengerSeats,
        fare: {
          baseFare,
          taxesAndFees,
          total,
        },
      },
    });
  };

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

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
        {/* Progress */}
        <div className="mb-10">
          <div className="mb-3 flex justify-between">
            <span className="text-sm font-semibold">
              Step 4 of 5
            </span>
            <span className="text-sm text-slate-500">
              Review booking
            </span>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-4/5 rounded-full bg-sky-600" />
          </div>

          <div className="mt-3 grid grid-cols-5 gap-2 text-[11px] text-slate-500 sm:text-xs">
            <span>Flight</span>
            <span>Passengers</span>
            <span>Seats</span>
            <span className="font-semibold text-sky-700">Review</span>
            <span>Confirmation</span>
          </div>
        </div>

        {/* Heading */}
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
            Almost ready for takeoff
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Review your booking
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Check that all your information is correct before
            proceeding to payment.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">
          {/* Main review */}
          <div className="space-y-6">
            {/* Flight details */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                    <Plane size={20} />
                  </div>

                  <div>
                    <h2 className="font-bold">Flight details</h2>
                    <p className="text-xs text-slate-500">
                      Your selected journey
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/booking/results', {
                    state: { searchDetails },
                  })}
                  className="text-xs font-semibold text-sky-700 hover:underline"
                >
                  Change flight
                </button>
              </div>

              <div className="p-5 sm:p-6">
                <div className="mb-6">
                  <p className="font-bold text-lg">
                    {selectedFlight.airline}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {selectedFlight.flightNumber}
                  </p>
                </div>

                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                  <div>
                    <p className="text-3xl font-bold">
                      {searchDetails.origin}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Departure
                    </p>
                    <p className="mt-2 text-sm font-semibold">
                      {selectedFlight.departure}
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <Plane size={20} className="text-sky-600" />
                    <div className="h-px w-14 bg-slate-200 sm:w-24" />
                    <span className="text-xs text-slate-500">
                      {selectedFlight.duration}
                    </span>
                    <span className="text-xs text-emerald-600">
                      {selectedFlight.stops}
                    </span>
                  </div>

                  <div className="text-right">
                    <p className="text-3xl font-bold">
                      {searchDetails.destination}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Arrival
                    </p>
                    <p className="mt-2 text-sm font-semibold">
                      {selectedFlight.arrival}
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <CalendarDays size={18} className="mt-0.5 text-sky-700" />
                    <div>
                      <p className="text-xs text-slate-400">
                        Departure date
                      </p>
                      <p className="mt-1 text-sm font-semibold">
                        {formatDate(searchDetails.departureDate)}
                      </p>
                    </div>
                  </div>

                  {searchDetails.tripType === 'roundTrip' && (
                    <div className="flex items-start gap-3">
                      <CalendarDays size={18} className="mt-0.5 text-sky-700" />
                      <div>
                        <p className="text-xs text-slate-400">
                          Return date
                        </p>
                        <p className="mt-1 text-sm font-semibold">
                          {formatDate(searchDetails.returnDate)}
                        </p>
                      </div>
                    </div>
                  )}

                  <div>
                    <p className="text-xs text-slate-400">
                      Cabin class
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {searchDetails.cabinClass}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Passenger details */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                    <UserRound size={20} />
                  </div>

                  <div>
                    <h2 className="font-bold">Passenger details</h2>
                    <p className="text-xs text-slate-500">
                      {passengers.length} passenger(s)
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/booking/passengers', {
                    state: { searchDetails, selectedFlight },
                  })}
                  className="text-xs font-semibold text-sky-700 hover:underline"
                >
                  Edit details
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {passengers.map((passenger, index) => {
                  const seat = passengerSeats.find(
                    (item) => item.passengerId === passenger.id
                  );

                  return (
                    <div key={passenger.id} className="p-5 sm:p-6">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="text-xs text-slate-400">
                            Passenger {index + 1} · {passenger.type}
                          </p>

                          <h3 className="mt-1 font-bold">
                            {getPassengerName(passenger)}
                          </h3>

                          <div className="mt-3 space-y-1 text-sm text-slate-500">
                            <p>
                              Date of birth: {formatDate(passenger.dateOfBirth)}
                            </p>
                            <p>Gender: {passenger.gender}</p>
                            <p>Nationality: {passenger.nationality}</p>
                            {passenger.passportNumber && (
                              <p>
                                Passport: {passenger.passportNumber}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 rounded-xl bg-sky-50 px-4 py-3">
                          <Armchair size={18} className="text-sky-700" />
                          <div>
                            <p className="text-[11px] text-slate-500">
                              Assigned seat
                            </p>
                            <p className="font-bold text-sky-800">
                              {seat?.seat || 'Not assigned'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Contact information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                  <Mail size={20} />
                </div>

                <div>
                  <h2 className="font-bold">Contact information</h2>
                  <p className="text-xs text-slate-500">
                    Booking communication details
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail size={17} className="text-slate-400" />
                  <span className="text-sm">{contact.email}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={17} className="text-slate-400" />
                  <span className="text-sm">{contact.phone}</span>
                </div>
              </div>
            </section>

            {/* Confirmation note */}
            <div className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-semibold text-emerald-800">
                  Your details are ready for review
                </p>
                <p className="mt-1 text-xs leading-5 text-emerald-700">
                  Please verify your information carefully. Passenger
                  names should match the relevant travel documents.
                </p>
              </div>
            </div>
          </div>

          {/* Fare summary */}
          <aside className="lg:sticky lg:top-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="bg-slate-900 p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Payment summary
                </p>
                <h2 className="mt-2 text-lg font-bold">
                  Fare breakdown
                </h2>
              </div>

              <div className="space-y-5 p-5">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">
                    Flight fare × {passengerTotal}
                  </span>
                  <span className="font-semibold">
                    {formatPrice(baseFare)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">
                    Taxes and fees
                  </span>
                  <span className="font-semibold">
                    {formatPrice(taxesAndFees)}
                  </span>
                </div>

                <div className="border-t border-slate-100 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-bold">Total</span>
                    <span className="text-xl font-bold text-sky-800">
                      {formatPrice(total)}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-5 text-slate-400">
                    This is a demonstration fare. Actual taxes, fees,
                    return-leg fares and other charges will be calculated
                    by the backend.
                  </p>
                </div>

                <div className="rounded-xl bg-sky-50 p-4">
                  <div className="flex items-center gap-2 text-sky-800">
                    <ShieldCheck size={19} />
                    <span className="text-sm font-semibold">
                      Secure checkout
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Your booking information will be used to process
                    your reservation.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleContinue}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-4 text-sm font-semibold text-white transition hover:bg-sky-800"
                >
                  Continue to payment
                  <ArrowRight size={17} />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    navigate('/booking/seats', {
                      state: {
                        searchDetails,
                        selectedFlight,
                        passengers,
                        contact,
                        passengerSeats,
                      },
                    })
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  <ArrowLeft size={16} />
                  Back to seats
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
