import { ChevronDown } from 'lucide-react';
import { HeroCTA } from './HeroCTA.jsx';

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothRange(value, start, end) {
  if (end <= start) return value >= end ? 1 : 0;
  const t = clamp01((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

const STAGE_PRESETS = [
  { label: 'Exterior', progress: 0 },
  { label: 'Approach', progress: 0.34 },
  { label: 'Window Entry', progress: 0.58 },
  { label: 'Cabin Interior', progress: 0.94 },
];

export function HeroContent({
  progress,
  scrollControlled,
  showHeadline,
  showBookingCTA,
  showCabinOverlay,
  copy,
  timing,
  onBookFlightClick,
  onSelectManualProgress,
}) {
  const exteriorOpacity = 1 - smoothRange(progress, 0.05, timing.overlayFadeEnd);
  const exteriorTranslateY = -24 * smoothRange(progress, 0.05, timing.overlayFadeEnd);

  const cabinOpacity = smoothRange(progress, timing.cabinOverlayStart, 0.94);
  const cabinTranslateY = 18 * (1 - cabinOpacity);

  const cueOpacity = 1 - smoothRange(progress, 0.02, 0.14);
  const hasExteriorContent = showHeadline || showBookingCTA;

  return (
    <>
      {hasExteriorContent && exteriorOpacity > 0.02 && (
        <div
          className="airplane-hero-scrim-left"
          style={{ opacity: exteriorOpacity }}
          aria-hidden="true"
        />
      )}
      {showCabinOverlay && cabinOpacity > 0.02 && (
        <div
          className="airplane-hero-scrim-bottom"
          style={{ opacity: cabinOpacity }}
          aria-hidden="true"
        />
      )}

      <div className="airplane-hero-overlay flex flex-col justify-between px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
        <div className="my-auto max-w-xl pt-12">
          {hasExteriorContent && (
            <div
              style={{
                opacity: exteriorOpacity,
                transform: `translate3d(0, ${exteriorTranslateY}px, 0)`,
                pointerEvents: exteriorOpacity > 0.15 ? 'auto' : 'none',
              }}
            >
              {showHeadline && (
                <>
                  <p className="mb-3 text-xs font-medium tracking-wide text-sky-100/90">
                    {copy.eyebrow}
                  </p>
                  <h1
                    className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
                    style={{ textWrap: 'balance' }}
                  >
                    {copy.headline}
                  </h1>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-sky-50/90 sm:text-[17px]">
                    {copy.supportingText}
                  </p>
                </>
              )}

              {showBookingCTA && (
                <div className={showHeadline ? 'mt-7' : ''}>
                  <HeroCTA label={copy.ctaText} onClick={onBookFlightClick} variant="primary" />
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          {showCabinOverlay && cabinOpacity > 0.02 ? (
            <div
              className="flex w-full flex-col justify-between gap-5 sm:flex-row sm:items-end"
              style={{
                opacity: cabinOpacity,
                transform: `translate3d(0, ${cabinTranslateY}px, 0)`,
                pointerEvents: cabinOpacity > 0.2 ? 'auto' : 'none',
              }}
            >
              <div className="max-w-lg">
                <p className="mb-1.5 text-xs font-medium tracking-wide text-amber-200/95">
                  {copy.cabinEyebrow}
                </p>
                <h2
                  className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  {copy.cabinHeadline}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200/90">
                  {copy.cabinSupportingText}
                </p>
              </div>
              {showBookingCTA && (
                <HeroCTA label={copy.cabinCtaText} onClick={onBookFlightClick} variant="cabin" />
              )}
            </div>
          ) : (
            <div className="flex w-full items-end justify-between">
              {scrollControlled ? (
                <div
                  className="flex items-center gap-2 text-xs font-medium text-white/85"
                  style={{ opacity: cueOpacity }}
                >
                  <span>Scroll to board the cabin</span>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </div>
              ) : (
                <div className="airplane-hero-interactive flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-950/75 p-1.5">
                  {STAGE_PRESETS.map((stage) => {
                    const active = Math.abs(progress - stage.progress) < 0.14;
                    return (
                      <button
                        key={stage.label}
                        type="button"
                        onClick={() => onSelectManualProgress?.(stage.progress)}
                        className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-white text-slate-950'
                            : 'text-slate-200 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {stage.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
