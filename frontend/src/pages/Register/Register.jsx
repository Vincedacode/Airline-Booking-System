
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  ArrowRight,
  UserRound,
  X,
  ShieldCheck,
  FileText,
  Plane,
  LockKeyhole,
} from 'lucide-react';

import AuthLayout from '../../components/auth/AuthLayout.jsx';

const legalContent = {
  terms: {
    title: 'Terms and Conditions',
    subtitle: 'The guidelines for travelling with Aetheris Airways.',
    icon: FileText,
    sections: [
      {
        heading: '1. Acceptance of Terms',
        content:
          'By creating an account or using Aetheris Airways services, you agree to these Terms and Conditions. These terms apply to all visitors, registered passengers and customers who use our booking platform.',
      },
      {
        heading: '2. Account Registration',
        content:
          'You are responsible for providing accurate and complete information when creating your account. Your account credentials must be kept confidential. You are responsible for activities carried out through your account and should notify us if you suspect unauthorised access.',
      },
      {
        heading: '3. Flight Reservations',
        content:
          'Flight reservations are subject to seat availability, fare conditions and confirmation of payment. A booking is not considered confirmed until the booking process has been successfully completed and a confirmation has been issued.',
      },
      {
        heading: '4. Payments and Pricing',
        content:
          'All fares displayed on the platform are subject to availability and may change before a booking is confirmed. Applicable taxes, service charges and other fees will be presented during the booking process. Passengers are responsible for reviewing the final amount before completing payment.',
      },
      {
        heading: '5. Cancellations and Refunds',
        content:
          'Cancellation, modification and refund eligibility depend on the fare type and applicable booking conditions. Some fares may be non-refundable or may attract additional charges when changed or cancelled. Any applicable refund will be processed according to the relevant fare conditions.',
      },
      {
        heading: '6. Passenger Responsibilities',
        content:
          'Passengers are responsible for ensuring that their personal details, travel documents, visas and other entry requirements are accurate and valid for their journey. Passengers should arrive at the airport within the recommended check-in period.',
      },
      {
        heading: '7. Baggage Policy',
        content:
          'Baggage allowances, restrictions and additional baggage fees depend on the flight, route and fare category. Passengers must comply with applicable baggage rules and restrictions on prohibited items.',
      },
      {
        heading: '8. Changes to Services',
        content:
          'Flight schedules, routes, fares and other services may occasionally change due to operational, safety, regulatory or other circumstances. We will communicate significant changes through the contact information associated with your booking where reasonably possible.',
      },
      {
        heading: '9. Limitation of Responsibility',
        content:
          'Aetheris Airways will make reasonable efforts to provide reliable booking services. However, the availability of flights and related services may be affected by circumstances beyond our reasonable control.',
      },
      {
        heading: '10. Contact and Updates',
        content:
          'These terms may be updated as our services develop. Continued use of the platform after changes take effect constitutes acceptance of the updated terms.',
      },
    ],
  },

  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How Aetheris Airways handles your personal information.',
    icon: ShieldCheck,
    sections: [
      {
        heading: '1. Information We Collect',
        content:
          'When you create an account or make a reservation, we may collect information such as your name, email address, contact details and booking information. Additional passenger and travel information may be collected when required to arrange a journey.',
      },
      {
        heading: '2. How We Use Your Information',
        content:
          'Your information may be used to create and manage your account, process flight reservations, issue booking confirmations, communicate travel updates, provide customer support and improve our services.',
      },
      {
        heading: '3. Booking and Payment Information',
        content:
          'Information associated with your reservations is used to manage bookings, payments, cancellations and refunds. Payment information should be handled through secure payment providers. Aetheris Airways does not intend to store your full payment card credentials in its application.',
      },
      {
        heading: '4. Communication',
        content:
          'We may use your registered email address or contact details to send booking confirmations, password recovery instructions, important flight updates and service-related notifications.',
      },
      {
        heading: '5. Sharing of Information',
        content:
          'We may share relevant information with service providers and operational partners when necessary to process reservations, facilitate payments, deliver notifications or provide requested travel services. We do not intend to sell your personal information.',
      },
      {
        heading: '6. Data Security',
        content:
          'We aim to protect personal information through appropriate technical and organisational safeguards. However, no internet-based system can guarantee absolute security.',
      },
      {
        heading: '7. Cookies and Website Usage',
        content:
          'Our platform may use cookies or similar technologies to maintain sessions, remember preferences, improve functionality and understand how visitors interact with our website.',
      },
      {
        heading: '8. Your Privacy Choices',
        content:
          'You may request access to, correction of or deletion of your personal information, subject to applicable legal and operational requirements. You may also contact our support team with privacy-related questions.',
      },
      {
        heading: '9. Data Retention',
        content:
          'Personal information is retained for as long as necessary to provide services, maintain booking records, resolve disputes and meet applicable legal obligations.',
      },
      {
        heading: '10. Policy Updates',
        content:
          'This Privacy Policy may be updated as our services and data practices change. Any revised version will be made available through our platform.',
      },
    ],
  },
};

function LegalModal({ type, onClose }) {
  const content = legalContent[type];
  const Icon = content.icon;

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07192f]/60 px-4 py-6 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        {/* Modal header */}
        <div className="relative shrink-0 bg-[#07192f] px-6 py-7 text-white sm:px-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300">
              <Icon size={25} />
            </div>

            <div className="pr-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-300">
                Aetheris Airways
              </p>

              <h2
                id="legal-modal-title"
                className="mt-2 font-display text-2xl font-semibold sm:text-3xl"
              >
                {content.title}
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                {content.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X size={19} />
          </button>
        </div>

        {/* Scrollable legal content */}
        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-7 sm:px-8">
          <div className="mb-6 flex items-center gap-2 text-xs font-medium text-slate-400">
            <LockKeyhole size={14} />
            <span>Account and travel information</span>
          </div>

          <div className="space-y-7">
            {content.sections.map((section, index) => (
              <article key={section.heading}>
                <h3 className="text-sm font-bold text-[#07192f]">
                  {section.heading}
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-500">
                  {section.content}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-sky-100 bg-sky-50 p-4">
            <div className="flex items-start gap-3">
              <Plane size={18} className="mt-0.5 shrink-0 text-sky-700" />

              <p className="text-xs leading-6 text-slate-600">
                Aetheris Airways is committed to making your travel experience
                straightforward, transparent and convenient.
              </p>
            </div>
          </div>
        </div>

        {/* Modal footer */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-slate-100 px-6 py-5 sm:px-8">
          <span className="hidden text-xs text-slate-400 sm:block">
            Aetheris Airways · Travel beyond expectations
          </span>

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-[#07192f] px-7 py-3 text-sm font-semibold text-white transition hover:bg-sky-900 sm:w-auto"
          >
            Got it
          </button>
        </div>
      </section>
    </div>
  );
}

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [activeModal, setActiveModal] = useState(null);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [status, setStatus] = useState('');

  const closeModal = () => setActiveModal(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setStatus('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setStatus('Please complete all required fields.');
      return;
    }

    if (formData.password.length < 8) {
      setStatus('Your password must contain at least 8 characters.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setStatus('Your passwords do not match.');
      return;
    }

    if (!agreeToTerms) {
      setStatus('Please agree to the terms and conditions.');
      return;
    }

    // TODO: Connect to the backend registration API.
    setStatus(
      'Registration interface is ready. Account creation is not connected yet.'
    );
  };

  return (
    <>
      <AuthLayout
        label="Join Aetheris"
        headline={<>Your next chapter<br />starts here.</>}
        description="Create your Aetheris account and enjoy a more connected way to plan, manage and experience your journeys."
        image="https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=1800&q=85"
        imageAlt="Traveller looking out over an airport runway"
      >
        <div>
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
              Get started
            </p>

            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#07192f] sm:text-4xl">
              Create your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Join Aetheris and make your next journey easier.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-slate-700">
                First name

                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First name"
                  autoComplete="given-name"
                  required
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                />
              </label>

              <label className="block text-sm font-semibold text-slate-700">
                Last name

                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last name"
                  autoComplete="family-name"
                  required
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                />
              </label>
            </div>

            <label className="block text-sm font-semibold text-slate-700">
              Email address

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
              />
            </label>

            <div>
              <label
                htmlFor="register-password"
                className="block text-sm font-semibold text-slate-700"
              >
                Password
              </label>

              <div className="relative mt-2">
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3.5 pr-12 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#07192f]"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Use at least 8 characters.
              </p>
            </div>

            <div>
              <label
                htmlFor="confirm-password"
                className="block text-sm font-semibold text-slate-700"
              >
                Confirm password
              </label>

              <div className="relative mt-2">
                <input
                  id="confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Enter your password again"
                  autoComplete="new-password"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3.5 pr-12 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((current) => !current)
                  }
                  aria-label={
                    showConfirmPassword ? 'Hide password' : 'Show password'
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#07192f]"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-3 pt-2 text-sm leading-6 text-slate-500">
              <input
                type="checkbox"
                checked={agreeToTerms}
                onChange={(event) => setAgreeToTerms(event.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#07192f]"
              />

              <span>
                I agree to the{' '}
                <button
                  type="button"
                  onClick={() => setActiveModal('terms')}
                  className="font-semibold text-sky-700 hover:text-sky-900 hover:underline"
                >
                  Terms and Conditions
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => setActiveModal('privacy')}
                  className="font-semibold text-sky-700 hover:text-sky-900 hover:underline"
                >
                  Privacy Policy
                </button>.
              </span>
            </label>

            {status && (
              <p
                role="status"
                className="rounded-lg bg-sky-50 px-4 py-3 text-sm leading-6 text-sky-800"
              >
                {status}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#07192f] px-5 py-4 text-sm font-semibold text-white transition hover:bg-sky-900 focus:outline-none focus:ring-4 focus:ring-sky-200"
            >
              Create account
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="mt-7 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-sky-700 transition hover:text-sky-900"
            >
              Sign in
            </Link>
          </div>

          <div className="mt-7 flex items-start gap-3 rounded-xl bg-slate-50 p-4">
            <UserRound size={18} className="mt-0.5 shrink-0 text-sky-700" />

            <p className="text-xs leading-6 text-slate-500">
              Your Aetheris account will eventually let you manage your
              passenger details and bookings in one place.
            </p>
          </div>
        </div>
      </AuthLayout>

      {/* Legal modals */}
      {activeModal && (
        <LegalModal type={activeModal} onClose={closeModal} />
      )}
    </>
  );
}
