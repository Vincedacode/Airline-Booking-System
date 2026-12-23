
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    CreditCard,
    Info,
    LockKeyhole,
    Wallet,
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
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
};

export default function Payment() {
    const navigate = useNavigate();
    const location = useLocation();

    const {
        searchDetails,
        selectedFlight,
        passengers,
        contact,
        passengerSeats,
        fare,
    } = location.state || {};

    const [paymentMethod, setPaymentMethod] = useState('card');
    const [isProcessing, setIsProcessing] = useState(false);

    const hasBookingDetails =
        searchDetails &&
        selectedFlight &&
        Array.isArray(passengers) &&
        passengers.length > 0 &&
        Array.isArray(passengerSeats) &&
        passengerSeats.length === passengers.length &&
        contact &&
        fare;

    if (!hasBookingDetails) {
        return (
            <main className="min-h-screen bg-slate-50 px-5 py-24">
                <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-sm">
                    <h1 className="text-2xl font-bold text-slate-900">
                        Booking details unavailable
                    </h1>
                    <p className="mt-3 text-slate-600">
                        Please start the booking process again to continue.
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

    const total = Number(fare.total || 0);

    const handlePayment = () => {
        if (isProcessing) return;

        setIsProcessing(true);

        // Demo payment only. No real payment is processed.
        const bookingReference = `AET-${Date.now().toString().slice(-8)}`;

        navigate('/booking/confirmation', {
            state: {
                searchDetails,
                selectedFlight,
                passengers,
                contact,
                passengerSeats,
                fare,
                bookingReference,
                paymentMethod,
                paymentStatus: 'DEMO_SUCCESS',
                bookingStatus: 'DEMO_CONFIRMED',
            },
        });
    };

    const handleBack = () => {
        navigate('/booking/review', {
            state: {
                searchDetails,
                selectedFlight,
                passengers,
                contact,
                passengerSeats,
                fare,
            },
        });
    };

    return (
        <main className="min-h-screen bg-[#f5f7fa] px-4 pb-16 pt-28 sm:px-6">
            <div className="mx-auto max-w-6xl">

                {/* Page heading */}
                <div className="mb-8">
                    <button
                        onClick={handleBack}
                        className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#07192f]"
                    >
                        <ArrowLeft size={17} />
                        Back to booking review
                    </button>

                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
                        Complete your booking
                    </p>

                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#07192f] sm:text-4xl">
                        Payment
                    </h1>

                    <p className="mt-3 max-w-2xl text-slate-500">
                        You're almost ready to fly. Review your total and
                        choose a payment option to continue.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1fr_380px]">

                    {/* Payment options */}
                    <section className="space-y-6">

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                                    <Wallet size={22} />
                                </div>

                                <div>
                                    <h2 className="text-lg font-bold text-[#07192f]">
                                        Payment method
                                    </h2>
                                    <p className="text-sm text-slate-500">
                                        Select how you want to pay.
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">

                                {/* Card option */}
                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod('card')}
                                    className={`flex w-full items-center gap-4 rounded-xl border p-5 text-left transition ${
                                        paymentMethod === 'card'
                                            ? 'border-sky-600 bg-sky-50/60'
                                            : 'border-slate-200 hover:border-slate-300'
                                    }`}
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#07192f] shadow-sm">
                                        <CreditCard size={22} />
                                    </div>

                                    <div className="flex-1">
                                        <p className="font-semibold text-[#07192f]">
                                            Card payment
                                        </p>
                                        <p className="mt-1 text-sm text-slate-500">
                                            Demo card payment option
                                        </p>
                                    </div>

                                    <span
                                        className={`h-5 w-5 rounded-full border-2 ${
                                            paymentMethod === 'card'
                                                ? 'border-sky-600 bg-sky-600'
                                                : 'border-slate-300'
                                        }`}
                                    >
                                        {paymentMethod === 'card' && (
                                            <span className="m-1 block h-1.5 w-1.5 rounded-full bg-white" />
                                        )}
                                    </span>
                                </button>

                                {/* Bank transfer option */}
                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod('bank-transfer')}
                                    className={`flex w-full items-center gap-4 rounded-xl border p-5 text-left transition ${
                                        paymentMethod === 'bank-transfer'
                                            ? 'border-sky-600 bg-sky-50/60'
                                            : 'border-slate-200 hover:border-slate-300'
                                    }`}
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#07192f] shadow-sm">
                                        <Wallet size={22} />
                                    </div>

                                    <div className="flex-1">
                                        <p className="font-semibold text-[#07192f]">
                                            Bank transfer
                                        </p>
                                        <p className="mt-1 text-sm text-slate-500">
                                            Demo bank transfer option
                                        </p>
                                    </div>

                                    <span
                                        className={`h-5 w-5 rounded-full border-2 ${
                                            paymentMethod === 'bank-transfer'
                                                ? 'border-sky-600 bg-sky-600'
                                                : 'border-slate-300'
                                        }`}
                                    >
                                        {paymentMethod === 'bank-transfer' && (
                                            <span className="m-1 block h-1.5 w-1.5 rounded-full bg-white" />
                                        )}
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Demo payment notice */}
                        <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5">
                            <Info className="mt-0.5 shrink-0 text-amber-700" size={20} />

                            <div>
                                <h3 className="font-semibold text-amber-900">
                                    Demonstration payment
                                </h3>
                                <p className="mt-1 text-sm leading-relaxed text-amber-800">
                                    This is a frontend demonstration. No real
                                    money will be charged, and no payment
                                    information is collected. Continuing will
                                    simulate a successful payment.
                                </p>
                            </div>
                        </div>

                        {/* Security information */}
                        <div className="flex items-center gap-3 px-2 text-sm text-slate-500">
                            <LockKeyhole size={18} />
                            <span>
                                Real payment processing will be integrated later.
                            </span>
                        </div>
                    </section>

                    {/* Booking summary */}
                    <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-[#07192f]">
                            Payment summary
                        </h2>

                        <div className="mt-6 rounded-xl bg-[#07192f] p-5 text-white">
                            <p className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                                Your flight
                            </p>

                            <div className="mt-4 flex items-center justify-between gap-3">
                                <div>
                                    <p className="text-2xl font-bold">
                                        {selectedFlight.origin || searchDetails.origin}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-300">
                                        {formatDate(searchDetails.departureDate)}
                                    </p>
                                </div>

                                <div className="flex flex-1 flex-col items-center">
                                    <span className="text-xs text-sky-200">
                                        {selectedFlight.duration || 'Flight'}
                                    </span>
                                    <div className="my-2 h-px w-full bg-sky-300/50" />
                                    <span className="text-xs text-slate-300">
                                        {selectedFlight.stops || 'Flight'}
                                    </span>
                                </div>

                                <div className="text-right">
                                    <p className="text-2xl font-bold">
                                        {selectedFlight.destination || searchDetails.destination}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-300">
                                        Destination
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 border-t border-white/15 pt-4 text-sm text-slate-300">
                                <p>
                                    Flight number:{' '}
                                    <span className="font-semibold text-white">
                                        {selectedFlight.flightNumber || selectedFlight.code || 'To be assigned'}
                                    </span>
                                </p>
                                <p className="mt-2">
                                    Cabin:{' '}
                                    <span className="font-semibold text-white">
                                        {searchDetails.cabinClass || 'Economy'}
                                    </span>
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 space-y-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">
                                    Passengers
                                </span>
                                <span className="font-semibold text-[#07192f]">
                                    {passengers.length}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">
                                    Base fare
                                </span>
                                <span className="font-semibold text-[#07192f]">
                                    {formatCurrency(fare.baseFare)}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">
                                    Taxes and fees
                                </span>
                                <span className="font-semibold text-[#07192f]">
                                    {formatCurrency(fare.taxesAndFees)}
                                </span>
                            </div>

                            <div className="border-t border-dashed border-slate-200 pt-4">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="font-semibold text-[#07192f]">
                                        Total to pay
                                    </span>
                                    <span className="text-2xl font-bold text-[#07192f]">
                                        {formatCurrency(total)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handlePayment}
                            disabled={isProcessing}
                            className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#07192f] px-6 py-4 font-semibold text-white transition hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <CheckCircle2 size={19} />
                            {isProcessing ? 'Continuing...' : 'Simulate successful payment'}
                            {!isProcessing && <ArrowRight size={18} />}
                        </button>

                        <p className="mt-4 text-center text-xs leading-relaxed text-slate-400">
                            By continuing, you acknowledge that this is a
                            demonstration booking and not a real transaction.
                        </p>
                    </aside>
                </div>
            </div>
        </main>
    );
}
