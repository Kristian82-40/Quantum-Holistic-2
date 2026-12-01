import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CuentaScrollModal from '@/components/ui/CuentaScrollModal';
import { PLANTAS_PELIGROSAS } from '@/lib/plantas-peligrosas';
import { imagenPlanta } from '@/lib/imagen-planta';
import CanvasSection from './CanvasSection';
import PlantNameList from './PlantNameList';
import type { CanvasPlant } from './InfiniteCanvas';
import type { ListPlant } from './PlantNameList';
import styles from './page.module.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Diccionario Botánico — 50+ Plantas Medicinales',
  description:
    'Directorio de plantas medicinales con su tradición y simbolismo. Las fichas científicas se publican solo tras verificación planta a planta.',
  alternates: { canonical: '/diccionario' },
  openGraph: {
    title: 'Diccionario Botánico — 50+ Plantas Medicinales',
    description:
      'Directorio de plantas medicinales con su tradición y simbolismo. Las fichas científicas se publican solo tras verificación planta a planta.',
    url: '/diccionario',
  },
};

interface Plant {
  id: number;
  slug: string;
  nombre_es: string;
  nombre_latino: string | null;
  image_cientifica_url: string | null;
  ficha_verificada: boolean;
  publicada: boolean;
}

async function getPlants(): Promise<Plant[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url) {
    console.error('[diccionario] NEXT_PUBLIC_SUPABASE_URL no definida');
    return [];
  }
  if (!key) {
    console.error('[diccionario] NEXT_PUBLIC_SUPABASE_ANON_KEY no definida');
    return [];
  }
  try {
    const res = await fetch(
      `${url}/rest/v1/plants?select=id,slug,nombre_es,nombre_latino,image_cientifica_url,ficha_verificada,publicada&order=nombre_es`,
      {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        cache: 'no-store',
      }
    );
    if (!res.ok) {
      console.error(`[diccionario] Supabase respondió ${res.status} ${res.statusText}`);
      return [];
    }
    const data: Plant[] = await res.json();
    return data.filter(p => p.publicada && !PLANTAS_PELIGROSAS.has(p.slug));
  } catch (err) {
    console.error('[diccionario] Error al obtener plantas:', err);
    return [];
  }
}

export default async function DiccionarioPage() {
  const plants = await getPlants();
  const verificadas = plants.filter(p => p.ficha_verificada).length;

  // Resolve image URLs server-side (uses Node.js fs via imagenPlanta)
  const plantsWithImages = plants.map(p => ({
    ...p,
    resolvedImageUrl: imagenPlanta(p.slug, p.image_cientifica_url),
  }));

  const listPlants: ListPlant[] = plantsWithImages.map(p => ({
    slug: p.slug,
    nombre_es: p.nombre_es,
    resolvedImageUrl: p.resolvedImageUrl,
  }));

  const canvasPlants: CanvasPlant[] = plantsWithImages
    .filter(
      (p): p is typeof p & { resolvedImageUrl: string } =>
        p.ficha_verificada && p.resolvedImageUrl !== null
    )
    .map(p => ({
      slug: p.slug,
      nombre_es: p.nombre_es,
      nombre_latino: p.nombre_latino,
      resolvedImageUrl: p.resolvedImageUrl,
    }));

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Plantas medicinales</p>
          <h1 className={styles.title}>
            Diccionario <em>Botánico</em>
          </h1>
          <p className={styles.subtitle}>
            {plants.length} plantas con su tradición y simbolismo.{' '}
            {verificadas === 0
              ? 'Las fichas científicas están en revisión.'
              : verificadas === plants.length
                ? `Las ${plants.length} fichas están verificadas.`
                : `${verificadas} de ${plants.length} con ficha científica verificada.`}
          </p>
        </header>

        {canvasPlants.length > 0 && (
          <div className={styles.canvasSection}>
            <CanvasSection plants={canvasPlants} />
          </div>
        )}

        <div className={styles.listSection}>
          <PlantNameList plants={listPlants} />
        </div>
      </main>
      <Footer />
      <CuentaScrollModal />
    </>
  );
}
