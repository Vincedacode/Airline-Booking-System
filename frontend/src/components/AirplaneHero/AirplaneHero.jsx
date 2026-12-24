import { useCallback, useMemo, useRef, useState } from 'react';
import { AirplaneScene } from './AirplaneScene.jsx';
import { DEFAULT_AIRPLANE_HERO_CONFIG, mergeHeroConfig } from './hero.config.js';
import { HeroContent } from './HeroContent.jsx';
import { ScrollController } from './ScrollController.jsx';
import './styles.css';

export function AirplaneHero({
  scrollControlled = true,
  showHeadline = true,
  showBookingCTA = true,
  showCabinOverlay = true,
  animationDuration,
  scrollDistance,
  background,
  headline,
  supportingText,
  ctaText,
  exteriorModelUrl,
  interiorModelUrl,
  config,
  onBookFlightClick,
  onProgressChange,
  className = '',
}) {
  const triggerRef = useRef(null);
  const pinRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const onProgressChangeRef = useRef(onProgressChange);
  onProgressChangeRef.current = onProgressChange;
  const [uiProgress, setUiProgress] = useState(0);

  const mergedConfig = useMemo(() => {
    const baseMerged = mergeHeroConfig(DEFAULT_AIRPLANE_HERO_CONFIG, config);
    return mergeHeroConfig(baseMerged, {
      ...(animationDuration !== undefined ? { animationDuration } : {}),
      ...(scrollDistance !== undefined ? { scrollDistance } : {}),
      ...(background !== undefined ? { background } : {}),
      ...(exteriorModelUrl ? { airplane: { modelUrl: exteriorModelUrl } } : {}),
      ...(interiorModelUrl ? { cabin: { modelUrl: interiorModelUrl } } : {}),
      copy: {
        ...(headline !== undefined ? { headline } : {}),
        ...(supportingText !== undefined ? { supportingText } : {}),
        ...(ctaText !== undefined ? { ctaText } : {}),
      },
    });
  }, [
    animationDuration,
    background,
    config,
    ctaText,
    exteriorModelUrl,
    headline,
    interiorModelUrl,
    scrollDistance,
    supportingText,
  ]);

  const handleProgressUpdate = useCallback((nextProgress) => {
    setUiProgress((prev) =>
      Math.abs(prev - nextProgress) > 0.004 || nextProgress === 0 || nextProgress === 1
        ? nextProgress
        : prev
    );
    onProgressChangeRef.current?.(nextProgress);
  }, []);

  const handleSelectManualProgress = useCallback((nextProgress) => {
    scrollProgressRef.current = nextProgress;
    setUiProgress(nextProgress);
    onProgressChangeRef.current?.(nextProgress);
  }, []);

  return (
    <section
      ref={triggerRef}
      className={`airplane-hero-root ${className}`}
      aria-label="Interactive 3D Airplane Experience"
    >
      <div ref={pinRef} className="airplane-hero-pin-stage">
        <AirplaneScene config={mergedConfig} scrollProgressRef={scrollProgressRef} />

        <HeroContent
          progress={uiProgress}
          scrollControlled={scrollControlled}
          showHeadline={showHeadline}
          showBookingCTA={showBookingCTA}
          showCabinOverlay={showCabinOverlay}
          copy={mergedConfig.copy}
          timing={mergedConfig.transitionTiming}
          onBookFlightClick={onBookFlightClick}
          onSelectManualProgress={handleSelectManualProgress}
        />
      </div>

      <ScrollController
        enabled={scrollControlled}
        triggerRef={triggerRef}
        pinRef={pinRef}
        scrollDistance={mergedConfig.scrollDistance}
        animationDuration={mergedConfig.animationDuration}
        scrollProgressRef={scrollProgressRef}
        onProgressUpdate={handleProgressUpdate}
      />
    </section>
  );
}
