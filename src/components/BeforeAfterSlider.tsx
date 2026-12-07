import { useRef, useState, useCallback } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative aspect-[16/10] w-full cursor-ew-resize touch-none overflow-hidden border border-[#D6D2C9] bg-[#F1EFEA] select-none"
    >
      {/* After (Redesigned) */}
      <img
        src={afterSrc}
        alt={afterAlt}
        draggable={false}
        className="h-full w-full object-cover object-top"
      />
      <div
        className="pointer-events-none absolute top-3 right-3 z-10 border border-[#141413] bg-[#141413]/90 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#FAF8F5] uppercase transition-opacity duration-150"
        style={{ opacity: position > 88 ? 0 : 1 }}
      >
        After
      </div>

      {/* Before (Original) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={beforeAlt}
          draggable={false}
          className="h-full w-full object-cover object-top"
        />
        <div
          className="pointer-events-none absolute top-3 left-3 z-10 border border-[#D6D2C9] bg-[#FAF8F5]/90 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#141413] uppercase transition-opacity duration-150"
          style={{ opacity: position < 12 ? 0 : 1 }}
        >
          Before
        </div>
      </div>

      {/* Thin Hairline Divider */}
      <div
        className="pointer-events-none absolute inset-y-0 z-20 w-px bg-[#141413] shadow-[0_0_0_1px_rgba(250,248,245,0.65)]"
        style={{ left: `${position}%` }}
      />

      <div
        role="slider"
        tabIndex={0}
        aria-label="Before and after website comparison slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onKeyDown={handleKeyDown}
        style={{ left: `${position}%` }}
        className="absolute top-1/2 z-30 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#141413] bg-[#FAF8F5] text-[#141413] transition-colors focus:outline-none focus:ring-2 focus:ring-[#6D2832]"
      >
        <MoveHorizontal className="h-4 w-4" />
      </div>
    </div>
  );
}
