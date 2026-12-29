# Mi espacio — cómo funciona y qué falta encender

Modelo híbrido automático, dentro de quantum-holistic.com:

1. La persona entra en `/mi-espacio` y pide el enlace mágico (un solo uso).
2. Al confirmar el correo se crea su cuenta y su Mi espacio vacío,
   en lista de espera de Quantum Pro (`spaces.status = 'pending'`).
   Nadie elige rol al registrarse: toda alta nace `user`.
3. El espacio se activa solo canjeando un código de taller, entregado en
   sala (QR/papel) o en el correo posterior al taller. El código caduca
   a los **30 días** y tiene cupo de canjes. La activación es automática.
4. Sin código: sin fotos ni acompañamiento. Con espacio activo: etapas,
   plantas/recetas, fotos privadas de plantas/platos y notas.
5. Solo las fotos se revisan a mano: Kristian las mira antes de aconsejar.
   Aviso previo de que pueden contener caras o lugares; borrado por foto.
6. Sin análisis clínicos, sin diagnósticos ni promesas. Siempre con su médico.
   Solo personas adultas.

## Puesta en marcha (una vez)

### 1. Aplicar la migración en Supabase (imprescindible)

La migración del repo **no se aplica sola** a producción. Hasta aplicarla,
`/mi-espacio` muestra lista de espera con aviso y el canje no funciona
(no se finge nada).

- Supabase → SQL Editor → pegar
  `supabase/migrations/20261229210000_mi_espacio_hibrido.sql` → Run.
- Crea `spaces`, `workshop_codes`, `code_redemptions`, `code_attempts`,
  `space_notes`, `space_photos`, el bucket privado `mi-espacio`, las RLS
  y las RPC `ensure_my_space` / `redeem_workshop_code` /
  `create_workshop_code`. También cierra el alta con rol terapeuta:
  `handle_new_user` ignora el rol que mande el cliente.

### 2. Crear el primer código de taller

```bash
node scripts/crear-codigo-taller.mjs "Taller febrero 2027" 30
```

Imprime el código una sola vez y el SQL con su hash. Pega el SQL en
Supabase → SQL Editor. Entrega el código en sala o por correo post-taller.
Nunca lo guardes en el repo ni en un chat. Caduca a los 30 días de
ejecutar el SQL.

Opcional, recomendado antes del primer código: define
`WORKSHOP_CODE_PEPPER` (valor largo y aleatorio) en Vercel y usa el mismo
al ejecutar el script. Cambiarlo después invalida los códigos vivos.

### 3. Correo y captcha (pendiente de Kristian)

- El enlace mágico usa el SMTP de Supabase. Para volumen y entregabilidad,
  configurar SMTP propio en Supabase → Auth → SMTP (p. ej. Resend, ya en
  el proyecto) y revisar la plantilla del correo en español.
- Activar captcha en Supabase → Auth (hCaptcha/Turnstile) antes de
  difundir `/mi-espacio` en público, para frenar altas automáticas.
- Comprobar en Supabase → Auth → URL Configuration que están permitidas
  `https://quantum-holistic.com/auth/callback` y la de preview de Vercel
  si se quiere probar allí.

## Seguridad, en corto

- Autorización en servidor con `getUser()`; destino tras el enlace solo
  `/mi-espacio` o `/cuenta` (allowlist, sin redirecciones abiertas).
- Respuesta del enlace mágico siempre igual: no enumera correos.
- Código de taller: solo hash en base de datos, va en el cuerpo de la
  petición (nunca en la URL), error genérico, máximo 5 intentos por
  15 minutos y persona, un canje por persona y código, cupo y caducidad
  comprobados dentro de la RPC atómica.
- RLS: cada persona solo ve su espacio, sus notas y sus fotos. `spaces`
  no se puede insertar ni actualizar desde la API.
- Fotos: bucket privado, carpeta por persona, re-codificadas en el
  navegador sin metadatos/ubicación, URL firmada de 1 hora, borrado
  por foto. Subida solo con espacio activo.
- Exportar datos propios en `/api/mi-espacio/export`; borrado completo
  por solicitud a hola@quantum-holistic.com (manual, confirmado por correo).

## Verificación tras publicar

- `https://quantum-holistic.com/mi-espacio` responde 200 sin sesión y
  muestra el enlace mágico, sin datos de nadie.
- `/diccionario`, `/blog` y `/llms.txt` siguen como estaban.
- Con un correo propio: llega el enlace, entra a Mi espacio en lista de
  espera, y con un código de prueba el espacio se activa al momento.


## Temas: cada persona elige el suyo
Selector en `/mi-espacio`, lista cerrada de tres, cambio en vivo:
**Romántico** (flores, letra grande y clara), **Joven** (verde vivo,
dorado, fantasioso cuidado) y **Claro** (intermedio, directo).
Contraste alto en los tres y respeta «reducir movimiento».
La elección se guarda en el teléfono al momento y, con sesión y la
migración `20261229220000_mi_espacio_tema.sql` aplicada, también en
`spaces.theme` vía RPC `set_my_theme` (solo el propio). Hasta
aplicarla no se finge: manda lo guardado en el teléfono.


## Entrar sin descargar apps (código por correo)

El formulario acepta el código de un solo uso del correo (`verifyOtp`,
tipo `email`) además del enlace: la persona entra sin salir de su
navegador, en iPhone o Android, sin descargar Chrome ni Google. Si su
correo insiste en abrir el enlace con otra app, la página le dice que
mantenga pulsado el enlace, lo copie y lo pegue en su navegador.

**Pendiente en Supabase (una vez):** la plantilla de correo Magic Link
debe incluir el código junto al enlace, p. ej. «Tu código es
{{ .Token }}» además de `{{ .ConfirmationURL }}`. Sin eso, el correo
solo trae enlace y el código no llegará. Authentication → Email
Templates → Magic Link.

## Ligero: poca conexión, móviles modestos

Pensado también para gente en Argentina, África o zonas con mala
conexión: sin descargas de apps, sin imágenes pesadas en Mi espacio,
efectos solo suaves y apagados con «reducir movimiento» o ahorro de
datos (`prefers-reduced-data`). El código por correo evita depender de
abrir enlaces con otra app.

## Captcha Turnstile (2026-12-29)
Widget Cloudflare Turnstile gratis creado para quantum-holistic.com (Managed).
Site key pública integrada en MagicLinkForm; captchaToken viaja en signInWithOtp.
PENDIENTE activar secret en Supabase Auth > Bot and Abuse Protection > Turnstile,
copiando la secret key desde el panel Cloudflare sin pasarla por chat ni repo.
Orden seguro: primero este despliegue, después activar Supabase y probar correo/código.
