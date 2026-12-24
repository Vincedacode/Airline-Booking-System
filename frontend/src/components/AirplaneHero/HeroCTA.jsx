import { ArrowRight } from 'lucide-react';

export function HeroCTA({ label, onClick, variant = 'primary' }) {
  const baseClasses =
    'airplane-hero-interactive inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg px-6 py-3 text-sm font-semibold tracking-tight transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer';

  const variantClasses =
    variant === 'primary'
      ? 'bg-white text-slate-950 shadow-lg hover:bg-sky-50 active:scale-[0.98]'
      : 'bg-amber-400 text-slate-950 shadow-lg hover:bg-amber-300 active:scale-[0.98]';

  return (
    <button type="button" onClick={onClick} className={`${baseClasses} ${variantClasses}`}>
      <span>{label}</span>
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
