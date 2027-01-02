import { Metadata } from 'next';
import QhShell from '@/components/qh/Shell';
import Oportunidades from '@/components/oportunidades/Oportunidades';

export const metadata: Metadata = {
  title: 'Oportunidades',
  description: 'Pocas ofertas elegidas de cocina medicinal y plantas, con caducidad y enlace a la fuente original.',
  alternates: { canonical: '/oportunidades' },
};

export default function OportunidadesPage() {
  return (
    <QhShell activa="oportunidades" fondo="#2B3A2C">
      <Oportunidades />
    </QhShell>
  );
}
