'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import './oportunidades.css';

type Oferta = {
  titulo: string; tituloEn: string; lugar: string; lugarEn: string;
  detalle: string; detalleEn: string; caduca: string; fecha: string; href: string; fuente: string;
};

// Piloto consejo: pocas ofertas reales, elegidas, con caducidad visible.
// Al caducar desaparecen solas. Enlaces a la fuente original, sin copiar ofertas.
const OFERTAS: Oferta[] = [
  {
    titulo: 'Chef de residencia · Embajada de Finlandia', tituloEn: 'Residence chef · Embassy of Finland',
    lugar: '📍 La Haya, Países Bajos', lugarEn: '📍 The Hague, Netherlands',
    detalle: 'Contrato 1 mar 2027 – 23 ago 2028. Candidatura en inglés con CV.',
    detalleEn: 'Contract 1 Mar 2027 – 23 Aug 2028. Application in English with CV.',
    caduca: '2027-01-08', fecha: '8 ene 2027',
    href: 'https://finlandabroad.fi/web/nld/current-affairs/-/asset_publisher/h5w4iTUJhNne/content/avoin-tyopaikka-kokki-ja-taloudenhoitaja-suomen-suurlahetysto-haag/384951',
    fuente: 'finlandabroad.fi',
  },
  {
    titulo: 'Herbolario · dependiente 25 h', tituloEn: 'Herbal shop · assistant 25 h',
    lugar: '📍 Vilanova i la Geltrú, Garraf', lugarEn: '📍 Vilanova i la Geltrú, Garraf',
    detalle: '10,03 € brutos/hora. Incorporación prevista 18 ene 2027.',
    detalleEn: '€10.03 gross/hour. Expected start 18 Jan 2027.',
    caduca: '2027-01-17', fecha: '17 ene 2027',
    href: 'https://jobtoday.com/es/trabajo/dependiente-a-herbolario-vilanova-i-la-geltru-25h-semanales-DL7BgN',
    fuente: 'jobtoday.com',
  },
  {
    titulo: 'Chef de partida · Villa Colonna Mombello', tituloEn: 'Chef de partie · Villa Colonna Mombello',
    lugar: '📍 Imbersago, Brianza, Italia', lugarEn: '📍 Imbersago, Brianza, Italy',
    detalle: 'Dos plazas, 30.000–34.000 € brutos/año, alojamiento y comidas. Italiano bueno y permiso para trabajar en Italia. Webinar 28 ene.',
    detalleEn: 'Two posts, €30,000–34,000 gross/year, lodging and meals. Good Italian and right to work in Italy. Webinar 28 Jan.',
    caduca: '2027-01-28', fecha: '28 ene 2027',
    href: 'https://www.hosco.com/en/jobs/virtual-career-day-villa-colonna-mombello/chef-de-partie-join-the-online-webinar-for-villa-colonna-mombello?utm_source=resort-summer-adventure&utm_medium=partnership',
    fuente: 'hosco.com',
  },
  {
    titulo: 'Chefs privados para villas · The Crew', tituloEn: 'Private chefs for villas · The Crew',
    lugar: '📍 Baleares, temporada 2027', lugarEn: '📍 Balearic Islands, 2027 season',
    detalle: 'Contrato directo con el empleador. CV a hola@thecrewprivatestaffing.com.',
    detalleEn: 'Direct contract with the employer. CV to hola@thecrewprivatestaffing.com.',
    caduca: '2027-01-31', fecha: '31 ene 2027',
    href: 'https://www.facebook.com/groups/309716429487195/permalink/2731532327305581/',
    fuente: 'facebook.com',
  },
];

export default function Oportunidades() {
  const [idioma, setIdioma] = useState<'es' | 'en'>('es');
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setIdioma(localStorage.getItem('qh-idioma') === 'en' ? 'en' : 'es');
    const f = (e: Event) => setIdioma((e as CustomEvent).detail.idioma);
    window.addEventListener('qh-controles', f);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.classList.toggle('op-visible', e.isIntersecting)),
      { threshold: 0.15 }
    );
    ref.current?.querySelectorAll('.op-scroll').forEach((el) => io.observe(el));
    return () => { window.removeEventListener('qh-controles', f); io.disconnect(); };
  }, [idioma]);
  const hoy = new Date().toISOString().slice(0, 10);
  const vivas = OFERTAS.filter((o) => o.caduca >= hoy);
  const en = idioma === 'en';
  return (
    <div ref={ref} className="op-pagina">
      <p className="op-kicker">Quantum Holistic</p>
      <h1>{en ? 'Opportunities' : 'Oportunidades'}</h1>
      <p className="op-lead">
        {en
          ? 'A few chosen openings in medicinal cooking and plants. Each one expires; the source decides.'
          : 'Pocas ofertas elegidas de cocina medicinal y plantas. Cada una caduca; decide la fuente.'}
      </p>
      <figure className="op-foto op-scroll op-desde-izquierda">
        <img src="/images/plants/calendula-cientifica.jpg" alt={en ? 'Mediterranean olive tree in golden light' : 'Olivo mediterráneo en luz dorada'} />
      </figure>
      <div className="op-grid">
        {vivas.map((o, i) => (
          <article key={o.href} className={`op-card op-scroll ${i % 2 ? 'op-desde-derecha' : 'op-desde-izquierda'}`}>
            <h2>{en ? o.tituloEn : o.titulo}</h2>
            <p className="op-lugar">{en ? o.lugarEn : o.lugar}</p>
            <p>{en ? o.detalleEn : o.detalle}</p>
            <p className="op-caduca">{en ? 'Until' : 'Hasta'} {o.fecha} · {o.fuente}</p>
            <a href={o.href} target="_blank" rel="noopener noreferrer">{en ? 'See original offer →' : 'Ver oferta original →'}</a>
          </article>
        ))}
        {vivas.length === 0 && <p>{en ? 'No open opportunities today.' : 'Hoy no hay oportunidades abiertas.'}</p>}
      </div>
      <section className="op-cta op-scroll op-desde-derecha">
        <h2>{en ? 'Your own space, by invitation' : 'Tu espacio propio, por invitación'}</h2>
        <p>{en ? 'Leave your email after a workshop and we send your personal link.' : 'Deja tu correo tras un taller y te enviamos tu enlace personal.'}</p>
        <Link href="/mi-espacio" className="op-boton">{en ? 'Go to My space' : 'Ir a Mi espacio'}</Link>
      </section>
    </div>
  );
}
