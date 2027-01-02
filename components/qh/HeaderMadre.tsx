'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
type Seccion='diccionario'|'blog'|'terapeutas'|'talleres'|'mi-espacio'|'oportunidades'|null;
const NAV=[['diccionario','Diccionario','Dictionary','/diccionario'],['elaboracion','Elaboración','Making','/#proceso'],['blog','Blog','Blog','/blog'],['terapeutas','Terapeutas','Therapists','/terapeutas'],['talleres','Talleres','Workshops','/talleres'],['mi-espacio','Mi espacio','My space','/mi-espacio'],['oportunidades','Oportunidades','Opportunities','/oportunidades']] as const;
export default function HeaderMadre({activa=null,cta=false}:{activa?:Seccion;cta?:boolean}){
 const [idioma,setIdioma]=useState<'es'|'en'>('es'); const [modo,setModo]=useState<'dia'|'noche'>('dia');
 useEffect(()=>{const i=localStorage.getItem('qh-idioma')==='en'?'en':'es';const m=localStorage.getItem('qh-modo')==='noche'?'noche':'dia';setIdioma(i);setModo(m);aplicar(i,m)},[]);
 const aplicar=(i:'es'|'en',m:'dia'|'noche')=>{document.documentElement.lang=i;document.documentElement.dataset.qhIdioma=i;document.documentElement.dataset.qhModo=m;document.querySelectorAll('.qh').forEach(e=>(e as HTMLElement).dataset.modo=m);window.dispatchEvent(new CustomEvent('qh-controles',{detail:{idioma:i,modo:m}}))};
 const cambiarIdioma=()=>{const i=idioma==='es'?'en':'es';setIdioma(i);localStorage.setItem('qh-idioma',i);aplicar(i,modo)};
 const cambiarModo=()=>{const m=modo==='dia'?'noche':'dia';setModo(m);localStorage.setItem('qh-modo',m);aplicar(idioma,m)};
 return <header className="qh-header-madre">
  <Link href="/" className="serif qh-logo">Quantum Holistic</Link>
  <nav className="nav qh-nav-scroll" aria-label={idioma==='es'?'Navegación principal':'Main navigation'}>
   {NAV.map(([id,es,en,href])=><Link key={id} href={href} aria-current={id===activa?'page':undefined} style={id===activa?{color:'#E8B34B'}:undefined}>{idioma==='es'?es:en}</Link>)}
  </nav>
  <div className="qh-controles">
   <button type="button" onClick={cambiarModo} aria-label={modo==='dia'?'Modo noche':'Modo día'}>{modo==='dia'?'☾':'☀'}</button>
   <button type="button" onClick={cambiarIdioma} aria-label={idioma==='es'?'English':'Castellano'}>{idioma==='es'?'EN':'ES'}</button>
   {cta&&<Link href="/diccionario" className="cut btn qh-cta">{idioma==='es'?'Entrar al diccionario':'Open dictionary'}</Link>}
  </div>
 </header>
}
