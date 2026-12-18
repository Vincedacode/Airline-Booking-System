
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, UserRound } from 'lucide-react';

import AuthLayout from '../../components/auth/AuthLayout.jsx';

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [status, setStatus] = useState('');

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
    setStatus('Registration interface is ready. Account creation is not connected yet.');
  };

  return (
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
              <Link
                to="/terms"
                className="font-semibold text-sky-700 hover:text-sky-900"
              >
                Terms and Conditions
              </Link>{' '}
              and{' '}
              <Link
                to="/privacy"
                className="font-semibold text-sky-700 hover:text-sky-900"
              >
                Privacy Policy
              </Link>.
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
  );
}
