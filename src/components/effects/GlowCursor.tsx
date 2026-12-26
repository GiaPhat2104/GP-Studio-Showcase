import { useEffect, useState } from 'react';

export function GlowCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || prefersReduced) return;
    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let rx = -100;
    let ry = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setPos({ x: targetX, y: targetY });
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    const animate = () => {
      rx += (targetX - rx) * 0.16;
      ry += (targetY - ry) * 0.16;
      setRing({ x: rx, y: ry });
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] hidden lg:block" aria-hidden="true">
      <div
        style={{ transform: `translate3d(${ring.x - 18}px, ${ring.y - 18}px, 0)` }}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border border-[#00f0ff]/45 bg-[#00f0ff]/[0.05] shadow-[0_0_24px_rgba(0,240,255,0.22)] transition-opacity duration-200"
      />
      <div
        style={{ transform: `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)` }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#00f0ff] shadow-[0_0_12px_#00f0ff]"
      />
    </div>
  );
}

export default GlowCursor;
