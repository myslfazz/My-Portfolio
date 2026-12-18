import type { PortfolioMode } from '../data/portfolioData';

export interface EquirectLogoPlacement {
  cx: number;
  cy: number;
  drawWidth: number;
  drawHeight: number;
  radius: number;
}

/**
 * Computes front and back equatorial stamp positions on a 2:1 equirectangular
 * sphere texture so the AP logo wraps cleanly without polar distortion and
 * appears upright on both sides as the sphere spins around its vertical Y axis.
 */
export function computeEquirectLogoPlacements(
  canvasWidth: number,
  canvasHeight: number,
  logoScale = 0.66,
): [EquirectLogoPlacement, EquirectLogoPlacement] {
  const cy = canvasHeight * 0.5;
  const drawHeight = canvasHeight * logoScale;
  // On a 2:1 equirectangular UV map, 1 radian of longitude spans canvasWidth / (2*PI)
  // while 1 radian of latitude spans canvasHeight / PI, which are equal when width = 2 * height.
  // Keeping drawWidth === drawHeight preserves a 1:1 circular aspect ratio at the equator.
  const drawWidth = drawHeight;
  const radius = drawHeight * 0.5;

  return [
    {
      cx: canvasWidth * 0.25,
      cy,
      drawWidth,
      drawHeight,
      radius,
    },
    {
      cx: canvasWidth * 0.75,
      cy,
      drawWidth,
      drawHeight,
      radius,
    },
  ];
}

/**
 * Exponentially decays an extra click-impulse spin speed back toward zero.
 */
export function decaySpinBoost(
  currentBoost: number,
  dtSeconds: number,
  decayRate = 4.2,
): number {
  if (Math.abs(currentBoost) < 0.001) return 0;
  const safeDt = Math.min(Math.max(dtSeconds, 0), 0.1);
  return currentBoost * Math.exp(-decayRate * safeDt);
}

/**
 * Returns the accent hex color used for the 3D sphere's rim light and collar.
 */
export function getSphereAccentHex(mode: PortfolioMode): number {
  return mode === 'qa' ? 0x10b981 : 0x38bdf8;
}
