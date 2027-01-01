'use client';
import {useEffect,useState} from 'react';
import FormularioCorreo from '@/components/qh/FormularioCorreo';
const T={
 es:{lead:'Tu rincón privado dentro de Quantum.',body:'Mi espacio es solo por invitación. Primero recogemos tu correo en el taller y después te enviamos tu enlace personal. Sin descargar ninguna app.',pasos:[['1. Tu correo.','Lo dejamos anotado contigo en sala.'],['2. Tu enlace.','Te lo enviamos solo a ti.'],['3. Tu código.','En el taller activas tu espacio.']],aviso:'Solo personas adultas. Sin diagnósticos ni promesas: tu salud la llevas siempre con tu médico. No nos mandes datos de salud.',talleres:'Ver próximos talleres',invitacion:'Ya tengo invitación',foto:'Raíz, planta y mesa. Tu proceso, por etapas.',correo:'Déjanos tu correo',correoBody:'Para enviarte la invitación cuando vengas a un taller. No se crea ninguna cuenta todavía.',etiqueta:'Tu correo, para tu enlace personal.',placeholder:'Taller al que vendrás (opcional)',boton:'Guardar mi correo',consent:'Acepto que guardéis mi correo para enviarme la invitación a Mi espacio, según la',guardado:'Correo guardado. Te enviaremos tu enlace personal tras el taller.'},
 en:{lead:'Your private corner inside Quantum.',body:'My space is by invitation only. We first take your email at the workshop, then send your personal link. No app to download.',pasos:[['1. Your email.','We note it with you in the room.'],['2. Your link.','We send it only to you.'],['3. Your code.','You activate your space at the workshop.']],aviso:'Adults only. No diagnoses or promises: always look after your health with your doctor. Do not send health data.',talleres:'See upcoming workshops',invitacion:'I already have an invitation',foto:'Root, plant and table. Your process, stage by stage.',correo:'Leave us your email',correoBody:'So we can send your invitation when you come to a workshop. No account is created yet.',etiqueta:'Your email, for your personal link.',placeholder:'Workshop you will attend (optional)',boton:'Save my email',consent:'I agree you may keep my email to send my My space invitation, under the',guardado:'Email saved. We will send your personal link after the workshop.'}
};
export default function Escaparate(){
 const [idioma,setIdioma]=useState<'es'|'en'>('es');
 useEffect(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('me-visible',e.isIntersecting)),{threshold:.18});document.querySelectorAll('.me-scroll').forEach(el=>io.observe(el));const leer=()=>setIdioma(localStorage.getItem('qh-idioma')==='en'?'en':'es');leer();window.addEventListener('qh-controles',leer);return()=>{io.disconnect();window.removeEventListener('qh-controles',leer)}},[idioma]);
 const t=T[idioma];
 return <div className="me-escaparate">
  <div className="me-hero">
   <p className="me-lead me-scroll me-desde-izquierda">{t.lead}</p><p className="me-body me-scroll me-desde-izquierda">{t.body}</p>
   <ol className="me-pasos">{t.pasos.map(([a,b],i)=><li key={i} className="me-scroll me-desde-izquierda"><strong>{a}</strong> {b}</li>)}</ol>
   <p className="me-body me-scroll me-desde-izquierda">{t.aviso}</p>
   <p className="me-acciones me-scroll me-desde-izquierda"><a href="/talleres" className="me-boton">{t.talleres}</a><a href="/login" className="me-boton me-boton-claro">{t.invitacion}</a></p>
  </div>
  <figure className="me-foto me-scroll me-desde-derecha"><img src="/images/plants/calendula-cientifica.jpg" alt={idioma==='es'?'Olivo mediterráneo en luz dorada':'Mediterranean olive tree in golden light'}/><figcaption>{t.foto}</figcaption></figure>
  <div className="me-correo me-scroll me-desde-izquierda"><h2>{t.correo}</h2><p>{t.correoBody}</p>
   <FormularioCorreo asunto="Invitación a Mi espacio" etiqueta={t.etiqueta} placeholder={t.placeholder} boton={t.boton} modo="lista" source="mi_espacio_invitacion" consentimientoTexto={t.consent} guardadoTexto={t.guardado} idioma={idioma}/>
  </div>
 </div>
}
