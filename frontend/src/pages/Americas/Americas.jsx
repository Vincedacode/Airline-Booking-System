import React, { useMemo, useRef, useState } from 'react';
import {
    AnimatePresence,
    motion,
    useScroll,
    useTransform,
} from 'motion/react';
import {
    AlertCircle,
    ArrowLeftRight,
    ArrowRight,
    Calendar,
    ChevronDown,
    ChevronRight,
    HelpCircle,
    Minus,
    Plus,
    Search,
    Sparkles,
    Tag,
    Users,
    X,
} from 'lucide-react';
import {
    AIRPORTS,
    DESTINATIONS,
    HELP_CENTER_ITEMS,
    TRAVEL_ALERTS,
} from './americasData';

const BURGUNDY = '#5C0632';

export default function Americas() {
    // Booking widget state
    const [tripType, setTripType] = useState('Return');
    const [from, setFrom] = useState('Lagos (LOS)');
    const [to, setTo] = useState('New York (JFK)');
    const [departDate, setDepartDate] = useState('2026-12-28');
    const [returnDate, setReturnDate] = useState('2027-01-12');
    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(0);
    const [infants, setInfants] = useState(0);
    const [cabinClass, setCabinClass] = useState('Economy Class');
    const [showPaxMenu, setShowPaxMenu] = useState(false);
    const [showPromo, setShowPromo] = useState(false);
    const [promoCode, setPromoCode] = useState('');

    // Autocomplete dropdown state
    const [activeField, setActiveField] = useState(null);

    // Page & UI state
    const [regionFilter, setRegionFilter] = useState('All');
    const [activeAlertIndex, setActiveAlertIndex] = useState(0);
    const [showAlertsBar, setShowAlertsBar] = useState(true);
    const [searchResultModal, setSearchResultModal] = useState(false);
    const [selectedDest, setSelectedDest] = useState(null);

    const heroRef = useRef(null);
    const bookingRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });
    const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

    const totalPassengers = adults + children + infants;

    const filteredDestinations = useMemo(() => {
        if (regionFilter === 'All') return DESTINATIONS;
        return DESTINATIONS.filter((d) => d.region === regionFilter);
    }, [regionFilter]);

    const matchingAirports = (query) => {
        const q = query.toLowerCase();
        return AIRPORTS.filter(
            (a) =>
                a.city.toLowerCase().includes(q) ||
                a.code.toLowerCase().includes(q) ||
                a.country.toLowerCase().includes(q)
        ).slice(0, 6);
    };

    const handleSwap = () => {
        setFrom(to);
        setTo(from);
    };

    const handleUpdatePax = (type, delta) => {
        if (delta > 0 && totalPassengers >= 9) return;
        if (type === 'adults') {
            const next = adults + delta;
            if (next >= 1 && next <= 9) setAdults(next);
        } else if (type === 'children') {
            const next = children + delta;
            if (next >= 0 && next <= 8) setChildren(next);
        } else {
            const next = infants + delta;
            if (next >= 0 && next <= adults) setInfants(next);
        }
    };

    const handleSelectDestination = (dest) => {
        setTo(`${dest.city} (${dest.airportCode})`);
        setSelectedDest(dest);
        bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        setActiveField(null);
        setShowPaxMenu(false);
        setSearchResultModal(true);
    };

    return (
        <div className="min-h-screen bg-[#FAF9F8] text-[#1F1F1F] font-sans selection:bg-[#5C0632] selection:text-white">
            {/* Top Travel Advisory Bar */}
            <AnimatePresence>
                {showAlertsBar && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="bg-[#430324] text-white text-xs overflow-hidden"
                    >
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3 overflow-hidden">
                                <AlertCircle className="w-4 h-4 shrink-0 text-amber-300" />
                                <span className="font-semibold shrink-0 hidden sm:inline">
                                    Get the latest updates:
                                </span>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setActiveAlertIndex((i) => (i + 1) % TRAVEL_ALERTS.length)
                                    }
                                    className="truncate hover:underline text-white/90 text-left"
                                >
                                    {TRAVEL_ALERTS[activeAlertIndex].label}
                                </button>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setActiveAlertIndex((i) => (i + 1) % TRAVEL_ALERTS.length)
                                    }
                                    className="text-white/80 hover:text-white text-[11px] underline underline-offset-2"
                                >
                                    Next alert ({activeAlertIndex + 1}/{TRAVEL_ALERTS.length})
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowAlertsBar(false)}
                                    aria-label="Close alerts"
                                    className="p-1 hover:bg-white/10 rounded-full transition"
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hero Section */}
            <section
                id="top"
                ref={heroRef}
                className="relative bg-[#2D0318] h-[520px] sm:h-[580px] overflow-hidden flex items-center"
            >
                {/* Background Image (stays behind text) */}
                <motion.div
                    style={{ y: heroImageY, opacity: heroOpacity }}
                    className="absolute inset-0 z-0 pointer-events-none"
                >
                    <img
                        src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1920&q=85"
                        alt="Americas skyline"
                        className="w-full h-[120%] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#2D0318]/90 via-[#5C0632]/55 to-black/30" />
                </motion.div>

                {/* Hero Text (always on top) */}
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-2xl text-white"
                    >
                        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/80 mb-4">
                            <span>Home</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span>Destinations</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span className="text-amber-200">Flights to Americas</span>
                        </div>
                        <h1 className="text-4xl sm:text-6xl font-light tracking-tight leading-[1.1] mb-4">
                            Flights to the{' '}
                            <span className="font-semibold text-white">Americas</span>
                        </h1>
                        <p className="text-lg sm:text-xl text-white/85 font-light max-w-xl">
                            Explore diverse cultures, iconic landscapes and more across 17
                            gateways in North and South America.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Functional Floating Booking Widget */}
            <section
                ref={bookingRef}
                className="max-w-7xl mx-auto px-4 sm:px-6 -mt-28 sm:-mt-32 relative z-20"
            >
                <motion.form
                    onSubmit={handleSearch}
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="bg-white rounded-2xl shadow-2xl shadow-[#5C0632]/12 border border-black/5 p-5 sm:p-7"
                >
                    {/* Trip Type Tabs */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-2 bg-neutral-100 p-1 rounded-full">
                            {['Return', 'One way', 'Multi-city'].map((type) => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => setTripType(type)}
                                    className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${tripType === type
                                            ? 'text-white'
                                            : 'text-neutral-700 hover:text-black'
                                        }`}
                                >
                                    {tripType === type && (
                                        <motion.span
                                            layoutId="tripTypePill"
                                            className="absolute inset-0 rounded-full"
                                            style={{ backgroundColor: BURGUNDY }}
                                            transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                                        />
                                    )}
                                    <span className="relative z-10">{type}</span>
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={() => setShowPromo((p) => !p)}
                            className="flex items-center gap-1.5 text-sm font-medium text-[#5C0632] hover:underline"
                        >
                            <Tag className="w-4 h-4" />
                            <span>{showPromo ? 'Hide promo code' : '+ Add promo code'}</span>
                        </button>
                    </div>

                    {/* Main Inputs Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 relative">
                        {/* From */}
                        <div className="md:col-span-3 relative">
                            <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                                From
                            </label>
                            <input
                                type="text"
                                value={from}
                                onFocus={() => setActiveField('from')}
                                onChange={(e) => {
                                    setFrom(e.target.value);
                                    setActiveField('from');
                                }}
                                placeholder="City or airport"
                                className="w-full h-12 px-3.5 rounded-xl border border-neutral-300 focus:border-[#5C0632] focus:ring-2 focus:ring-[#5C0632]/15 outline-none text-sm font-medium transition"
                            />
                            <AnimatePresence>
                                {activeField === 'from' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 6 }}
                                        className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-xl shadow-xl border border-black/10 overflow-hidden z-30"
                                    >
                                        {matchingAirports(from).map((a) => (
                                            <button
                                                key={a.code}
                                                type="button"
                                                onClick={() => {
                                                    setFrom(`${a.city} (${a.code})`);
                                                    setActiveField(null);
                                                }}
                                                className="w-full px-3.5 py-2.5 text-left hover:bg-[#5C0632]/5 flex items-center justify-between text-sm transition"
                                            >
                                                <div>
                                                    <div className="font-medium text-neutral-900">
                                                        {a.city}, {a.country}
                                                    </div>
                                                    <div className="text-xs text-neutral-500">{a.name}</div>
                                                </div>
                                                <span className="font-bold text-xs px-2 py-0.5 rounded bg-neutral-100 text-[#5C0632]">
                                                    {a.code}
                                                </span>
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Swap Button */}
                        <div className="hidden md:flex md:col-span-0 items-end justify-center pb-1.5 -mx-3 z-10">
                            <button
                                type="button"
                                onClick={handleSwap}
                                title="Swap origin and destination"
                                className="w-9 h-9 rounded-full bg-white border border-neutral-300 shadow-sm flex items-center justify-center text-[#5C0632] hover:bg-[#5C0632] hover:text-white transition"
                            >
                                <ArrowLeftRight className="w-4 h-4" />
                            </button>
                        </div>

                        {/* To */}
                        <div className="md:col-span-3 relative">
                            <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                                To
                            </label>
                            <input
                                type="text"
                                value={to}
                                onFocus={() => setActiveField('to')}
                                onChange={(e) => {
                                    setTo(e.target.value);
                                    setActiveField('to');
                                }}
                                placeholder="Destination"
                                className="w-full h-12 px-3.5 rounded-xl border border-neutral-300 focus:border-[#5C0632] focus:ring-2 focus:ring-[#5C0632]/15 outline-none text-sm font-medium transition"
                            />
                            <AnimatePresence>
                                {activeField === 'to' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 6 }}
                                        className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-xl shadow-xl border border-black/10 overflow-hidden z-30"
                                    >
                                        {matchingAirports(to).map((a) => (
                                            <button
                                                key={a.code}
                                                type="button"
                                                onClick={() => {
                                                    setTo(`${a.city} (${a.code})`);
                                                    setActiveField(null);
                                                }}
                                                className="w-full px-3.5 py-2.5 text-left hover:bg-[#5C0632]/5 flex items-center justify-between text-sm transition"
                                            >
                                                <div>
                                                    <div className="font-medium text-neutral-900">
                                                        {a.city}, {a.country}
                                                    </div>
                                                    <div className="text-xs text-neutral-500">{a.name}</div>
                                                </div>
                                                <span className="font-bold text-xs px-2 py-0.5 rounded bg-neutral-100 text-[#5C0632]">
                                                    {a.code}
                                                </span>
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Dates */}
                        <div className="md:col-span-3 grid grid-cols-2 gap-2">
                            <div>
                                <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                                    Departure
                                </label>
                                <input
                                    type="date"
                                    value={departDate}
                                    onChange={(e) => setDepartDate(e.target.value)}
                                    className="w-full h-12 px-2.5 rounded-xl border border-neutral-300 focus:border-[#5C0632] outline-none text-xs sm:text-sm font-medium"
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                                    Return
                                </label>
                                <input
                                    type="date"
                                    value={returnDate}
                                    disabled={tripType === 'One way'}
                                    onChange={(e) => setReturnDate(e.target.value)}
                                    className="w-full h-12 px-2.5 rounded-xl border border-neutral-300 focus:border-[#5C0632] outline-none text-xs sm:text-sm font-medium disabled:bg-neutral-100 disabled:text-neutral-400"
                                />
                            </div>
                        </div>

                        {/* Passengers / Class */}
                        <div className="md:col-span-3 relative">
                            <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                                Passengers / Class
                            </label>
                            <button
                                type="button"
                                onClick={() => setShowPaxMenu((p) => !p)}
                                className="w-full h-12 px-3.5 rounded-xl border border-neutral-300 hover:border-[#5C0632] flex items-center justify-between text-left transition"
                            >
                                <div className="flex items-center gap-2 min-w-0">
                                    <Users className="w-4 h-4 text-[#5C0632] shrink-0" />
                                    <div className="truncate">
                                        <div className="text-sm font-medium truncate">
                                            {totalPassengers} Passenger{totalPassengers > 1 ? 's' : ''}
                                        </div>
                                        <div className="text-[11px] text-neutral-500 truncate">
                                            {cabinClass === 'Economy Class' ? 'Economy' : 'Business / First'}
                                        </div>
                                    </div>
                                </div>
                                <ChevronDown className="w-4 h-4 text-neutral-500 shrink-0" />
                            </button>

                            <AnimatePresence>
                                {showPaxMenu && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                                        className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-black/10 p-4 z-30"
                                    >
                                        <p className="text-[11px] text-neutral-500 mb-3">
                                            Maximum of 9 passengers per booking.
                                        </p>
                                        {[
                                            { key: 'adults', label: 'Adults', sub: '12+ years', val: adults },
                                            { key: 'children', label: 'Child', sub: '2–11 years', val: children },
                                            { key: 'infants', label: 'Infant', sub: 'Under 2 years', val: infants },
                                        ].map((row) => (
                                            <div
                                                key={row.key}
                                                className="flex items-center justify-between py-2 border-b border-neutral-100 last:border-b-0"
                                            >
                                                <div>
                                                    <div className="text-sm font-medium">{row.label}</div>
                                                    <div className="text-xs text-neutral-500">{row.sub}</div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleUpdatePax(row.key, -1)}
                                                        className="w-7 h-7 rounded-full border border-neutral-300 flex items-center justify-center hover:border-[#5C0632] hover:text-[#5C0632]"
                                                    >
                                                        <Minus className="w-3.5 h-3.5" />
                                                    </button>
                                                    <span className="w-4 text-center text-sm font-semibold">
                                                        {row.val}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleUpdatePax(row.key, 1)}
                                                        className="w-7 h-7 rounded-full border border-neutral-300 flex items-center justify-center hover:border-[#5C0632] hover:text-[#5C0632]"
                                                    >
                                                        <Plus className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}

                                        <div className="mt-3 pt-3 border-t border-neutral-100 space-y-2">
                                            <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                                                Cabin Class
                                            </div>
                                            {['Economy Class', 'Premium (Business/First) Class'].map(
                                                (cls) => (
                                                    <button
                                                        key={cls}
                                                        type="button"
                                                        onClick={() => setCabinClass(cls)}
                                                        className={`w-full text-left px-3 py-2 rounded-lg text-sm border transition ${cabinClass === cls
                                                                ? 'border-[#5C0632] bg-[#5C0632]/5 text-[#5C0632] font-medium'
                                                                : 'border-neutral-200 hover:bg-neutral-50'
                                                            }`}
                                                    >
                                                        {cls}
                                                    </button>
                                                )
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setShowPaxMenu(false)}
                                            className="mt-4 w-full py-2 rounded-full text-white text-sm font-medium"
                                            style={{ backgroundColor: BURGUNDY }}
                                        >
                                            Confirm
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Promo & Submit Row */}
                    <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex-1">
                            <AnimatePresence>
                                {showPromo && (
                                    <motion.div
                                        initial={{ opacity: 0, width: 0 }}
                                        animate={{ opacity: 1, width: '100%' }}
                                        exit={{ opacity: 0, width: 0 }}
                                        className="max-w-xs"
                                    >
                                        <input
                                            type="text"
                                            value={promoCode}
                                            onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                                            placeholder="Enter promo code (e.g. AMERICAS10)"
                                            className="w-full h-10 px-3.5 rounded-lg border border-neutral-300 text-sm focus:border-[#5C0632] outline-none"
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <button
                            type="submit"
                            className="h-12 px-8 rounded-full text-white font-medium text-sm flex items-center justify-center gap-2 shadow-lg hover:brightness-110 active:scale-[0.98] transition"
                            style={{ backgroundColor: BURGUNDY }}
                        >
                            <Search className="w-4 h-4" />
                            <span>Search flights</span>
                        </button>
                    </div>
                </motion.form>
            </section>

            {/* Editorial Intro Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-12">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
                >
                    <div className="lg:col-span-5">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5C0632] mb-3">
                            <Sparkles className="w-4 h-4" />
                            Two Continents, One Seamless Hub
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-light text-neutral-900 leading-tight">
                            Embark on a thrilling journey through the{' '}
                            <span className="font-semibold" style={{ color: BURGUNDY }}>
                                Americas
                            </span>
                        </h2>
                    </div>
                    <div className="lg:col-span-7 space-y-4 text-neutral-600 leading-relaxed text-[15px]">
                        <p>
                            Flights to the Americas open up two entire continents of
                            incredible locations. Experience everything from the beach life of
                            Miami and the sweeping landscapes of Patagonia, to the passion and
                            energy of Rio de Janeiro. For the ultimate road trip, follow Route
                            66 across the United States of America, starting in Chicago and
                            ending in California.
                        </p>
                        <p>
                            As you continue exploring North America, behold breathtaking
                            wonders such as the Grand Canyon and the Appalachians, or book an
                            urban adventure to New York, Los Angeles, or Boston. In South
                            America, be captivated by the majesty of the Andes, Machu Picchu,
                            and the vibrant rhythm of São Paulo, Bogotá, and Caracas.
                        </p>
                    </div>
                </motion.div>
            </section>

            {/* Destinations in the Americas Grid */}
            <section id="destinations" className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-light text-neutral-900">
                            Destinations in the{' '}
                            <span className="font-semibold">Americas</span>
                        </h2>
                        <p className="text-sm text-neutral-500 mt-1">
                            Click any destination to pre-fill your flight search above.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {['All', 'United States', 'Canada', 'South America'].map((region) => (
                            <button
                                key={region}
                                type="button"
                                onClick={() => setRegionFilter(region)}
                                className={`px-4 py-1.5 rounded-full text-xs font-medium transition border ${regionFilter === region
                                        ? 'text-white border-transparent'
                                        : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#5C0632]'
                                    }`}
                                style={
                                    regionFilter === region
                                        ? { backgroundColor: BURGUNDY }
                                        : undefined
                                }
                            >
                                {region}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredDestinations.map((dest, idx) => (
                            <motion.article
                                layout
                                key={dest.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
                                onClick={() => handleSelectDestination(dest)}
                                className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                            >
                                <div className="relative h-52 overflow-hidden">
                                    <img
                                        src={dest.image}
                                        alt={dest.city}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-[11px] font-bold text-[#5C0632]">
                                        {dest.airportCode}
                                    </span>
                                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                                        <div>
                                            <h3 className="text-xl font-semibold leading-tight">
                                                {dest.city}
                                            </h3>
                                            <p className="text-xs text-white/85">{dest.country}</p>
                                        </div>
                                        <div className="text-right">
                                            <span className="block text-[10px] uppercase tracking-wider text-white/80">
                                                From
                                            </span>
                                            <span className="text-sm font-semibold">
                                                {dest.priceFrom}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                                    <div>
                                        <p className="text-sm text-neutral-600 mb-3">
                                            {dest.tagline}
                                        </p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {dest.highlights.map((h) => (
                                                <span
                                                    key={h}
                                                    className="text-[11px] px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600"
                                                >
                                                    {h}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-3 border-t border-neutral-100 text-sm font-medium text-[#5C0632]">
                                        <span>Flights to {dest.city}</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </section>

            {/* Top Destinations Quick Links */}
            <section className="bg-white border-y border-black/5 py-14 mt-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <h2 className="text-2xl font-light text-neutral-900 mb-2">
                        Explore flights to top destinations in the Americas
                    </h2>
                    <p className="text-sm text-neutral-500 mb-6">
                        Experience an exceptional journey with us to iconic cities in the
                        Americas.
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                        {DESTINATIONS.map((dest) => (
                            <button
                                key={dest.id}
                                type="button"
                                onClick={() => handleSelectDestination(dest)}
                                className="px-4 py-2 rounded-full bg-[#FAF9F8] hover:bg-[#5C0632] hover:text-white text-sm text-neutral-800 border border-neutral-200 transition-colors"
                            >
                                Flights to {dest.city}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Help Center */}
            <section id="help-center" className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
                <div className="flex items-center gap-2 mb-6">
                    <HelpCircle className="w-5 h-5 text-[#5C0632]" />
                    <h2 className="text-xl font-semibold text-neutral-900">
                        Help center
                    </h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {HELP_CENTER_ITEMS.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => setSearchResultModal(true)}
                            className="p-4 rounded-xl bg-white border border-black/5 hover:border-[#5C0632]/40 hover:shadow-md transition text-left flex items-center justify-between text-sm font-medium text-neutral-800"
                        >
                            <span>{item}</span>
                            <ChevronRight className="w-4 h-4 text-[#5C0632] shrink-0" />
                        </button>
                    ))}
                </div>
            </section>

            {/* Search Summary Modal */}
            <AnimatePresence>
                {searchResultModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSearchResultModal(false)}
                        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.94, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 12 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#5C0632]">
                                        {tripType} Search Summary
                                    </span>
                                    <h3 className="text-xl font-semibold text-neutral-900 mt-1">
                                        {from} → {to}
                                    </h3>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSearchResultModal(false)}
                                    className="p-1.5 rounded-full hover:bg-neutral-100"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="space-y-2.5 text-sm text-neutral-700 bg-[#FAF9F8] rounded-xl p-4 border border-black/5">
                                <div className="flex justify-between">
                                    <span className="text-neutral-500 flex items-center gap-1.5">
                                        <Calendar className="w-4 h-4" /> Departure
                                    </span>
                                    <span className="font-medium">{departDate}</span>
                                </div>
                                {tripType !== 'One way' && (
                                    <div className="flex justify-between">
                                        <span className="text-neutral-500">Return</span>
                                        <span className="font-medium">{returnDate}</span>
                                    </div>
                                )}
                                <div className="flex justify-between">
                                    <span className="text-neutral-500">Passengers</span>
                                    <span className="font-medium">
                                        {adults} Adult{adults > 1 ? 's' : ''}
                                        {children > 0 ? `, ${children} Child` : ''}
                                        {infants > 0 ? `, ${infants} Infant` : ''}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-neutral-500">Cabin</span>
                                    <span className="font-medium">{cabinClass}</span>
                                </div>
                                {promoCode && (
                                    <div className="flex justify-between text-[#5C0632]">
                                        <span>Promo Code</span>
                                        <span className="font-semibold">{promoCode}</span>
                                    </div>
                                )}
                                {selectedDest && (
                                    <div className="pt-2 mt-2 border-t border-neutral-200 flex justify-between">
                                        <span className="text-neutral-500">Est. fare from</span>
                                        <span className="font-bold text-[#5C0632]">
                                            {selectedDest.priceFrom}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={() => setSearchResultModal(false)}
                                className="mt-5 w-full py-2.5 rounded-full text-white text-sm font-medium"
                                style={{ backgroundColor: BURGUNDY }}
                            >
                                Close
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}