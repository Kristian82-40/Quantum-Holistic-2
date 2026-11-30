#!/usr/bin/env bash
# Módulo de prueba (F0-09). Acepta un valor por stdin y comprueba que no parece llave.
# No escribe en la base ni en Supabase Secrets: es el único módulo que usa --dry-run en CI.
#
# Uso interactivo (run.sh HOLA):  escribe el valor y pulsa Enter
# Uso en CI       (--dry-run):    echo "HOLA_PRUEBA" | bash run.sh --dry-run HOLA

hacer() {
  local valor
  IFS= read -r valor
  parece_llave "$valor" && { mal "Parece una llave: rechazado."; return 1; }
  [ -n "$valor" ] || { mal "Valor vacío."; return 1; }
  ok "Recibido y descartado (no se guarda)."
  return 0
}

comprobar() { return 0; }
