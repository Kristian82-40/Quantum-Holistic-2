'use client';

import { useState, useRef } from 'react';
import InfiniteCanvas from './InfiniteCanvas';
import type { CanvasPlant, CanvasHandle } from './InfiniteCanvas';
import styles from './page.module.css';

export default function CanvasSection({ plants }: { plants: CanvasPlant[] }) {
  const [show, setShow] = useState(true);
  const canvasRef = useRef<CanvasHandle>(null);

  return (
    <section>
      <div className={styles.controls}>
        <button
          className={styles.btnToggle}
          onClick={() => setShow(v => !v)}
          aria-pressed={!show}
          aria-label={show ? 'Cambiar a vista de lista' : 'Cambiar a vista de mosaico'}
        >
          {show ? 'Ver como lista' : 'Ver como mosaico'}
        </button>
        {show && (
          <div className={styles.zoomControls} role="group" aria-label="Zoom del lienzo">
            <button
              className={styles.btnZoom}
              onClick={() => canvasRef.current?.zoomOut()}
              aria-label="Reducir zoom"
            >−</button>
            <button
              className={styles.btnZoom}
              onClick={() => canvasRef.current?.zoomIn()}
              aria-label="Aumentar zoom"
            >+</button>
          </div>
        )}
      </div>
      {show && <InfiniteCanvas ref={canvasRef} plants={plants} />}
    </section>
  );
}
