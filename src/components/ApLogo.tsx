import { useState, useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { AP_LOGO_SRC, type PortfolioMode } from '../data/portfolioData';
import { ApLogoSphere } from './ApLogoSphere';

interface ApLogoProps {
  className?: string;
  size?: number;
  mode?: PortfolioMode;
  interactive?: boolean;
  slowSpin?: boolean;
  sphere3d?: boolean;
  onLogoClick?: () => void;
  ariaLabel?: string;
}

/**
 * Renders the user's attached circular black-and-white AP monogram cleanly as a
 * crisp circular emblem (`object-cover` with clean circular mask, no distortion
 * or extra border boxes), or as an interactive 3D sphere ball when `sphere3d` is enabled.
 */
export function ApLogo({
  className = '',
  size = 40,
  mode = 'dev',
  interactive = false,
  slowSpin = false,
  sphere3d = false,
  onLogoClick,
  ariaLabel = 'Azmath Pasha AP monogram logo',
}: ApLogoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [spinCount, setSpinCount] = useState(0);
  const [rippleKey, setRippleKey] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [pointerNorm, setPointerNorm] = useState({ x: 0, y: 0 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), {
    stiffness: 320,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 320,
    damping: 24,
  });

  const isQa = mode === 'qa';

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const normY = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
    if (sphere3d) {
      setPointerNorm({ x: normX, y: normY });
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
    if (sphere3d) {
      setPointerNorm({ x: 0, y: 0 });
    }
  };

  const handleClick = () => {
    if (!interactive) return;
    setSpinCount((c) => c + 1);
    setRippleKey((k) => k + 1);
    onLogoClick?.();
  };

  const faceGraphic = !imgFailed ? (
    <img
      src={AP_LOGO_SRC}
      alt={ariaLabel}
      width={size}
      height={size}
      referrerPolicy="no-referrer"
      draggable={false}
      onError={() => setImgFailed(true)}
      className="h-full w-full scale-[1.09] object-cover object-center"
    />
  ) : (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={ariaLabel}
      className="h-full w-full"
    >
      <circle cx="50" cy="50" r="50" fill="#000000" />
      <path
        d="M23 70L45 26L45 70"
        stroke="#F8FAFC"
        strokeWidth="6.5"
        strokeLinejoin="miter"
      />
      <path d="M31 55.5H45" stroke="#F8FAFC" strokeWidth="5.5" />
      <path
        d="M45 29.2H60.5C70.8 29.2 77 35 77 43.2C77 51.4 70.8 57.2 60.5 57.2H52.5"
        stroke="#F8FAFC"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
    </svg>
  );

  const emblem = sphere3d ? (
    <ApLogoSphere
      size={size}
      mode={mode}
      hovered={hovered}
      spinTrigger={spinCount}
      tiltX={pointerNorm.x}
      tiltY={pointerNorm.y}
    />
  ) : slowSpin ? (
    <span
      style={{ width: size, height: size }}
      className="relative block shrink-0 select-none [perspective:700px]"
    >
      <span className="animate-ap-slow-spin relative block h-full w-full rounded-full [transform-style:preserve-3d]">
        {/* Subtle 3D coin rim thickness */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-white/25 bg-[#1E293B] [transform:translateZ(0px)]"
        />
        {/* Front upright AP logo face */}
        <span className="absolute inset-0 overflow-hidden rounded-full bg-[#000000] [backface-visibility:hidden] [transform:translateZ(2px)]">
          {faceGraphic}
        </span>
        {/* Back upright AP logo face (rotated 180deg Y so both sides display the exact same upright front logo) */}
        <span
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden rounded-full bg-[#000000] [backface-visibility:hidden] [transform:rotateY(180deg)_translateZ(2px)]"
        >
          {faceGraphic}
        </span>
      </span>
    </span>
  ) : (
    <span
      style={{ width: size, height: size }}
      className="relative block shrink-0 overflow-hidden rounded-full bg-[#000000] select-none"
    >
      {faceGraphic}
    </span>
  );

  if (!interactive) {
    return (
      <span className={`inline-flex items-center justify-center rounded-full ${className}`}>
        {emblem}
      </span>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className={`relative inline-flex items-center justify-center rounded-full cursor-pointer [perspective:700px] ${className}`}
    >
      {/* Subtle continuous orbital ring when slowSpin or sphere3d is active */}
      {(slowSpin || sphere3d) && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-1.5 rounded-full border border-dashed transition-colors duration-300 animate-ap-orbit-reverse ${
            isQa
              ? 'border-[#10B981]/50 shadow-[0_0_24px_rgba(16,185,129,0.2)]'
              : 'border-[#38BDF8]/50 shadow-[0_0_24px_rgba(56,189,248,0.2)]'
          }`}
        />
      )}

      {/* Subtle luminous halo ring on hover */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-1 rounded-full transition-all duration-300 ${
          hovered
            ? isQa
              ? 'scale-105 opacity-100 ring-1 ring-[#10B981]/70 shadow-[0_0_24px_rgba(16,185,129,0.4)]'
              : 'scale-105 opacity-100 ring-1 ring-[#38BDF8]/70 shadow-[0_0_24px_rgba(56,189,248,0.4)]'
            : 'scale-95 opacity-0'
        }`}
      />

      {/* Smooth pulse ripple on click */}
      {rippleKey > 0 && (
        <motion.span
          key={rippleKey}
          aria-hidden="true"
          initial={{ scale: 0.92, opacity: 0.85 }}
          animate={{ scale: 1.72, opacity: 0 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-none absolute inset-0 rounded-full border-2 ${
            isQa ? 'border-[#10B981]' : 'border-[#38BDF8]'
          }`}
        />
      )}

      {/* Smooth hover scale/tilt + click pulse spin */}
      <motion.div
        style={slowSpin || sphere3d ? undefined : { rotateX, rotateY }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        animate={
          sphere3d
            ? undefined
            : slowSpin
              ? { rotateY: spinCount * 360 }
              : { rotate: spinCount * 360 }
        }
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-full [transform-style:preserve-3d]"
      >
        {emblem}
      </motion.div>
    </div>
  );
}
