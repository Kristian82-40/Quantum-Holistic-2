# Encargo para Code — Lanzar la web nueva con el diccionario completo (4-dic-2026, v2)

Sustituye a la versión anterior de este archivo. Kristian aprobó el diseño "así como está".

## 1. Diseño
Pasar a la web real (Next.js, este repo) el diseño de esta carpeta. Son 7 archivos `.dc.html`: HTML con estilos en línea. Las partes `{{...}}`, `<sc-for>` y `<sc-if>` son plantillas, tradúcelas a componentes React con datos reales.

| Archivo | Página |
|---|---|
| Main.dc.html | Portada `/` |
| Movil.dc.html | Solo referencia de la portada a 390 px (las reglas están en la `@media (max-width:700px)` de Main) |
| Diccionario.dc.html | `/diccionario`: buscador y filtros **Todas / Maestras / Mágicas / Sagradas** (añadir Sagradas) |
| Planta.dc.html | `/diccionario/[slug]` |
| Articulo.dc.html | `/blog/[slug]` |
| Talleres.dc.html | `/talleres` |
| Terapeutas.dc.html | `/terapeutas` |

Identidad (copiar tal cual):
- **Fuentes:** Fraunces (títulos) e Inter (texto).
- **Colores:** berenjena `#2A2342`, tierra `#1C1306`, ciruela `#310D4F` / `#4A1B72`, oliva dorado `#7E7041`, malva `#564A48`, pie `#150F26`, crema `#F6EFE4`, coral `#FF8A75`.
- **Formas:** botones con una esquina cortada (`border-radius: 999px 0 999px 999px` + `.cut`) y panal de hexágonos.
- **Pie:** solo iconos de redes.
- **Prohibido:** emojis, frases célebres y la marquesina de citas.
- **Accesibilidad:** respetar `prefers-reduced-motion`.

Donde el diseño pone `FOTO-PENDIENTE`, va la foto de la planta que toque (ver punto 2).

## 2. Fotos: carpeta de Kristian, revisada por él
Carpeta: `/Volumes/Papu Ext/fotos grok q-h.com/`, con 48 fotos `.jpg`.
- **Lo que manda es el nombre:** `ID N – Nombre (Nombre latino).jpg`. Ese ID y ese nombre son la verdad: no reasignar ninguna foto a otra planta.
- **Cómo se asigna:** foto → planta por `ID N` = `plants.grok_id`. Si la planta no tiene `grok_id`, por nombre latino exacto, y entonces se rellena `grok_id`. Si no coincide nada, no adivinar: apuntarlo en el informe.
- **Dónde se guardan:** copiar a `public/images/plants/grok/<slug>-id<N>.jpg` y poner esa ruta en `plants.image_cientifica_url`.
- **Plantas sin foto en la carpeta:** dejan la imagen que ya tienen. No se genera ninguna imagen nueva.
- **Ojo con 4 fotos que llevan texto dentro de la imagen:** ID 6 Boldo ("F2 QH Visual system JPG"), ID 13 Eleuterococo (rótulo en latín), ID 15 Frambuesa ("Rubus idaeus") e ID 40 Tomillo (texto sin sentido). Se usan igual, pero hay que listarlas en el informe por si Kristian quiere recortarlas.
- **Particulares:** ID 13 Eleuterococo ("no la voy a rehacer") se usa tal cual. ID 29 Muérdago e ID 51 Zarzaparrilla no llevan nombre latino en el archivo; asignarlas por ID y nombre.

## 3. Diccionario completo
- **Qué plantas salen:** todas las de la carpeta. Si alguna no existe en `plants`, se crea con `nombre_es`, `nombre_latino` y `slug` sacados del nombre del archivo.
- **Categoría:** Maestras / Mágicas / Sagradas, como al principio, con la columna `plants.categoria`. A una planta nueva sin categoría NO se le inventa: se lista en el informe para que la elija Kristian.
- **Descripciones:** salen de `ficha_cientifica` y `ficha_mistica`. Si una planta no tiene ficha, su página dice "Ficha en preparación". Ningún texto de usos o precauciones inventado.
- **Duplicados:** hay que resolverlos por nombre latino y avisar, sin borrar nada. Hay al menos uno: `equinacea` y `echinacea`.
- **Qué se muestra en la web:**
  - Con foto y ficha verificada: ficha completa.
  - El resto: tarjeta con foto y nombre.
  - Kristian decide luego qué se marca como `publicada`.

## 4. Datos del resto de páginas
- Blog: solo `blog_posts.published = true`.
- Talleres: `[PRECIO]` y `[FECHA]` se quedan como huecos.
- Terapeutas: maqueta con huecos.
- Formularios: solo maqueta, sin enviar datos.

## 5. Cómo trabajar
1. Rama nueva `diseno-web-4-dic` desde `main`. Nada directo a `main`.
2. Migración de Supabase solo para los `INSERT`/`UPDATE` de `plants` (`grok_id`, `image_cientifica_url`, plantas nuevas). Enséñale a Kristian el SQL antes de aplicarlo.
3. No tocar Edge Functions, crons ni Kimiko.
4. Un commit por página. Comprobar escritorio y móvil (390 px) en el preview de Vercel.
5. PR con el enlace del preview y parar. Kristian fusiona.
6. **Informe final (máx. 10 líneas):** tabla ID → slug → foto asignada, plantas sin categoría, duplicados y fotos con texto. Actualizar ESTADO.md.
