import { type PointerEvent, useEffect, useRef } from 'react';

interface CityNode {
  name: string;
  lat: number;
  lon: number;
  color: string;
  highlight?: boolean;
}

const CITIES: CityNode[] = [
  { name: 'TP.HCM', lat: 10.8231, lon: 106.6297, color: '#00f0ff', highlight: true },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503, color: '#d9a466' },
  { name: 'Singapore', lat: 1.3521, lon: 103.8198, color: '#38bdf8' },
  { name: 'Seoul', lat: 37.5665, lon: 126.978, color: '#a855f7' },
  { name: 'London', lat: 51.5074, lon: -0.1278, color: '#00f0ff' },
  { name: 'New York', lat: 40.7128, lon: -74.006, color: '#d9a466' },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093, color: '#10b981' },
];

interface SphereDot {
  x: number;
  y: number;
  z: number;
}

function latLonToXYZ(latDeg: number, lonDeg: number): SphereDot {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return {
    x: Math.cos(lat) * Math.sin(lon),
    y: -Math.sin(lat),
    z: Math.cos(lat) * Math.cos(lon),
  };
}

function generateFibonacciDots(count: number): SphereDot[] {
  const dots: SphereDot[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    dots.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
    });
  }
  return dots;
}

export function InteractiveGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotationRef = useRef({ rotY: -1.85, rotX: 0.28, velY: 0.0028 });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dots = generateFibonacciDots(340);
    let rafId = 0;
    let size = 340;
    let dpr = 1;

    const resize = () => {
      const parent = canvas.parentElement;
      size = Math.min(390, Math.max(260, parent?.clientWidth ?? 340));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (pt: SphereDot, radius: number, cx: number, cy: number) => {
      const { rotY, rotX } = rotationRef.current;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = pt.x * cosY + pt.z * sinY;
      const z1 = -pt.x * sinY + pt.z * cosY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;

      return {
        px: cx + x1 * radius,
        py: cy + y2 * radius,
        z: z2,
      };
    };

    const render = () => {
      const cx = size / 2;
      const cy = size / 2;
      const radius = size * 0.37;

      if (!dragRef.current.active && !prefersReduced) {
        rotationRef.current.rotY += rotationRef.current.velY;
      }

      ctx.clearRect(0, 0, size, size);

      // Soft outer halo
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.65, cx, cy, radius * 1.32);
      halo.addColorStop(0, 'rgba(0, 240, 255, 0.12)');
      halo.addColorStop(0.6, 'rgba(168, 85, 247, 0.05)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.32, 0, Math.PI * 2);
      ctx.fill();

      // Subtle wireframe outline
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.18)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Sphere dots
      for (const dot of dots) {
        const p = project(dot, radius, cx, cy);
        if (p.z < -0.25) continue;
        const depth = (p.z + 1) / 2;
        ctx.beginPath();
        ctx.arc(p.px, p.py, 0.8 + depth * 1.05, 0, Math.PI * 2);
        ctx.fillStyle = p.z > 0.35 ? '#38bdf8' : '#64748b';
        ctx.globalAlpha = 0.16 + depth * 0.55;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // City nodes with collision-aware labels
      const placedBoxes: Array<{ x: number; y: number; w: number; h: number }> = [];
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.textBaseline = 'middle';

      for (const city of CITIES) {
        const projected = project(latLonToXYZ(city.lat, city.lon), radius, cx, cy);
        if (projected.z <= 0.1) continue;

        ctx.beginPath();
        ctx.arc(projected.px, projected.py, city.highlight ? 4.5 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle = city.color;
        ctx.fill();

        if (city.highlight) {
          ctx.beginPath();
          ctx.arc(projected.px, projected.py, 9, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(0, 240, 255, 0.45)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        const labelW = ctx.measureText(city.name).width + 10;
        const labelH = 16;
        const lx = projected.px + 8;
        const ly = projected.py - labelH / 2;
        const overlaps = placedBoxes.some(
          (b) => lx < b.x + b.w && lx + labelW > b.x && ly < b.y + b.h && ly + labelH > b.y,
        );

        if (!overlaps) {
          placedBoxes.push({ x: lx, y: ly, w: labelW, h: labelH });
          ctx.fillStyle = 'rgba(3, 7, 18, 0.78)';
          ctx.fillRect(lx, ly, labelW, labelH);
          ctx.fillStyle = city.highlight ? '#00f0ff' : '#e2e8f0';
          ctx.fillText(city.name, lx + 5, projected.py);
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    render();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    rotationRef.current.rotY += dx * 0.008;
    rotationRef.current.rotX = Math.max(-0.9, Math.min(0.9, rotationRef.current.rotX + dy * 0.006));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="flex w-full items-center justify-center">
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="cursor-grab touch-none active:cursor-grabbing select-none"
        aria-label="Interactive 3D globe"
      />
    </div>
  );
}

export default InteractiveGlobe;
