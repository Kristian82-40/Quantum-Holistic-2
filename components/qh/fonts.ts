import { Fraunces, Inter } from 'next/font/google';

// Identidad del diseño 4-dic-2026: Fraunces (títulos) e Inter (texto).
export const fraunces = Fraunces({ subsets: ['latin'], weight: ['400', '600'], style: ['normal', 'italic'], variable: '--qh-serif', display: 'swap' });
export const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--qh-sans', display: 'swap' });
