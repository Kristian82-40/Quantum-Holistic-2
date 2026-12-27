// Lienzo infinito del diccionario v2 (PR #126, 1-dic-2026), portado sobre main (diseño 4-dic).
// Datos actuales: PlantaLista (getPlantasWeb). Solo plantas con foto entran al lienzo (lo filtra DiccionarioLista).
'use client';

import {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
  forwardRef,
  useImperativeHandle,
} from 'react';
import Link from 'next/link';
import styles from './LienzoPlantas.module.css';
import type { PlantaLista } from './DiccionarioLista';

export type CanvasPlant = PlantaLista;

interface Transform {
  x: number;
  y: number;
  s: number;
}

const CARD_W = 180;
const CARD_H = 248;
const GAP = 16;
const CELL_W = CARD_W + GAP;
const CELL_H = CARD_H + GAP;
const COLS = 5;           // logical columns for the repeating pattern
const MIN_SCALE = 0.7;
const MAX_SCALE = 1.6;
const CANVAS_HEIGHT = 520;
const FRICTION = 0.91;
const DRAG_THRESHOLD = 5;  // px before we treat it as a drag (not a click)

/** Positive modulo */
function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

export interface CanvasHandle {
  zoomIn: () => void;
  zoomOut: () => void;
}

const LienzoPlantas = forwardRef<CanvasHandle, { plants: CanvasPlant[] }>(
function LienzoPlantas({ plants }, ref) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(1200);
  const [transform, setTransform] = useState<Transform>({ x: 0, y: 0, s: 1 });
  const [isDragging, setIsDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Keep a ref in sync for use inside native event handlers and rAF callbacks
  const transformRef = useRef(transform);
  transformRef.current = transform;

  // Drag state: null when idle
  const dragRef = useRef<{
    startX: number; startY: number;
    ox: number; oy: number;
    lastX: number; lastY: number; lastT: number;
    vx: number; vy: number;
    hasDragged: boolean;
  } | null>(null);

  // Tracks whether the last pointer interaction was a drag (suppresses click)
  const hasDraggedRef = useRef(false);

  const inertiaIdRef = useRef<number | null>(null);

  // ── prefers-reduced-motion ──────────────────────────────────────────────
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const h = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);

  // ── Initial centered transform + ResizeObserver ─────────────────────────
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const init = () => {
      const w = el.offsetWidth;
      setContainerWidth(w);
      const ix = (w - COLS * CELL_W) / 2;
      const iy = GAP * 2;
      setTransform({ x: ix, y: iy, s: 1 });
    };
    init();

    const ro = new ResizeObserver(entries => {
      setContainerWidth(entries[0].contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // ── Inertia helpers ─────────────────────────────────────────────────────
  const stopInertia = useCallback(() => {
    if (inertiaIdRef.current !== null) {
      cancelAnimationFrame(inertiaIdRef.current);
      inertiaIdRef.current = null;
    }
  }, []);

  const startInertia = useCallback((vx: number, vy: number) => {
    let velX = vx;
    let velY = vy;
    const tick = () => {
      velX *= FRICTION;
      velY *= FRICTION;
      setTransform(prev => ({ ...prev, x: prev.x + velX, y: prev.y + velY }));
      if (Math.abs(velX) > 0.4 || Math.abs(velY) > 0.4) {
        inertiaIdRef.current = requestAnimationFrame(tick);
      } else {
        inertiaIdRef.current = null;
      }
    };
    inertiaIdRef.current = requestAnimationFrame(tick);
  }, []);

  // ── Mouse drag (React synthetic for mousedown, window for move/up) ─────
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return;
    stopInertia();
    hasDraggedRef.current = false;
    dragRef.current = {
      startX: e.clientX, startY: e.clientY,
      ox: transformRef.current.x, oy: transformRef.current.y,
      lastX: e.clientX, lastY: e.clientY,
      lastT: performance.now(),
      vx: 0, vy: 0,
      hasDragged: false,
    };
    setIsDragging(true);
    e.preventDefault();
  }, [stopInertia]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const d = dragRef.current;
      if (!d) return;
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;

      if (Math.hypot(dx, dy) > DRAG_THRESHOLD) {
        d.hasDragged = true;
        hasDraggedRef.current = true;
      }

      const now = performance.now();
      const dt = now - d.lastT;
      if (dt > 0 && dt < 100) {
        const alpha = 0.65;
        d.vx = d.vx * (1 - alpha) + ((e.clientX - d.lastX) / dt * 16) * alpha;
        d.vy = d.vy * (1 - alpha) + ((e.clientY - d.lastY) / dt * 16) * alpha;
      }
      d.lastX = e.clientX;
      d.lastY = e.clientY;
      d.lastT = now;

      setTransform(prev => ({ ...prev, x: d.ox + dx, y: d.oy + dy }));
    };

    const handleMouseUp = () => {
      const d = dragRef.current;
      if (!d) return;
      dragRef.current = null;
      setIsDragging(false);
      if (Math.abs(d.vx) > 0.6 || Math.abs(d.vy) > 0.6) {
        startInertia(d.vx, d.vy);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [startInertia]);

  // ── Non-passive wheel + touch via addEventListener ───────────────────────
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Wheel zoom: only when ctrl/meta held (trackpad pinch sends ctrlKey=true).
    // Normal scroll lets the page scroll naturally.
    const handleWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const { x, y, s } = transformRef.current;
      const rect = el.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
      const newS = Math.min(MAX_SCALE, Math.max(MIN_SCALE, s * factor));
      // Keep the grid point under the cursor fixed
      const gx = (cx - x) / s;
      const gy = (cy - y) / s;
      setTransform({ x: cx - gx * newS, y: cy - gy * newS, s: newS });
    };

    // Touch pan + pinch
    type TouchData =
      | { type: 'pan'; startX: number; startY: number; ox: number; oy: number }
      | {
          type: 'pinch';
          initDist: number; initScale: number;
          initMidX: number; initMidY: number;
          initOx: number; initOy: number;
        };

    let td: TouchData | null = null;

    const handleTouchStart = (e: TouchEvent) => {
      stopInertia();
      if (e.touches.length === 1) {
        const t = e.touches[0];
        td = {
          type: 'pan',
          startX: t.clientX, startY: t.clientY,
          ox: transformRef.current.x, oy: transformRef.current.y,
        };
        // No preventDefault: let the page scroll vertically with one finger
      } else if (e.touches.length >= 2) {
        const t1 = e.touches[0], t2 = e.touches[1];
        const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
        const rect = el.getBoundingClientRect();
        td = {
          type: 'pinch',
          initDist: dist,
          initScale: transformRef.current.s,
          initMidX: (t1.clientX + t2.clientX) / 2 - rect.left,
          initMidY: (t1.clientY + t2.clientY) / 2 - rect.top,
          initOx: transformRef.current.x,
          initOy: transformRef.current.y,
        };
        e.preventDefault(); // prevent browser pinch-zoom on two fingers
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!td) return;
      if (td.type === 'pan' && e.touches.length === 1) {
        const t = e.touches[0];
        const dx = t.clientX - td.startX;
        const pan = td as Extract<typeof td, { type: 'pan' }>;
        // Only pan horizontally; vertical scroll handled natively by the page
        setTransform(prev => ({ ...prev, x: pan.ox + dx }));
        // No preventDefault: vertical scroll passes through to the page
      } else if (td.type === 'pinch' && e.touches.length >= 2) {
        const t1 = e.touches[0], t2 = e.touches[1];
        const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
        const pinch = td as Extract<typeof td, { type: 'pinch' }>;
        const newS = Math.min(MAX_SCALE, Math.max(MIN_SCALE, pinch.initScale * (dist / pinch.initDist)));
        const rect = el.getBoundingClientRect();
        const midX = (t1.clientX + t2.clientX) / 2 - rect.left;
        const midY = (t1.clientY + t2.clientY) / 2 - rect.top;
        // Keep the initial midpoint fixed in grid space
        const gx = (pinch.initMidX - pinch.initOx) / pinch.initScale;
        const gy = (pinch.initMidY - pinch.initOy) / pinch.initScale;
        setTransform({ x: midX - gx * newS, y: midY - gy * newS, s: newS });
        e.preventDefault();
      }
    };

    const handleTouchEnd = () => { td = null; };

    el.addEventListener('wheel', handleWheel, { passive: false });
    el.addEventListener('touchstart', handleTouchStart, { passive: false });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    el.addEventListener('touchend', handleTouchEnd);
    return () => {
      el.removeEventListener('wheel', handleWheel);
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      el.removeEventListener('touchend', handleTouchEnd);
    };
  }, [stopInertia]);

  // ── Keyboard navigation ──────────────────────────────────────────────────
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    // Allow Tab/Enter to work normally (focus individual card links)
    if (['Tab', 'Enter', ' '].includes(e.key)) return;
    const step = 100;
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        setTransform(prev => ({ ...prev, x: prev.x + step }));
        break;
      case 'ArrowRight':
        e.preventDefault();
        setTransform(prev => ({ ...prev, x: prev.x - step }));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setTransform(prev => ({ ...prev, y: prev.y + step }));
        break;
      case 'ArrowDown':
        e.preventDefault();
        setTransform(prev => ({ ...prev, y: prev.y - step }));
        break;
      case '+':
      case '=':
        e.preventDefault();
        setTransform(prev => ({ ...prev, s: Math.min(MAX_SCALE, prev.s * 1.2) }));
        break;
      case '-':
        e.preventDefault();
        setTransform(prev => ({ ...prev, s: Math.max(MIN_SCALE, prev.s / 1.2) }));
        break;
    }
  }, []);

  // ── Shared card click handler (suppresses navigation after a drag) ───────
  const handleCardClick = useCallback((e: React.MouseEvent) => {
    if (hasDraggedRef.current) {
      e.preventDefault();
      // Reset for next interaction
      hasDraggedRef.current = false;
    }
  }, []);

  // ── Zoom controls exposed to parent ─────────────────────────────────────
  useImperativeHandle(ref, () => ({
    zoomIn: () => setTransform(prev => ({ ...prev, s: Math.min(MAX_SCALE, prev.s * 1.2) })),
    zoomOut: () => setTransform(prev => ({ ...prev, s: Math.max(MIN_SCALE, prev.s / 1.2) })),
  }));

  // ── Compute visible cells ────────────────────────────────────────────────
  const visibleCells = useMemo(() => {
    const { x: ox, y: oy, s } = transform;
    const buffer = 1;
    const colMin = Math.floor(-ox / (CELL_W * s)) - buffer;
    const colMax = Math.ceil((containerWidth - ox) / (CELL_W * s)) + buffer;
    const rowMin = Math.floor(-oy / (CELL_H * s)) - buffer;
    const rowMax = Math.ceil((CANVAS_HEIGHT - oy) / (CELL_H * s)) + buffer;

    const cells: { key: string; col: number; row: number; plant: CanvasPlant }[] = [];
    for (let row = rowMin; row <= rowMax; row++) {
      for (let col = colMin; col <= colMax; col++) {
        const idx = mod(row * COLS + col, plants.length);
        cells.push({ key: `${row},${col}`, row, col, plant: plants[idx] });
      }
    }
    return cells;
  }, [transform, containerWidth, plants]);

  // ── Render ────────────────────────────────────────────────────────────────
  if (reducedMotion) {
    return (
      <div className={styles.staticGrid}>
        {plants.map(plant => (
          <Link
            key={plant.slug}
            href={`/diccionario/${plant.slug}`}
            className={styles.staticCard}
          >
            <div className={styles.cardImg}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={plant.imagen ?? undefined} alt={plant.nombre} />
            </div>
            <div className={styles.cardMeta}>
              <span className={styles.cardName}>{plant.nombre}</span>
              {plant.latin && (
                <span className={styles.cardLatin}>{plant.latin}</span>
              )}
            </div>
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={styles.canvasOuter}
      style={{
        height: CANVAS_HEIGHT,
        cursor: isDragging ? 'grabbing' : 'grab',
      }}
      onMouseDown={handleMouseDown}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Lienzo de plantas medicinales. Arrastra para explorar. Teclas de flecha para navegar, + y − para hacer zoom."
    >
      <div
        className={styles.canvasWorld}
        style={{
          transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.s})`,
          transformOrigin: '0 0',
        }}
      >
        {visibleCells.map(({ key, col, row, plant }) => (
          <Link
            key={key}
            href={`/diccionario/${plant.slug}`}
            className={styles.canvasCard}
            draggable={false}
            style={{
              left: col * CELL_W,
              top: row * CELL_H,
              width: CARD_W,
              height: CARD_H,
            }}
            onClick={handleCardClick}
          >
            <div className={styles.cardImg}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={plant.imagen ?? undefined}
                alt={plant.nombre}
                draggable={false}
                loading="eager"
              />
            </div>
            <div className={styles.cardMeta}>
              <span className={styles.cardName}>{plant.nombre}</span>
              {plant.latin && (
                <span className={styles.cardLatin}>{plant.latin}</span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
});
export default LienzoPlantas;
