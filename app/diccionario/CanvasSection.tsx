'use client';

import { useState } from 'react';
import InfiniteCanvas from './InfiniteCanvas';
import type { CanvasPlant } from './InfiniteCanvas';
import styles from './page.module.css';

export default function CanvasSection({ plants }: { plants: CanvasPlant[] }) {
  const [show, setShow] = useState(true);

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
      </div>
      {show && <InfiniteCanvas plants={plants} />}
    </section>
  );
}
