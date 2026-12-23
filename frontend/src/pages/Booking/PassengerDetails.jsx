
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

const createPassenger = (type, index) => ({
  id: `${type}-${index}`,
  type,
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  gender: '',
  nationality: '',
  passportNumber: '',
  passportExpiry: '',
});

function createPassengerList(passengerCounts = {}) {
  const adults = Number(passengerCounts.adults ?? 1);
  const children = Number(passengerCounts.children ?? 0);
  const infants = Number(passengerCounts.infants ?? 0);

  return [
    ...Array.from({ length: adults }, (_, i) =>
      createPassenger('Adult', i + 1)
    ),
    ...Array.from({ length: children }, (_, i) =>
      createPassenger('Child', i + 1)
    ),
    ...Array.from({ length: infants }, (_, i) =>
      createPassenger('Infant', i + 1)
    ),
  ];
}

export default function PassengerDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const { searchDetails, selectedFlight } = location.state || {};

  const [passengers, setPassengers] = useState(() =>
    createPassengerList(searchDetails?.passengers)
  );

  const [contact, setContact] = useState({
    email: '',
    phone: '',
  });

  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');

  // Prevent users from opening this page without selecting a flight.
  if (!searchDetails || !selectedFlight) {
    return (
      <main className="min-h-screen bg-[#f5f7fa] flex items-center justify-center px-5">
        <div className="bg-white rounded-2xl shadow-sm p-8 max-w-md w-full text-center">
          <AlertCircle size={42} className="text-amber-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-[#07192f] mb-3">
            No flight selected
          </h1>
          <p className="text-gray-500 mb-6">
            Please select a flight before entering passenger details.
          </p>
          <button
            onClick={() => navigate('/booking/results')}
            className="bg-[#07192f] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#102d4d] transition"
          >
            Back to flight results
          </button>
        </div>
      </main>
    );
  }

  const updatePassenger = (id, field, value) => {
    setPassengers((current) =>
      current.map((passenger) =>
        passenger.id === id
          ? { ...passenger, [field]: value }
          : passenger
      )
    );

    setErrors((current) => ({
      ...current,
      [`${id}-${field}`]: '',
    }));
  };

  const updateContact = (field, value) => {
    setContact((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: '',
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    passengers.forEach((passenger) => {
      const prefix = passenger.id;

      if (!passenger.firstName.trim()) {
        newErrors[`${prefix}-firstName`] = 'First name is required';
      }

      if (!passenger.lastName.trim()) {
        newErrors[`${prefix}-lastName`] = 'Last name is required';
      }

      if (!passenger.dateOfBirth) {
        newErrors[`${prefix}-dateOfBirth`] = 'Date of birth is required';
      }

      if (!passenger.gender) {
        newErrors[`${prefix}-gender`] = 'Please select a gender';
      }

      if (!passenger.nationality.trim()) {
        newErrors[`${prefix}-nationality`] = 'Nationality is required';
      }
    });

    if (!contact.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!contact.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = (event) => {
    event.preventDefault();
    setGeneralError('');

    if (!validateForm()) {
      setGeneralError('Please correct the highlighted fields before continuing.');
      return;
    }

    navigate('/booking/seats', {
      state: {
        searchDetails,
        selectedFlight,
        passengers,
        contact,
      },
    });
  };

  const inputClass =
    'w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-[#07192f] outline-none transition focus:border-[#5598d1] focus:ring-2 focus:ring-blue-100';

  const renderInput = ({
    label,
    value,
    onChange,
    type = 'text',
    placeholder = '',
    error,
    required = true,
  }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`${inputClass} ${error ? 'border-red-400' : ''}`}
      />

      {error && (
        <p className="text-xs text-red-500 mt-1">{error}</p>
      )}
    </div>
  );

  const formatValue = (value) => value || 'Not specified';

  return (
    <main className="min-h-screen bg-[#f5f7fa] text-[#07192f]">
      {/* Header */}
      <header className="bg-[#07192f] text-white px-5 py-5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="text-xl font-bold tracking-wide"
          >
            AETHERIS<span className="text-sky-400">.</span>
          </button>

          <span className="text-sm text-gray-300">
            Secure booking
          </span>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 py-10">
        {/* Progress */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-[#07192f]">
              Step 2 of 5
            </span>
            <span className="text-sm text-gray-500">
              Passenger details
            </span>
          </div>

          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full w-2/5 bg-sky-500 rounded-full" />
          </div>

          <div className="grid grid-cols-5 gap-2 mt-3 text-[11px] sm:text-xs text-gray-500">
            <span>Flight</span>
            <span className="text-sky-600 font-semibold">Passengers</span>
            <span>Seats</span>
            <span>Review</span>
            <span>Confirmation</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-8 items-start">
          {/* Passenger forms */}
          <form onSubmit={handleContinue} className="space-y-7">
            <div>
              <p className="text-sm text-sky-600 font-semibold mb-2">
                YOUR JOURNEY
              </p>

              <h1 className="text-3xl sm:text-4xl font-bold mb-3">
                Passenger details
              </h1>

              <p className="text-gray-500 text-sm leading-6">
                Enter the details exactly as they appear on each
                passenger's travel document.
              </p>
            </div>

            {passengers.map((passenger, index) => (
              <section
                key={passenger.id}
                className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-7 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-7">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-sky-600">
                    <UserRound size={21} />
                  </div>

                  <div>
                    <h2 className="font-bold text-lg">
                      Passenger {index + 1}
                    </h2>
                    <p className="text-xs text-gray-500">
                      {passenger.type}
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  {renderInput({
                    label: 'First name',
                    value: passenger.firstName,
                    onChange: (value) =>
                      updatePassenger(passenger.id, 'firstName', value),
                    placeholder: 'Enter first name',
                    error: errors[`${passenger.id}-firstName`],
                  })}

                  {renderInput({
                    label: 'Last name',
                    value: passenger.lastName,
                    onChange: (value) =>
                      updatePassenger(passenger.id, 'lastName', value),
                    placeholder: 'Enter last name',
                    error: errors[`${passenger.id}-lastName`],
                  })}

                  {renderInput({
                    label: 'Date of birth',
                    value: passenger.dateOfBirth,
                    onChange: (value) =>
                      updatePassenger(passenger.id, 'dateOfBirth', value),
                    type: 'date',
                    error: errors[`${passenger.id}-dateOfBirth`],
                  })}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Gender <span className="text-red-500">*</span>
                    </label>

                    <select
                      value={passenger.gender}
                      onChange={(event) =>
                        updatePassenger(
                          passenger.id,
                          'gender',
                          event.target.value
                        )
                      }
                      className={`${inputClass} ${
                        errors[`${passenger.id}-gender`] ? 'border-red-400' : ''
                      }`}
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>

                    {errors[`${passenger.id}-gender`] && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors[`${passenger.id}-gender`]}
                      </p>
                    )}
                  </div>

                  {renderInput({
                    label: 'Nationality',
                    value: passenger.nationality,
                    onChange: (value) =>
                      updatePassenger(passenger.id, 'nationality', value),
                    placeholder: 'e.g. Nigerian',
                    error: errors[`${passenger.id}-nationality`],
                  })}

                  {renderInput({
                    label: 'Passport number',
                    value: passenger.passportNumber,
                    onChange: (value) =>
                      updatePassenger(passenger.id, 'passportNumber', value),
                    placeholder: 'Enter passport number',
                    required: false,
                  })}

                  {renderInput({
                    label: 'Passport expiry date',
                    value: passenger.passportExpiry,
                    onChange: (value) =>
                      updatePassenger(passenger.id, 'passportExpiry', value),
                    type: 'date',
                    required: false,
                  })}
                </div>

                <p className="text-xs text-gray-400 mt-5">
                  Passport details may be required depending on your
                  destination and travel requirements.
                </p>
              </section>
            ))}

            {/* Contact details */}
            <section className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-sky-600">
                  <Mail size={21} />
                </div>

                <div>
                  <h2 className="font-bold text-lg">Contact information</h2>
                  <p className="text-xs text-gray-500">
                    Where we will send booking updates
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {renderInput({
                  label: 'Email address',
                  value: contact.email,
                  onChange: (value) => updateContact('email', value),
                  type: 'email',
                  placeholder: 'you@example.com',
                  error: errors.email,
                })}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone number <span className="text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="tel"
                      value={contact.phone}
                      onChange={(event) =>
                        updateContact('phone', event.target.value)
                      }
                      placeholder="+234 800 000 0000"
                      className={`${inputClass} pl-11 ${
                        errors.phone ? 'border-red-400' : ''
                      }`}
                    />
                  </div>

                  {errors.phone && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {generalError && (
              <p className="text-sm text-red-500 flex items-center gap-2">
                <AlertCircle size={17} />
                {generalError}
              </p>
            )}

            <div className="flex flex-col-reverse sm:flex-row justify-between gap-4">
              <button
                type="button"
                onClick={() => navigate('/booking/results', {
                  state: { searchDetails },
                })}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-gray-200 text-gray-600 font-semibold hover:bg-white transition"
              >
                <ArrowLeft size={17} />
                Back to flights
              </button>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#07192f] text-white font-semibold hover:bg-[#102d4d] transition"
              >
                Continue to seats
                <ArrowRight size={17} />
              </button>
            </div>
          </form>

          {/* Booking summary */}
          <aside className="lg:sticky lg:top-6">
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="bg-[#07192f] text-white p-5">
                <p className="text-xs text-sky-300 font-semibold tracking-wider mb-2">
                  YOUR BOOKING
                </p>
                <h2 className="text-lg font-bold">Flight summary</h2>
              </div>

              <div className="p-5 space-y-5">
                <div>
                  <p className="text-xs text-gray-400 mb-2">
                    Selected flight
                  </p>

                  <h3 className="font-bold text-lg">
                    {selectedFlight.airline || 'Aetheris Airways'}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {selectedFlight.flightNumber || 'Flight details'}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-2xl font-bold">
                      {searchDetails.origin}
                    </p>
                    <p className="text-xs text-gray-500">Departure</p>
                  </div>

                  <div className="flex-1 border-t border-dashed border-gray-300" />

                  <div className="text-right">
                    <p className="text-2xl font-bold">
                      {searchDetails.destination}
                    </p>
                    <p className="text-xs text-gray-500">Arrival</p>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Departure date</span>
                    <span className="font-medium">
                      {formatValue(searchDetails.departureDate)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Cabin class</span>
                    <span className="font-medium">
                      {formatValue(searchDetails.cabinClass)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Passengers</span>
                    <span className="font-medium">
                      {passengers.length}
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">
                      Flight price
                    </span>
                    <span className="font-bold text-lg">
                      {selectedFlight.price
                        ? `₦${Number(selectedFlight.price).toLocaleString()}`
                        : 'See flight fare'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    Final total will be calculated during booking review.
                  </p>
                </div>

                <div className="flex gap-3 bg-blue-50 rounded-xl p-4">
                  <ShieldCheck
                    size={20}
                    className="text-sky-600 shrink-0"
                  />
                  <p className="text-xs text-gray-600 leading-5">
                    Your passenger information will be used for booking
                    and travel documentation.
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
