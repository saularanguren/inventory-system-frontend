import { BADGE, BADGE_ACTIVE, BADGE_INACTIVE, BADGE_WARN } from "./ui.js";

export const STATUS_ORDER = ["EN_ALMACEN", "EN_CAMINO", "ENTREGADO"];

export const STATUS_LABELS = {
  EN_ALMACEN: "En almacén",
  EN_CAMINO: "En camino",
  ENTREGADO: "Entregado",
};

const STATUS_STYLES = {
  EN_ALMACEN: BADGE_INACTIVE,
  EN_CAMINO: BADGE_WARN,
  ENTREGADO: BADGE_ACTIVE,
};

export const CHANNEL_LABELS = { PRESENCIAL: "Presencial", ONLINE: "Online" };

export const METHOD_LABELS = {
  PUNTO: "Punto de venta",
  EFECTIVO: "Efectivo",
  PAGO_MOVIL: "Pago móvil",
  TRANSFERENCIA: "Transferencia",
  ZELLE: "Zelle",
  PAYPAL: "PayPal",
  BINANCE: "Binance",
};

export const CURRENCY_LABELS = { BS: "Bs", USD: "USD", EUR: "EUR", USDT: "USDT" };

// En qué monedas se admite cada método (la primera es la predeterminada).
// Debe coincidir con ALLOWED_PAYMENT_CURRENCIES del backend.
export const PAYMENT_CURRENCIES = {
  EFECTIVO: ["BS", "USD", "EUR"],
  PAGO_MOVIL: ["BS"],
  TRANSFERENCIA: ["BS", "USD", "EUR"],
  PUNTO: ["BS"],
  ZELLE: ["USD"],
  PAYPAL: ["USD", "EUR"],
  BINANCE: ["USDT"],
};

export function statusBadge(status) {
  return `<span class="${BADGE} ${STATUS_STYLES[status]}">${STATUS_LABELS[status]}</span>`;
}