# Kimiko — publicación organizada (2026-12-27)

## Cómo publicaba antes (verificado en repo)
- `kimiko-diario` (Supabase Edge Function) por pg_cron 06:00 UTC, reintentos 07:30/09:30/12:30/15:30 UTC si no hay pieza.
- Genera borrador diario de blog + pieza de redes + vigilancia; texto Groq → Gemini → Workers AI; imagen acuarela flux (`kimiko-imagen`) o ficha PNG (`kimiko-ficha`).
- Aviso a Telegram (worker Cloudflare `kimiko`); Kristian aprueba con «✅ Publicar» o retira con «🗑 Retirar»; comandos /estado /auditar /manual /hoy /pieza <slug> /pausa /reanudar.
- Freno: tabla `kimiko_autonomia` (pausado/nivel); si no se lee, se considera en pausa. Cuotas en `kimiko_gasto_limites`.
- Órdenes que tocan web: GitHub Actions Kimiko Cloud → rama + PR; fusión automática según workflow.
- Blog vivo: últimos artículos 2026-12-15, 14, 12, 11, 07 (sitemap). Sin pieza nueva desde el 15-dic: sistema parado o sin aprobar desde entonces.

## Qué está apagado / sin fusionar
- PR #71 (borrador, 14-oct): publicación automática APAGADA por decisión de Kristian; migración `autopublicar` sin aplicar; `kimiko-diario` desplegado seguía en v18 (9-oct) según el PR.
- Reel del día falló 2026-12-18 (aviso GitHub), causa no registrada.
- No verificado sin acceso Supabase/Telegram: estado actual de cron, freno, secretos (Vault/Edge) ni si llegan avisos. No exponer valores.

## Sistema organizado propuesto (seguro)
- Cadencia: 1 artículo/día laborable 06:00 UTC como antes, o 3/semana si Kristian prefiere menos ruido.
- Temas: plantas de temporada/diccionario, sin repetir slug; tono cuidar, sin promesas médicas, precauciones siempre, sin precios al frente, cierre «Apúntate a Quantum Pro».
- Controles antes de publicar: `revisarPost` (filtro legal/editorial), imagen flux con derechos claros (generada, no foto ajena), URL pública 200 con título tras publicar.
- Autonomía por defecto: borrador + aviso Telegram + «✅ Publicar» de Kristian (como decidió el 14-oct). Automático desatendido solo si Kristian lo confirma expresamente (fusionar #71, desplegar kimiko-diario, aplicar migración, activar fila autopublicar).
- Registro: `kimiko_updates` + bitácora; aviso 🟡 si un control falla y la pieza queda en borrador.
- Freno: /pausa y /reanudar; cuota mensual con pausa automática al superar tope.

## Falta para reactivar
1. Decisión de Kristian: cadencia y autonomía (con su sí o automático con aviso).
2. Comprobar en Supabase: cron activo, freno no pausado, secretos vigentes, versión desplegada de kimiko-diario.
3. Prueba controlada: generar 1 borrador, revisar en Telegram, publicar con ✅ y verificar URL.
