
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, LockKeyhole } from 'lucide-react';

import AuthLayout from '../../components/auth/AuthLayout.jsx';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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

    if (!formData.email.trim() || !formData.password) {
      setStatus('Please complete all required fields.');
      return;
    }

    // TODO: Connect to the backend authentication API.
    setStatus('Login interface is ready. Authentication is not connected yet.');
  };

  return (
    <AuthLayout
      label="Welcome back"
      headline={<>Every journey<br />starts somewhere.</>}
      description="Sign in to manage your bookings, discover new destinations and continue your journey with Aetheris."
      image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1800&q=85"
      imageAlt="Airplane flying above a layer of clouds"
    >
      <div>
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
            Your account
          </p>

          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#07192f] sm:text-4xl">
            Welcome back
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Enter your details to access your Aetheris account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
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
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
            />
          </label>

          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-semibold text-slate-700"
            >
              Password
            </label>

            <div className="relative mt-2">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 pr-12 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#07192f]"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-500">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-[#07192f]"
              />
              Remember me
            </label>

            <Link
              to="/forgot-password"
              className="text-sm font-semibold text-sky-700 transition hover:text-sky-900"
            >
              Forgot password?
            </Link>
          </div>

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
            Sign in
            <ArrowRight size={17} />
          </button>
        </form>

        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-xs text-slate-400">NEW TO AETHERIS?</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <Link
          to="/register"
          className="flex w-full items-center justify-center rounded-xl border border-slate-200 px-5 py-4 text-sm font-semibold text-[#07192f] transition hover:border-sky-400 hover:bg-sky-50"
        >
          Create an account
        </Link>

        <div className="mt-8 flex items-start gap-3 rounded-xl bg-slate-50 p-4">
          <LockKeyhole size={18} className="mt-0.5 shrink-0 text-sky-700" />

          <p className="text-xs leading-6 text-slate-500">
            Your account information should be protected using secure
            authentication when the backend is connected.
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}
