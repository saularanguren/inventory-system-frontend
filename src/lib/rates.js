import { apiFetch } from "./api.js";

// Estado compartido por todos los componentes de la página:
// { USD: { rate: 928.5454, source: "bcv", fetchedAt: "..." }, EUR: ..., USDT: ... }
let current = null;
const listeners = new Set();

function publish(list) {
  const map = {};
  for (const r of list) {
    map[r.currency] = {
      rate: Number(r.rate),
      source: r.source,
      fetchedAt: r.fetched_at,
    };
  }
  current = map;
  listeners.forEach((fn) => fn(current));
}

// Suscribe una función; si ya hay datos, la ejecuta de inmediato
export function onRates(fn) {
  listeners.add(fn);
  if (current) fn(current);
}

export async function loadRates() {
  publish(await apiFetch("/rates"));
}

// Devuelve el resultado por moneda: { USD: "ok" | "error" | "reciente", ... }
export async function refreshRates() {
  const data = await apiFetch("/rates/refresh", { method: "POST" });
  publish(data.rates);
  return data.results;
}