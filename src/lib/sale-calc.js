import { parseAmount } from "./format.js";

export const toCents = (value) => Math.round(Number(value) * 100);
export const fromCents = (cents) => (cents / 100).toFixed(2);

// Texto escrito por el usuario -> centavos.
// Devuelve NaN si no es un número válido o si tiene más de 2 decimales.
export function parseMoneyToCents(text) {
  const amount = parseAmount(text);
  if (Number.isNaN(amount)) return NaN;
  const cents = Math.round(amount * 100);
  return Math.abs(amount * 100 - cents) < 1e-6 ? cents : NaN;
}

// División entera con redondeo "half-up" (0,5 sube), igual que el servidor
const roundDiv = (numerator, denominator) =>
  Math.floor((2 * numerator + denominator) / (2 * denominator));

const hundredths = (percent) => Math.round(Number(percent) * 100); // 16 -> 1600

// subtotal -> descuento -> IVA sobre lo que queda -> total (todo en centavos)
export function calculateTotals(subtotal, discountPercent, taxRate) {
  const discount = roundDiv(subtotal * hundredths(discountPercent), 10000);
  const base = subtotal - discount;
  const tax = roundDiv(base * hundredths(taxRate), 10000);
  return { subtotal, discount, tax, total: base + tax };
}

// Bolívares (en centavos) de un monto en centavos de la moneda de la venta
export const toBsCents = (cents, rate) => Math.round(cents * rate);