
import { useLocation, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    CheckCircle2,
    Plane,
    Download,
    MapPin,
    CalendarDays,
    Clock3,
    UserRound,
    Armchair,
    CreditCard,
} from 'lucide-react';

const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        maximumFractionDigits: 0,
    }).format(Number(amount) || 0);

const formatDate = (date) => {
    if (!date) return 'Not specified';

    return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
};

const getPassengerName = (passenger) =>
    `${passenger.firstName || ''} ${passenger.lastName || ''}`.trim() ||
    'Passenger';

export default function BookingConfirmation() {
    const navigate = useNavigate();
    const location = useLocation();

    const {
        searchDetails,
        selectedFlight,
        passengers,
        contact,
        passengerSeats,
        fare,
        bookingReference,
        paymentMethod,
        paymentStatus,
        bookingStatus,
    } = location.state || {};

    const hasBookingDetails =
        searchDetails &&
        selectedFlight &&
        Array.isArray(passengers) &&
        passengers.length > 0 &&
        Array.isArray(passengerSeats) &&
        fare &&
        bookingReference;

    if (!hasBookingDetails) {
        return (
            <main className="min-h-screen bg-slate-50 px-5 py-24">
                <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-sm">
                    <h1 className="text-2xl font-bold text-slate-900">
                        Confirmation unavailable
                    </h1>
                    <p className="mt-3 text-slate-600">
                        We couldn't find your booking details. Please return
                        to the booking page.
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        className="mt-6 rounded-full bg-[#07192f] px-6 py-3 font-semibold text-white"
                    >
                        Return home
                    </button>
                </div>
            </main>
        );
    }

    const flightOrigin =
        selectedFlight.origin || searchDetails.origin || 'Origin';

    const flightDestination =
        selectedFlight.destination || searchDetails.destination || 'Destination';

    const flightNumber =
        selectedFlight.flightNumber ||
        selectedFlight.code ||
        selectedFlight.flightCode ||
        'To be assigned';

    const total = Number(fare.total || 0);

    const handlePrint = () => {
        window.print();
    };

    return (
        <main className="min-h-screen bg-[#f5f7fa] px-4 pb-16 pt-28 sm:px-6 print:bg-white print:pt-4">
            <div className="mx-auto max-w-4xl">

                {/* Success message */}
                <div className="mb-8 text-center">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <CheckCircle2 size={44} />
                    </div>

                    <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
                        Booking process complete
                    </p>

                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#07192f] sm:text-4xl">
                        You're ready to fly!
                    </h1>

                    <p className="mx-auto mt-3 max-w-xl text-slate-500">
                        Your Aetheris Airways demonstration booking has been
                        created. Here are your booking details.
                    </p>
                </div>

                {/* Booking reference */}
                <section className="mb-6 rounded-2xl bg-[#07192f] p-6 text-white sm:p-8">
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                        <div>
                            <p className="text-sm text-sky-200">
                                Booking reference
                            </p>

                            <p className="mt-2 text-3xl font-bold tracking-widest sm:text-4xl">
                                {bookingReference}
                            </p>

                            <p className="mt-2 text-sm text-slate-300">
                                Keep this reference for your records.
                            </p>
                        </div>

                        <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-4">
                            <div className="flex items-center gap-2 text-emerald-300">
                                <CheckCircle2 size={19} />
                                <span className="font-semibold">
                                    Demo confirmed
                                </span>
                            </div>

                            <p className="mt-2 text-xs text-slate-300">
                                {bookingStatus || 'DEMO_CONFIRMED'}
                            </p>
                        </div>
                    </div>
                </section>

                {/* Flight itinerary */}
                <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    <div className="mb-7 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                            <Plane size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-[#07192f]">
                                Flight itinerary
                            </h2>
                            <p className="text-sm text-slate-500">
                                Your selected flight details
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-7 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                        <div>
                            <p className="text-sm text-slate-500">From</p>
                            <h3 className="mt-1 text-3xl font-bold text-[#07192f]">
                                {flightOrigin}
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                                {formatDate(searchDetails.departureDate)}
                            </p>
                            <p className="mt-2 text-sm font-medium text-slate-700">
                                {selectedFlight.departureTime || 'Departure time'}
                            </p>
                        </div>

                        <div className="flex items-center gap-3 text-sky-600 sm:flex-col">
                            <Plane size={24} />
                            <div className="h-px flex-1 bg-sky-200 sm:h-10 sm:w-px" />
                        </div>

                        <div className="sm:text-right">
                            <p className="text-sm text-slate-500">To</p>
                            <h3 className="mt-1 text-3xl font-bold text-[#07192f]">
                                {flightDestination}
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                                Destination
                            </p>
                            <p className="mt-2 text-sm font-medium text-slate-700">
                                {selectedFlight.arrivalTime || 'Arrival time'}
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-3">
                        <div className="flex items-center gap-3">
                            <CalendarDays className="text-sky-700" size={20} />
                            <div>
                                <p className="text-xs text-slate-500">Travel date</p>
                                <p className="text-sm font-semibold text-[#07192f]">
                                    {formatDate(searchDetails.departureDate)}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Clock3 className="text-sky-700" size={20} />
                            <div>
                                <p className="text-xs text-slate-500">Duration</p>
                                <p className="text-sm font-semibold text-[#07192f]">
                                    {selectedFlight.duration || 'Not specified'}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Plane className="text-sky-700" size={20} />
                            <div>
                                <p className="text-xs text-slate-500">Flight number</p>
                                <p className="text-sm font-semibold text-[#07192f]">
                                    {flightNumber}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4">
                        <div>
                            <p className="text-xs text-slate-500">Cabin class</p>
                            <p className="mt-1 font-semibold text-[#07192f]">
                                {searchDetails.cabinClass || 'Economy'}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">Trip type</p>
                            <p className="mt-1 font-semibold capitalize text-[#07192f]">
                                {(searchDetails.tripType || 'One way').replace(/([A-Z])/g, ' $1')}
                            </p>
                        </div>
                    </div>
                </section>

                {/* Passengers and seats */}
                <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                            <UserRound size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-[#07192f]">
                                Passenger details
                            </h2>
                            <p className="text-sm text-slate-500">
                                {passengers.length} passenger(s)
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {passengers.map((passenger, index) => {
                            const seatAssignment = passengerSeats.find(
                                (item) => item.passengerId === passenger.id
                            );

                            return (
                                <div
                                    key={passenger.id || index}
                                    className="flex flex-col justify-between gap-4 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center"
                                >
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            Passenger {index + 1}
                                        </p>
                                        <p className="mt-1 font-semibold text-[#07192f]">
                                            {getPassengerName(passenger)}
                                        </p>
                                        <p className="mt-1 text-sm text-slate-500">
                                            {passenger.nationality || 'Nationality not specified'}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2 rounded-lg bg-sky-50 px-4 py-3 text-sky-800">
                                        <Armchair size={19} />
                                        <div>
                                            <p className="text-xs text-sky-600">
                                                Assigned seat
                                            </p>
                                            <p className="font-bold">
                                                {seatAssignment?.seat || 'Not assigned'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Contact details */}
                <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    <h2 className="text-lg font-bold text-[#07192f]">
                        Contact information
                    </h2>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        <div>
                            <p className="text-xs text-slate-500">Email address</p>
                            <p className="mt-1 break-all font-medium text-[#07192f]">
                                {contact?.email || 'Not provided'}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">Phone number</p>
                            <p className="mt-1 font-medium text-[#07192f]">
                                {contact?.phone || 'Not provided'}
                            </p>
                        </div>
                    </div>
                </section>

                {/* Payment summary */}
                <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex items-center gap-3">
                        <CreditCard className="text-sky-700" size={22} />
                        <h2 className="text-lg font-bold text-[#07192f]">
                            Payment summary
                        </h2>
                    </div>

                    <div className="mt-6 space-y-4">
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Base fare</span>
                            <span className="font-medium text-[#07192f]">
                                {formatCurrency(fare.baseFare)}
                            </span>
                        </div>

                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Taxes and fees</span>
                            <span className="font-medium text-[#07192f]">
                                {formatCurrency(fare.taxesAndFees)}
                            </span>
                        </div>

                        <div className="flex justify-between border-t border-slate-100 pt-4">
                            <span className="font-semibold text-[#07192f]">
                                Total
                            </span>
                            <span className="text-2xl font-bold text-[#07192f]">
                                {formatCurrency(total)}
                            </span>
                        </div>

                        <div className="flex flex-col gap-2 rounded-xl bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="font-semibold text-amber-900">
                                    Demonstration payment
                                </p>
                                <p className="mt-1 text-sm text-amber-800">
                                    No real money was charged.
                                </p>
                            </div>

                            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                                {paymentStatus || 'DEMO_SUCCESS'}
                            </span>
                        </div>

                        <p className="text-sm text-slate-500">
                            Payment method:{' '}
                            <span className="font-semibold capitalize text-[#07192f]">
                                {(paymentMethod || 'card').replace('-', ' ')}
                            </span>
                        </p>
                    </div>
                </section>

                {/* Actions */}
                <div className="flex flex-col justify-center gap-3 sm:flex-row print:hidden">
                    <button
                        onClick={handlePrint}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 font-semibold text-[#07192f] transition hover:bg-slate-50"
                    >
                        <Download size={18} />
                        Print / Save confirmation
                    </button>

                    <button
                        onClick={() => navigate('/')}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#07192f] px-7 py-3.5 font-semibold text-white transition hover:bg-sky-800"
                    >
                        Return to homepage
                        <ArrowLeft size={18} />
                    </button>
                </div>

                <p className="mt-8 text-center text-xs leading-relaxed text-slate-400">
                    Aetheris Airways · This is a demonstration booking
                    confirmation, not a valid airline ticket.
                </p>
            </div>
        </main>
    );
}
