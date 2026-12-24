import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowDown,
    ArrowLeftRight,
    ArrowUpRight,
    Building2,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    House,
    ShoppingBag,
    Utensils,
    Volleyball,
    Landmark,
    Mountain,
    Plane,
    PlaneTakeoff,
    Search,
} from 'lucide-react';

import Navbar from '../../components/layout/Navbar.jsx';
import Footer from '../../components/layout/Footer.jsx';
import Reveal from '../../components/animations/Reveal.jsx';

// Put your photo in public/images/. The navy background shows until you do.
const HERO_IMAGE = '/images/bogota.jpg';

const bookingTabs = [
    { id: 'flight', label: 'Book a flight', icon: Plane, action: 'Search flights' },
    { id: 'stopover', label: 'Stays and stopovers', icon: Building2, action: 'Search packages' },
];

const tripTypes = [
    { id: 'return', label: 'Return' },
    { id: 'oneway', label: 'One way' },
    { id: 'multi', label: 'Multi-city' },
];

const packageTypes = [
    { id: 'stopover', label: 'Stopover' },
    { id: 'bundle', label: 'Flight + Hotel' },
    { id: 'hotel', label: 'Hotels only' },
];

// Add your own photos to public/images/
const guideTabs = [
    {
        id: 'overview',
        label: 'Overview',
        icon: Plane,
        heading: 'Book your visit to Bogota',
        image: '/images/bogota.jpg',
        text: [
            'Colombia’s capital sits high in the Andes, where colonial streets meet glass towers. Colour is everywhere, from painted house fronts to busy market stalls.',
            'Come for a city break with plenty of culture, food and shopping, then slow down in one of its large parks.',
        ],
    },
    {
        id: 'attractions',
        label: 'Attractions',
        icon: Landmark,
        heading: 'Things to do in Bogota',
        image: '/images/bogota_gold.webp',
        text: [
            'Head to Monserrate early for wide views over the city. You can hike up, or ride the funicular or cable car.',
            'The Museo del Oro tells the story of gold in Colombia through a remarkable collection.',
            'Look for street art around La Candelaria and Las Aguas.',
            'In the evening, stroll along Carrera Séptima for street performers, craft stalls and snacks.',
        ],
    },
    {
        id: 'activities',
        label: 'Activities',
        icon: Volleyball,
        heading: 'Activities in Bogota',
        image: '/images/bogota_pitch.webp',
        text: [
            'Catch a football match and enjoy the noise of the home crowd.',
            'On Sundays and public holidays, Ciclovía opens many main roads to cyclists, joggers and walkers.',
            'For a day outdoors, plan a trip to La Chorrera waterfall and its walking trails.',
            'In town, Simón Bolívar Park is a good place to unwind.',
        ],
    },
    {
        id: 'dining',
        label: 'Dining',
        icon: Utensils,
        heading: 'Food in Bogota',
        image: '/images/bogota_food.webp',
        text: [
            'Start with ajiaco, the local chicken and potato soup.',
            'Try an arepa boyacense, a slightly sweet corn cake with cheese.',
            'For dessert, pick up an oblea: thin wafers filled with arequipe or jam.',
            'Zona G is a favourite area for a restaurant dinner.',
        ],
    },
    {
        id: 'shopping',
        label: 'Shopping',
        icon: ShoppingBag,
        heading: 'Shopping in Bogota',
        image: '/images/bogota_shopping.webp',
        text: [
            'Browse La Candelaria for handmade souvenirs and leather goods. Colombia is also known for its emeralds.',
            'On Sundays, explore the flea market near Las Aguas and the stalls along Carrera Séptima.',
            'For shopping centres and designer stores, go to Zona T.',
        ],
    },
];

const fieldClass =
    'mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition hover:border-sky-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-40';

// Local date as YYYY-MM-DD
function getDate(daysAhead = 0) {
    const date = new Date();
    date.setDate(date.getDate() + daysAhead);
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().split('T')[0];
}

function Field({ label, children }) {
    return (
        <label className="block text-sm font-medium text-slate-700">
            {label}
            {children}
        </label>
    );
}

function BookingCard({ initialTo }) {
    const [activeTab, setActiveTab] = useState('flight');
    const [tripType, setTripType] = useState('return');
    const [route, setRoute] = useState({ from: '', to: initialTo });
    const [departure, setDeparture] = useState(() => getDate());
    const [returnDate, setReturnDate] = useState(() => getDate(7));
    const [message, setMessage] = useState('');
    const [packageType, setPackageType] = useState('stopover');
    const [stopLeg, setStopLeg] = useState('outbound');
    const [nights, setNights] = useState(1);
    const [showPromo, setShowPromo] = useState(false);

    const isPackage = activeTab === 'stopover';
    const isHotelOnly = isPackage && packageType === 'hotel';
    const isStopover = isPackage && packageType === 'stopover';

    const action = bookingTabs.find((tab) => tab.id === activeTab).action;

    const updateRoute = (event) => {
        const { name, value } = event.target;
        setRoute((current) => ({ ...current, [name]: value }));
        setMessage('');
    };

    const handleDeparture = (event) => {
        const value = event.target.value;
        setDeparture(value);
        if (returnDate < value) setReturnDate(value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setMessage(
            `This is a frontend demonstration. No search was sent for ${isHotelOnly ? route.to : `${route.from} to ${route.to}`}.`,
        );
    };

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div
                role="tablist"
                aria-label="Booking options"
                className="grid grid-cols-2 bg-slate-100"
            >
                {bookingTabs.map(({ id, label, icon: Icon }) => (
                    <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === id}
                        onClick={() => {
                            setActiveTab(id);
                            setMessage('');
                        }}
                        className={`flex items-center justify-center gap-2 border-b-2 px-3 py-5 text-sm font-semibold transition-colors ${activeTab === id
                                ? 'border-sky-600 bg-white text-sky-700'
                                : 'border-transparent text-slate-500 hover:text-slate-900'
                            }`}
                    >
                        <Icon size={18} />
                        {label}
                    </button>
                ))}
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-8">
                {isPackage && (
                    <div className="mb-6 flex flex-wrap gap-2">
                        {packageTypes.map(({ id, label }) => (
                            <button
                                key={id}
                                type="button"
                                aria-pressed={packageType === id}
                                onClick={() => {
                                    setPackageType(id);
                                    setMessage('');
                                }}
                                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${packageType === id
                                        ? 'bg-[#07192f] text-white'
                                        : 'bg-slate-100 text-slate-600 hover:bg-sky-50'
                                    }`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                )}

                <fieldset className={isHotelOnly ? 'hidden' : 'flex flex-wrap gap-6'}>
                    <legend className="sr-only">Trip type</legend>
                    {tripTypes.map(({ id, label }) => (
                        <label
                            key={id}
                            className="flex cursor-pointer items-center gap-2 text-sm font-medium"
                        >
                            <input
                                type="radio"
                                name="tripType"
                                checked={tripType === id}
                                onChange={() => setTripType(id)}
                                className="h-4 w-4 accent-sky-700"
                            />
                            {label}
                        </label>
                    ))}
                </fieldset>

                {isHotelOnly ? (
                    <Field label="Destination">
                        <input
                            required
                            name="to"
                            value={route.to}
                            onChange={updateRoute}
                            className={fieldClass}
                        />
                    </Field>
                ) : (
                    <div className="mt-6 grid items-end gap-4 md:grid-cols-[1fr_auto_1fr]">
                        <Field label="From">
                            <input
                                required
                                name="from"
                                value={route.from}
                                onChange={updateRoute}
                                placeholder="City or airport"
                                className={fieldClass}
                            />
                        </Field>

                        <button
                            type="button"
                            aria-label="Swap origin and destination"
                            onClick={() => setRoute(({ from, to }) => ({ from: to, to: from }))}
                            className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-sky-700 transition duration-300 hover:rotate-180 hover:bg-sky-50"
                        >
                            <ArrowLeftRight size={17} />
                        </button>

                        <Field label="To">
                            <input
                                required
                                name="to"
                                value={route.to}
                                onChange={updateRoute}
                                placeholder="City or airport"
                                className={fieldClass}
                            />
                        </Field>
                    </div>
                )}

                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <Field label={isHotelOnly ? 'Check-in' : 'Departure'}>
                        <input
                            required
                            type="date"
                            min={getDate()}
                            value={departure}
                            onChange={handleDeparture}
                            className={fieldClass}
                        />
                    </Field>

                    <Field label={isHotelOnly ? 'Check-out' : 'Return'}>
                        <input
                            required
                            type="date"
                            min={departure}
                            value={returnDate}
                            onChange={(event) => setReturnDate(event.target.value)}
                            disabled={!isHotelOnly && tripType !== 'return'}
                            className={fieldClass}
                        />
                    </Field>

                    <Field label={isPackage ? 'Guests / Rooms' : 'Passengers / Class'}>
                        <select name="passengers" className={fieldClass}>
                            {(isPackage
                                ? ['2 Guests, 1 Room', '1 Guest, 1 Room', '4 Guests, 2 Rooms']
                                : [
                                    '1 Passenger, Economy',
                                    '2 Passengers, Economy',
                                    '1 Passenger, Business',
                                ]
                            ).map((option) => (
                                <option key={option}>{option}</option>
                            ))}
                        </select>
                    </Field>
                </div>

                {tripType === 'multi' && !isHotelOnly && (
                    <div className="mt-4 grid gap-4 border-t border-slate-200 pt-4 sm:grid-cols-3">
                        <Field label="Second flight from">
                            <input required placeholder="City or airport" className={fieldClass} />
                        </Field>
                        <Field label="Second flight to">
                            <input required placeholder="City or airport" className={fieldClass} />
                        </Field>
                        <Field label="Second departure">
                            <input required type="date" min={departure} className={fieldClass} />
                        </Field>
                    </div>
                )}

                {isPackage && !isHotelOnly && (
                    <Field label="Cabin class">
                        <select name="cabin" className={`${fieldClass} sm:max-w-xs`}>
                            <option>Economy</option>
                            <option>Business</option>
                        </select>
                    </Field>
                )}

                {isStopover && (
                    <div className="mt-6 grid gap-6 rounded-xl bg-sky-50 p-5 sm:grid-cols-2">
                        <fieldset>
                            <legend className="text-sm font-medium">
                                When should we add your stopover?
                            </legend>
                            <div className="mt-3 flex gap-6">
                                {['outbound', 'return'].map((leg) => (
                                    <label
                                        key={leg}
                                        className="flex items-center gap-2 text-sm capitalize"
                                    >
                                        <input
                                            type="radio"
                                            name="stopLeg"
                                            checked={stopLeg === leg}
                                            onChange={() => setStopLeg(leg)}
                                            disabled={leg === 'return' && tripType === 'oneway'}
                                            className="h-4 w-4 accent-sky-700"
                                        />
                                        {leg}
                                    </label>
                                ))}
                            </div>
                        </fieldset>

                        <div>
                            <p className="text-sm font-medium">Nights at your stopover</p>
                            <div className="mt-3 flex items-center gap-4">
                                <button
                                    type="button"
                                    aria-label="Remove a night"
                                    disabled={nights === 1}
                                    onClick={() => setNights((n) => n - 1)}
                                    className="h-10 w-10 rounded-full border border-slate-300 bg-white transition hover:border-sky-500 disabled:opacity-40"
                                >
                                    −
                                </button>
                                <span aria-live="polite" className="w-4 text-center font-semibold">
                                    {nights}
                                </span>
                                <button
                                    type="button"
                                    aria-label="Add a night"
                                    disabled={nights === 4}
                                    onClick={() => setNights((n) => n + 1)}
                                    className="h-10 w-10 rounded-full border border-slate-300 bg-white transition hover:border-sky-500 disabled:opacity-40"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-5">
                    {!isPackage && (
                        <label className="flex items-center gap-2 text-sm">
                            <input
                                type="checkbox"
                                name="usePoints"
                                className="h-4 w-4 accent-sky-700"
                            />
                            Pay with reward points
                        </label>
                    )}
                    <button
                        type="button"
                        aria-expanded={showPromo}
                        onClick={() => setShowPromo((v) => !v)}
                        className="text-sm font-semibold text-sky-700 hover:text-sky-900"
                    >
                        {showPromo ? '− Remove promo code' : '+ Add promo code'}
                    </button>
                    {showPromo && (
                        <input
                            aria-label="Promo code"
                            placeholder="Promo code"
                            className="rounded-lg border border-slate-200 px-4 py-2 text-sm"
                        />
                    )}
                </div>

                <button
                    type="submit"
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#07192f] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-sky-900 hover:shadow-lg sm:w-auto"
                >
                    <Search size={16} />
                    {isHotelOnly ? 'Search hotels' : action}
                </button>

                <p role="status" className="mt-3 text-sm text-slate-600">
                    {message}
                </p>
            </form>
        </div>
    );
}

function DestinationGuide() {
    const [activeId, setActiveId] = useState('overview');
    const { heading, text, image, label } = guideTabs.find((tab) => tab.id === activeId);

    return (
        <div className="mt-8 overflow-hidden rounded-3xl bg-white shadow-sm">
            <div
                role="tablist"
                aria-label="Bogota guide"
                className="flex overflow-x-auto border-b border-slate-200"
            >
                {guideTabs.map(({ id, label: tabLabel, icon: Icon }) => (
                    <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={activeId === id}
                        onClick={() => setActiveId(id)}
                        className={`flex flex-1 shrink-0 items-center justify-center gap-2 border-b-2 px-5 py-5 text-sm font-semibold transition-colors ${activeId === id
                                ? 'border-sky-600 text-sky-700'
                                : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                    >
                        <Icon size={18} />
                        {tabLabel}
                    </button>
                ))}
            </div>

            <div
                key={activeId}
                role="tabpanel"
                className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr]"
            >
                <Reveal direction="up">
                    <h3 className="font-display text-2xl font-semibold text-[#07192f]">
                        {heading}
                    </h3>
                    {text.map((paragraph) => (
                        <p
                            key={paragraph}
                            className="mt-4 text-sm leading-7 text-slate-600 sm:text-base"
                        >
                            {paragraph}
                        </p>
                    ))}
                </Reveal>

                <div className="group aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-[#07192f] to-sky-700">
                    <img
                        src={image}
                        alt={`Bogota: ${label}`}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                </div>
            </div>
        </div>
    );
}

const cardClass = 'rounded-3xl bg-white p-6 shadow-sm sm:p-10';
const titleClass = 'font-display text-3xl font-semibold tracking-tight text-[#07192f]';
const buttonClass =
    'rounded-lg bg-[#07192f] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-sky-900 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400';

// Sample fares for layout only. Replace with data from your backend.
const destinations = [
    { city: 'Beijing', fare: '₦1,450,000', image: '/images/beijeng.jpg' },
    { city: 'Jakarta', fare: '₦1,280,000', image: '/images/jakarta.jpg' },
    { city: 'London', fare: '₦950,000', image: '/images/london.jpg' },
    { city: 'Cairo', fare: '₦620,000', image: '/images/cairo.jpg' },
    { city: 'Nairobi', fare: '₦540,000', image: '/images/nairobi.jpg' },
    { city: 'Barcelona', fare: '₦890,000', image: '/images/barcelona.jpg' },
    { city: 'Dubai', fare: '₦780,000', image: '/images/dubai.jpg' },
    { city: 'New York', fare: '₦1,350,000', image: '/images/new-york.jpg' },
];

const flightFaqs = [
    [
        'Are there direct flights to Bogota?',
        'Routes and schedules will appear in the search results once the flight service is connected. Check the number of stops before you book.',
    ],
    [
        'How can I fly to Bogota with Aetheris?',
        'Choose your departure city and dates in the booking form. Available connections will be listed when live flight data is added.',
    ],
    [
        'Which cabin classes can I choose?',
        'The booking form offers Economy and Business. Availability will depend on the route and aircraft.',
    ],
    [
        'When should I book?',
        'Booking early usually gives you more choice of dates and seats. Fares can change with season and demand.',
    ],
];

function TripPlanner() {
    const [origin, setOrigin] = useState('Lagos');
    const [selected, setSelected] = useState(null);
    const [message, setMessage] = useState('');

    const months = Array.from({ length: 6 }, (_, index) => {
        const now = new Date();
        const date = new Date(now.getFullYear(), now.getMonth() + index, 1);
        return {
            month: date.toLocaleString('en-GB', { month: 'long' }),
            year: date.getFullYear(),
        };
    });

    return (
        <form
            className={cardClass}
            onSubmit={(event) => {
                event.preventDefault();
                setMessage(`Demonstration only: ${origin} to Bogota in ${selected}.`);
            }}
        >
            <h2 className={titleClass}>
                Start planning your trip to Bogota from{' '}
                <input
                    required
                    aria-label="Departure city"
                    value={origin}
                    onChange={(event) => {
                        setOrigin(event.target.value);
                        setMessage('');
                    }}
                    className="w-52 border-b border-slate-400 bg-transparent outline-none focus:border-sky-600"
                />
            </h2>
            <p className="mt-3 text-sm text-slate-500">Pick the month you would like to travel.</p>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {months.map(({ month, year }) => {
                    const value = `${month} ${year}`;
                    return (
                        <button
                            key={value}
                            type="button"
                            aria-pressed={selected === value}
                            onClick={() => {
                                setSelected(value);
                                setMessage('');
                            }}
                            className={`rounded-2xl border p-4 text-left transition hover:-translate-y-1 hover:border-sky-400 ${selected === value ? 'border-sky-600 bg-sky-50' : 'border-slate-200'}`}
                        >
                            <span className="block font-display text-xl">{month}</span>
                            <span className="mt-2 block text-sm text-slate-500">{year}</span>
                        </button>
                    );
                })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-4">
                <p role="status" className="text-sm text-slate-600">
                    {message}
                </p>
                <button type="submit" disabled={!selected} className={buttonClass}>
                    Search flights
                </button>
            </div>
        </form>
    );
}

function TravelRequirements() {
    const [complete, setComplete] = useState(false);
    const [message, setMessage] = useState('');

    return (
        <form
            className={cardClass}
            onChange={(event) => {
                setComplete(event.currentTarget.checkValidity());
                setMessage('');
            }}
            onSubmit={(event) => {
                event.preventDefault();
                setMessage(
                    'This is a demonstration. Confirm entry, visa and health rules with official government sources before you travel.',
                );
            }}
        >
            <h2 className={titleClass}>Check your travel requirements</h2>
            <p className="mt-3 text-sm text-slate-500">Tell us about your journey and documents.</p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {['Destination', 'Citizenship', 'Country of departure', 'Country of residence'].map(
                    (label) => (
                        <Field key={label} label={label}>
                            <input required className={fieldClass} />
                        </Field>
                    ),
                )}
                <Field label="Document type">
                    <select className={fieldClass}>
                        <option>Ordinary passport</option>
                        <option>Official passport</option>
                        <option>Diplomatic passport</option>
                    </select>
                </Field>
                <Field label="Transit country (optional)">
                    <input className={fieldClass} />
                </Field>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-4">
                <p role="status" className="max-w-xl text-sm text-slate-600">
                    {message}
                </p>
                <button type="submit" disabled={!complete} className={buttonClass}>
                    Submit
                </button>
            </div>
        </form>
    );
}

function DestinationCarousel({ onBook }) {
    const trackRef = useRef(null);
    const [active, setActive] = useState(0);
    const [positions, setPositions] = useState(1);

    // Width of one card plus the gap
    const getStep = () => {
        const [first, second] = trackRef.current.children;
        return second.offsetLeft - first.offsetLeft;
    };

    // Count the places the track can actually stop, which depends on screen width
    const measure = useCallback(() => {
        const track = trackRef.current;
        const step = getStep();
        const last = Math.round((track.scrollWidth - track.clientWidth) / step);
        setPositions(last + 1);
        setActive(Math.min(last, Math.round(track.scrollLeft / step)));
    }, []);

    useEffect(() => {
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, [measure]);

    // Wraps around, so both arrows always respond
    const goTo = (index) => {
        const next = (index + positions) % positions;
        trackRef.current.scrollTo({ left: next * getStep(), behavior: 'smooth' });
    };

    const arrowClass =
        'absolute top-1/2 z-10 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#07192f] shadow-lg transition hover:scale-110 hover:bg-white';

    return (
        <div>
            <h2 className={titleClass}>You might also like</h2>

            <div className="relative mt-6">
                <button
                    type="button"
                    aria-label="Previous destinations"
                    onClick={() => goTo(active - 1)}
                    className={`${arrowClass} -left-3 lg:-left-6`}
                >
                    <ChevronLeft size={22} />
                </button>

                <div
                    ref={trackRef}
                    onScroll={measure}
                    className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto [scrollbar-width:none]"
                >
                    {destinations.map(({ city, fare, image }) => (
                        <article
                            key={city}
                            className="group relative h-[26rem] w-[80%] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#07192f] text-white sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]"
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition duration-700 ease-out group-hover:scale-110"
                                style={{ backgroundImage: `url(${image})` }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#07192f] via-[#07192f]/20 to-transparent" />
                            <div className="absolute inset-0 bg-[#07192f]/50 opacity-0 transition-opacity duration-500 group-focus-within:opacity-100 group-hover:opacity-100" />

                            {/* Slides up on hover; always open on touch screens */}
                            <div className="absolute inset-x-0 bottom-0 translate-y-32 px-6 pb-5 transition-transform duration-500 ease-out group-focus-within:translate-y-0 group-hover:translate-y-0 [@media(hover:none)]:translate-y-0">
                                <h3 className="font-display text-2xl font-semibold">{city}</h3>
                                <p className="mt-2 text-sm">Economy</p>
                                <p className="text-sm">
                                    Sample fare from <strong className="text-lg">{fare}</strong>
                                </p>

                                <div className="mt-4 h-28 opacity-0 transition-opacity duration-500 group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
                                    <button
                                        type="button"
                                        onClick={() => onBook(city)}
                                        className="w-full rounded-full bg-sky-600 py-4 text-sm font-semibold transition hover:bg-sky-500"
                                    >
                                        Book now
                                    </button>
                                    <Link
                                        to="/americas"
                                        className="mt-4 block text-center text-sm font-semibold underline underline-offset-4 hover:text-sky-300"
                                    >
                                        Take a look
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <button
                    type="button"
                    aria-label="Next destinations"
                    onClick={() => goTo(active + 1)}
                    className={`${arrowClass} -right-3 lg:-right-6`}
                >
                    <ChevronRight size={22} />
                </button>
            </div>

            <div className="mt-5 flex justify-center gap-2">
                {Array.from({ length: positions }, (_, index) => (
                    <button
                        key={index}
                        type="button"
                        aria-label={`Go to slide ${index + 1}`}
                        onClick={() => goTo(index)}
                        className={`h-2.5 rounded-full transition-all ${active === index ? 'w-6 bg-[#07192f]' : 'w-2.5 bg-slate-300'}`}
                    />
                ))}
            </div>
        </div>
    );
}

function FlightFaqs() {
    const [open, setOpen] = useState(null);

    return (
        <div>
            <h2 className={titleClass}>Flight FAQs</h2>
            <div className="mt-6 divide-y divide-slate-200 rounded-2xl bg-white px-6">
                {flightFaqs.map(([question, answer], index) => (
                    <div key={question}>
                        <button
                            type="button"
                            aria-expanded={open === index}
                            onClick={() => setOpen(open === index ? null : index)}
                            className="flex w-full items-center gap-4 py-5 text-left font-semibold text-[#07192f] hover:text-sky-700"
                        >
                            <ChevronDown
                                size={18}
                                className={`shrink-0 transition-transform ${open === index ? 'rotate-180' : ''}`}
                            />
                            {question}
                        </button>
                        {open === index && (
                            <p className="pb-5 pl-8 text-sm leading-7 text-slate-600">{answer}</p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

const cityGroups = [
    {
        title: 'Where to next? Look beyond Colombia',
        intro: 'Choose a city to begin your search.',
        cities: [
            'Doha',
            'Dubai',
            'Miami',
            'Melbourne',
            'Madrid',
            'Perth',
            'Brisbane',
            'Bangkok',
            'Guangzhou',
            'Sydney',
            'Tokyo',
            'Delhi',
            'Singapore',
            'Abu Dhabi',
            'Shanghai',
            'Adelaide',
            'Bali/Denpasar',
            'Kuala Lumpur',
            'Hong Kong',
            'Osaka',
        ],
    },
    {
        title: 'Keep exploring after Bogota',
        intro: 'More ideas for your following trip.',
        cities: [
            'Jakarta',
            'Manila',
            'Seoul',
            'Kathmandu',
            'Maldives',
            'Barcelona',
            'Beijing',
            'Auckland',
            'Nairobi',
            'Riyadh',
            'Istanbul',
            'Mumbai',
            'Cairo',
            'Amsterdam',
            'New York',
            'Dammam',
            'Ho Chi Minh City',
        ],
    },
];

function CityLinks({ title, intro, cities, onBook }) {
    return (
        <div>
            <h2 className={titleClass}>{title}</h2>
            <div className={`mt-6 ${cardClass}`}>
                <p className="text-slate-600">{intro}</p>
                <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
                    {cities.map((city) => (
                        <li key={city}>
                            <button
                                type="button"
                                onClick={() => onBook(city)}
                                className="text-left text-sm font-semibold text-[#07192f] underline underline-offset-4 transition hover:translate-x-1 hover:text-sky-700"
                            >
                                Flights to {city}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default function BookFlight() {
    const [destination, setDestination] = useState('Bogota (BOG)');
    const scrollToBooking = () =>
        document.getElementById('booking-anchor')?.scrollIntoView({ behavior: 'smooth' });

    return (
        <div className="min-h-screen bg-white text-slate-900">
            <Navbar pastHero />

            <main>
                {/* Hero */}
                <section
                    className="relative flex min-h-[600px] items-end overflow-hidden bg-[#07192f] bg-cover bg-center pb-36 pt-[76px]"
                    style={{ backgroundImage: `url(${HERO_IMAGE})` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07192f]/90 via-[#07192f]/30 to-[#07192f]/50" />

                    <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
                        <Reveal direction="up">
                            <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                                Book flights to Bogota <span className="text-sky-300">(BOG)</span>
                            </h1>

                            <button
                                type="button"
                                onClick={scrollToBooking}
                                className="group mt-7 inline-flex items-center gap-3 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#07192f] transition hover:bg-sky-50"
                            >
                                Plan your trip
                                <ArrowDown
                                    size={16}
                                    className="transition-transform group-hover:translate-y-1"
                                />
                            </button>
                        </Reveal>
                    </div>
                </section>

                {/* Booking */}
                <section
                    id="booking-anchor"
                    className="relative z-10 -mt-20 scroll-mt-24 px-5 sm:px-8 lg:px-12"
                >
                    <div className="mx-auto max-w-6xl">
                        <Reveal direction="up" delay={0.15}>
                            <BookingCard key={destination} initialTo={destination} />
                        </Reveal>
                    </div>
                </section>

                {/* Destination guide */}
                <section className="mt-16 bg-slate-100 py-14 sm:py-20">
                    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                        <nav
                            aria-label="Breadcrumb"
                            className="flex flex-wrap items-center gap-3 text-sm"
                        >
                            <Link to="/" aria-label="Home" className="hover:text-sky-700">
                                <House size={18} />
                            </Link>
                            <span aria-hidden="true">/</span>
                            <Link to="/americas" className="font-semibold hover:text-sky-700">
                                Destinations
                            </Link>
                            <span aria-hidden="true">/</span>
                            <span aria-current="page" className="text-slate-500">
                                Flights to Bogota
                            </span>
                        </nav>

                        <Reveal direction="left">
                            <h2 className="mt-8 font-display text-3xl font-semibold tracking-tight text-[#07192f] sm:text-4xl">
                                Bogota: high city, warm welcome
                            </h2>
                        </Reveal>

                        <Reveal direction="up" delay={0.15}>
                            <DestinationGuide />
                        </Reveal>
                    </div>
                </section>

                <div className="bg-slate-100 pb-20">
                    <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-8 lg:px-12">
                        <Reveal direction="up">
                            <TripPlanner />
                        </Reveal>
                        <Reveal direction="up">
                            <TravelRequirements />
                        </Reveal>
                        <Reveal direction="up">
                            <DestinationCarousel
                                onBook={(city) => {
                                    setDestination(city);
                                    scrollToBooking();
                                }}
                            />
                        </Reveal>
                        <Reveal direction="up">
                            <FlightFaqs />
                        </Reveal>
                        {cityGroups.map((group) => (
                            <Reveal key={group.title} direction="up">
                                <CityLinks
                                    {...group}
                                    onBook={(city) => {
                                        setDestination(city);
                                        scrollToBooking();
                                    }}
                                />
                            </Reveal>
                        ))}
                    </div>
                </div>

                {/* Closing banner */}
                <section className="bg-[#07192f] px-5 py-16 text-center sm:px-8 sm:py-20">
                    <Reveal direction="up">
                        <PlaneTakeoff size={28} className="mx-auto text-sky-300" />
                        <h2 className="mt-6 font-display text-3xl font-semibold text-white sm:text-4xl">
                            Ready for Bogota?
                        </h2>
                        <button
                            type="button"
                            onClick={scrollToBooking}
                            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#07192f] transition hover:bg-sky-50"
                        >
                            Search flights
                            <ArrowUpRight size={16} />
                        </button>
                    </Reveal>
                </section>
            </main>

            <Footer />
        </div>
    );
}