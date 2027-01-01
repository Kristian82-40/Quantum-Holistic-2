import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Timeline — publicaciones de Quantum y Biozen',
  description: 'Archivo de publicaciones de Quantum Holistic y Kris Biozen: plantas, recetas y talleres, con imagen y lugar de cada pieza.',
  alternates: { canonical: 'https://quantum-holistic.com/timeline/' },
};

export default function TimelineLayout({ children }: { children: React.ReactNode }) {
  return children;
}
