import { useEffect, useState } from 'react';

interface ScanlineOverlayProps {
  sweepCount: number;
}

export function ScanlineOverlay({ sweepCount }: ScanlineOverlayProps) {
  const [activeKey, setActiveKey] = useState<number | null>(null);

  useEffect(() => {
    if (sweepCount === 0) return;
    setActiveKey(sweepCount);
    const timer = window.setTimeout(() => {
      setActiveKey(null);
    }, 760);
    return () => window.clearTimeout(timer);
  }, [sweepCount]);

  if (activeKey === null) return null;

  return (
    <div
      key={activeKey}
      aria-hidden="true"
      data-testid="qa-scanline-overlay"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <div className="animate-qa-scanline relative h-24 w-full bg-gradient-to-b from-transparent via-[#10B981]/20 to-[#10B981]/5">
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[#10B981] shadow-[0_0_24px_rgba(16,185,129,0.85)]" />
      </div>
    </div>
  );
}
