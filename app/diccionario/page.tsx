import { Metadata } from 'next';
import QhShell from '@/components/qh/Shell';
import DiccionarioLista from '@/components/qh/DiccionarioLista';
import { getPlantasWeb, CAT_LABEL } from '@/lib/plantas-web';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Diccionario de plantas medicinales',
  description: 'Plantas medicinales con los rasgos para reconocerlas, sus usos tradicionales y sus precauciones. Las fichas se publican solo tras verificarlas una a una.',
  alternates: { canonical: '/diccionario' },
  openGraph: {
    title: 'Diccionario de plantas medicinales',
    description: 'Plantas medicinales con los rasgos para reconocerlas, sus usos tradicionales y sus precauciones.',
    url: '/diccionario',
  },
};

// Diccionario (docs/diseno-web-4-dic/Diccionario.dc.html): buscador y filtros Todas / Maestras / Mágicas / Sagradas.
export default async function DiccionarioPage() {
  const plantas = await getPlantasWeb();
  return (
    <QhShell activa="diccionario" fondo="#1C1306">
      <DiccionarioLista plantas={plantas.map((p) => ({
        slug: p.slug, nombre: p.nombre_es, latin: p.nombre_latino,
        cat: p.categoria ? CAT_LABEL[p.categoria] : null, imagen: p.imagen, completa: p.completa,
      }))} />
    </QhShell>
  );
}
