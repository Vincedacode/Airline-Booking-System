export const SKY_PRESETS = {
  sky: {
    zenith: '#0f4c9c',
    midSky: '#2f80d6',
    horizon: '#b8dcf7',
    fogColor: '#98c7ed',
    sunGlow: '#fff4d8',
  },
  'golden-hour': {
    zenith: '#1a3c6e',
    midSky: '#5a7fb0',
    horizon: '#f5c799',
    fogColor: '#dfb995',
    sunGlow: '#ffe0a8',
  },
  twilight: {
    zenith: '#09152b',
    midSky: '#1c3b6b',
    horizon: '#5878a8',
    fogColor: '#355382',
    sunGlow: '#ffd4a3',
  },
};

/**
 * Hero window coordinates (in aircraft local space, shared between exterior & interior):
 * Fuselage center is at (0, 0, 0). Nose faces +Z, tail faces -Z.
 * Starboard (+X) passenger window row runs along x ≈ 1.88, y ≈ 0.25, z from -5.2 to +5.6.
 * The hero entry window is centered at (x = 1.91, y = 0.26, z = 1.85).
 */
export const HERO_WINDOW_COORD = {
  x: 1.91,
  y: 0.26,
  z: 1.85,
};

export const DEFAULT_AIRPLANE_HERO_CONFIG = {
  airplane: {
    fuselageColor: '#f5f8fc',
    liveryAccentColor: '#134a94',
    metallicTrimColor: '#cbd5e1',
    cruiseBankAngle: 0.045,
    cruisePitchAngle: 0.028,
    turbineScrollTurns: 6,
  },
  cabin: {
    seatColor: '#1e2c42',
    seatAccentColor: '#2c4263',
    carpetColor: '#121b2b',
    interiorShellColor: '#ece9e2',
    coveLightColor: '#ffbf6b',
    rowCount: 11,
    showOccupants: true,
  },
  clouds: {
    enabled: true,
    clusterCount: 54,
    deckAltitude: -7.5,
    scrollDriftDistance: 28,
    cloudColor: '#f4f8fd',
    cloudHighlightColor: '#fff8ec',
  },
  lighting: {
    exterior: {
      sunIntensity: 2.6,
      sunColor: '#fff5e4',
      sunPosition: [26, 22, 18],
      hemisphereSkyColor: '#86c5ff',
      hemisphereGroundColor: '#d7e6f5',
      hemisphereIntensity: 1.15,
      rimIntensity: 1.0,
    },
    interior: {
      coveIntensity: 2.3,
      aisleFillIntensity: 1.45,
      cabinSpotIntensity: 1.1,
      ambientWarmthColor: '#ffd394',
    },
  },
  background: 'sky',
  cameraStartPosition: [14.5, 2.5, 16.0],
  cameraEndPosition: [0.0, 0.44, 1.55],
  cameraPath: [
    // Stage 1: Wide exterior commercial hero shot above the clouds
    {
      progress: 0.0,
      position: [14.5, 2.5, 16.0],
      lookAt: [-1.4, 0.3, 0.2],
      fov: 40,
      roll: 0.0,
    },
    // Stage 2: Smooth banking approach toward the starboard fuselage & wings
    {
      progress: 0.22,
      position: [8.4, 1.35, 9.2],
      lookAt: [0.5, 0.25, 1.2],
      fov: 42,
      roll: -0.03,
    },
    // Stage 2.5: Gliding alongside the illuminated passenger window row
    {
      progress: 0.42,
      position: [4.2, 0.55, 4.4],
      lookAt: [1.4, 0.26, 1.65],
      fov: 44,
      roll: -0.02,
    },
    // Stage 3a: Tight focus right outside the hero passenger window
    {
      progress: 0.54,
      position: [2.52, 0.29, 2.15],
      lookAt: [0.4, 0.27, 1.45],
      fov: 46,
      roll: 0.0,
    },
    // Stage 3b: Passing seamlessly through the window aperture into the cabin
    {
      progress: 0.65,
      position: [1.35, 0.31, 1.8],
      lookAt: [-0.25, 0.33, 0.1],
      fov: 50,
      roll: 0.0,
    },
    // Stage 3c: Entering the central cabin aisle and turning aft
    {
      progress: 0.76,
      position: [0.34, 0.39, 1.72],
      lookAt: [0.0, 0.39, -3.5],
      fov: 54,
      roll: 0.0,
    },
    // Stage 4: Settling symmetrically in the central aisle looking down the cabin
    {
      progress: 0.88,
      position: [0.0, 0.43, 2.1],
      lookAt: [0.0, 0.37, -6.5],
      fov: 56,
      roll: 0.0,
    },
    // Stage 4 end: Subtle cinematic push down the illuminated aisle
    {
      progress: 1.0,
      position: [0.0, 0.44, 1.55],
      lookAt: [0.0, 0.36, -7.2],
      fov: 56,
      roll: 0.0,
    },
  ],
  animationDuration: 0.75,
  scrollDistance: '300vh',
  transitionTiming: {
    overlayFadeEnd: 0.2,
    approachEnd: 0.46,
    windowFocusStart: 0.48,
    entryComplete: 0.72,
    cabinOverlayStart: 0.82,
  },
  copy: {
  eyebrow: 'AETHERIS AIRWAYS · YOUR JOURNEY BEGINS HERE',
  headline: 'The world is closer than you think.',
  supportingText:
    'Discover new destinations, enjoy exceptional comfort, and experience a more effortless way to travel. Your next journey starts with Aetheris.',

  ctaText: 'Explore Flights',

  cabinEyebrow: 'THE AETHERIS EXPERIENCE',
  cabinHeadline: 'Where every journey feels exceptional.',
  cabinSupportingText:
    'Settle into thoughtfully designed comfort, enjoy a relaxing cabin atmosphere, and let us take care of every detail along the way.',

  cabinCtaText: 'Book Your Journey',
}

};

export function mergeHeroConfig(base, overrides) {
  if (!overrides) {
    return base;
  }

  const mergedPath = overrides.cameraPath
    ? overrides.cameraPath
    : base.cameraPath.map((kf, idx) => {
        if (idx === 0 && overrides.cameraStartPosition) {
          return { ...kf, position: overrides.cameraStartPosition };
        }
        if (idx === base.cameraPath.length - 1 && overrides.cameraEndPosition) {
          return { ...kf, position: overrides.cameraEndPosition };
        }
        return kf;
      });

  return {
    airplane: { ...base.airplane, ...overrides.airplane },
    cabin: { ...base.cabin, ...overrides.cabin },
    clouds: { ...base.clouds, ...overrides.clouds },
    lighting: {
      exterior: { ...base.lighting.exterior, ...overrides.lighting?.exterior },
      interior: { ...base.lighting.interior, ...overrides.lighting?.interior },
    },
    background: overrides.background ?? base.background,
    cameraStartPosition: overrides.cameraStartPosition ?? base.cameraStartPosition,
    cameraEndPosition: overrides.cameraEndPosition ?? base.cameraEndPosition,
    cameraPath: mergedPath,
    animationDuration: overrides.animationDuration ?? base.animationDuration,
    scrollDistance: overrides.scrollDistance ?? base.scrollDistance,
    transitionTiming: { ...base.transitionTiming, ...overrides.transitionTiming },
    copy: { ...base.copy, ...overrides.copy },
  };
}
