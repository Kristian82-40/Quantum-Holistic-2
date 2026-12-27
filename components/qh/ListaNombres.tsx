// Lista de nombres del diccionario v2 (PR #126), portada sobre main. Enlaces a /diccionario/[slug] en HTML inicial (SEO).
'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import styles from './ListaNombres.module.css';
import type { PlantaLista } from './DiccionarioLista';

export type ListPlant = PlantaLista;

interface CursorPos { x: number; y: number }

export default function ListaNombres({ plants }: { plants: ListPlant[] }) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState<CursorPos>({ x: 0, y: 0 });
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null); // mobile tap
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: none) and (pointer: coarse)');
    setIsTouchDevice(mq.matches);
    const h = (e: MediaQueryListEvent) => setIsTouchDevice(e.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);

  const handleMouseEnter = useCallback((slug: string, e: React.MouseEvent) => {
    setHoveredSlug(slug);
    setCursorPos({ x: e.clientX, y: e.clientY });
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoveredSlug(null);
  }, []);

  const hoveredPlant = plants.find(p => p.slug === hoveredSlug);

  return (
    <div className={styles.listWrap}>
      <p className={styles.listEyebrow}>Explorar por nombre</p>

      <ul className={styles.list} role="list">
        {plants.map(plant => (
          <li key={plant.slug} className={styles.listItem}>
            <Link
              href={`/diccionario/${plant.slug}`}
              className={styles.plantLink}
              onMouseEnter={e => handleMouseEnter(plant.slug, e)}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={e => {
                // Mobile: first tap expands lamina, second tap navigates
                if (isTouchDevice && plant.imagen) {
                  if (expandedSlug !== plant.slug) {
                    e.preventDefault();
                    setExpandedSlug(plant.slug);
                  }
                  // second tap: let Link navigate normally
                }
              }}
            >
              <span className={styles.plantNameText}>{plant.nombre}</span>
              <span className={styles.plantArrow} aria-hidden>→</span>
            </Link>

            {/* Mobile inline lamina (shown on first tap) */}
            {expandedSlug === plant.slug && plant.imagen && (
              <div className={styles.inlineLamina}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={plant.imagen} alt={plant.nombre} />
                <Link href={`/diccionario/${plant.slug}`} className={styles.goToFicha}>
                  Ver ficha completa →
                </Link>
              </div>
            )}
          </li>
        ))}
      </ul>

      {/* Desktop floating lamina that follows the cursor */}
      {!isTouchDevice && hoveredPlant?.imagen && (
        <div
          className={styles.floatingLamina}
          style={{
            left: cursorPos.x + 24,
            top: cursorPos.y,
          }}
          aria-hidden
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hoveredPlant.imagen} alt="" />
        </div>
      )}
    </div>
  );
}
