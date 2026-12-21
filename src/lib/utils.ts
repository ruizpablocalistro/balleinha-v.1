import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const VERIFIED_WHATSAPP_NUMBER = '5514996893302';

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${VERIFIED_WHATSAPP_NUMBER}`;
  if (!message || !message.trim()) return base;
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}
