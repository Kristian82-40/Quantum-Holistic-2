import { createHash, createHmac } from 'crypto';

// Normaliza el código tal como se entrega en sala o por correo post-taller:
// mayúsculas, sin espacios ni guiones. El código en claro nunca se guarda.
export function normalizeWorkshopCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 64);
}

// Hash del código para buscarlo en workshop_codes.code_hash.
// Si WORKSHOP_CODE_PEPPER está definido (Vercel y script de creación, el mismo),
// se usa HMAC-SHA256; si no, SHA-256. Cambiar el pepper invalida códigos vivos.
export function hashWorkshopCode(raw: string): string {
  const normalized = normalizeWorkshopCode(raw);
  const pepper = process.env.WORKSHOP_CODE_PEPPER;
  if (pepper) return createHmac('sha256', pepper).update(normalized).digest('hex');
  return createHash('sha256').update(normalized).digest('hex');
}
