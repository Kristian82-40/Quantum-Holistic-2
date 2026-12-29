#!/usr/bin/env node
// Genera un código de taller y el SQL para guardarlo hasheado en Supabase.
// Uso: node scripts/crear-codigo-taller.mjs "Taller febrero 2027" 30
// - El código en claro se imprime una sola vez: entrégalo en sala (QR/papel)
//   o en el correo posterior al taller. No lo guardes en el repo ni en chats.
// - Caducidad: 30 días desde que se ejecute el SQL en Supabase.
// - Si en Vercel defines WORKSHOP_CODE_PEPPER, ejecútalo con el mismo valor:
//   WORKSHOP_CODE_PEPPER=... node scripts/crear-codigo-taller.mjs "..." 30
import { randomBytes, createHash, createHmac } from 'node:crypto';

const label = process.argv[2] || 'Taller Quantum';
const maxRedemptions = Number.parseInt(process.argv[3] || '30', 10);
if (!Number.isInteger(maxRedemptions) || maxRedemptions < 1 || maxRedemptions > 500) {
  console.error('Cupo no válido: usa un número entre 1 y 500.');
  process.exit(1);
}

// Sin caracteres ambiguos (0/O, 1/I/L).
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function group() {
  const bytes = randomBytes(4);
  return [...bytes].map((b) => ALPHABET[b % ALPHABET.length]).join('');
}
const code = `QH-${group()}-${group()}-${group()}`;
const normalized = code.replace(/[^A-Z0-9]/g, '');
const pepper = process.env.WORKSHOP_CODE_PEPPER;
const hash = pepper
  ? createHmac('sha256', pepper).update(normalized).digest('hex')
  : createHash('sha256').update(normalized).digest('hex');

const sqlLabel = label.replace(/'/g, "''");
console.log(`Código para entregar (caduca a los 30 días de ejecutar el SQL): ${code}`);
console.log('');
console.log('Pega esto en Supabase → SQL Editor (solo se guarda el hash):');
console.log('');
console.log(
  `select public.create_workshop_code('${sqlLabel}', '${hash}', ${maxRedemptions}, 30);`
);
