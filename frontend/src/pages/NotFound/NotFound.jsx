import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center text-slate-900">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">404 · Page not found</p>
      <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight">This route does not exist.</h1>
      <p className="mt-3 max-w-md text-slate-600">The page you are looking for may have moved or is not available yet.</p>
      <Link to="/" className="mt-7 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800">Back to home</Link>
    </main>
  );
}
