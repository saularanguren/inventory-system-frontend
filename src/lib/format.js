import New from "../pages/sales/new.astro";

const amountFormat = new Intl.NumberFormat("es-VE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  useGrouping: "always",
});

const integerFormat = new Intl.NumberFormat("es-VE", { useGrouping: "always" });
const dateTimeFormat = new Intl.DateTimeFormat("es-VE", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Caracas",
});

// Los montos llegan de la API como texto ("1234.50"); null significa "sin dato"
export function formatAmount(value) {
  if (value === null || value === undefined) return "—";
  return amountFormat.format(Number(value));
}

export function formatInt(value) {
  return integerFormat.format(value);
}

export function formatDateTime(isoString) {
  return dateTimeFormat.format(new Date(isoString));
}

// Evita que un texto con "<" o "&" se interprete como HTML al pintar las tablas
export function escapeHtml(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
}

// Espera a que el usuario deje de escribir antes de ejecutar la función
export function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

// Formato con decimales a elección (por ejemplo, tasas con hasta 8 decimales)
export function formatDecimals(value, min = 2, max = 2) {
  return new Intl.NumberFormat("es-VE", {
    minimumFractionDigits: min,
    maximumFractionDigits: max,
    useGrouping: "always",
  }).format(value);
}

// Lee un monto escrito a mano: acepta coma o punto como separador decimal.
// No uses separador de miles: "1.500" se lee como 1,5.
export function parseAmount(text) {
  let s = String(text).trim().replace(/\s/g, "");
  if (!s) return NaN;

  const lastComma = s.lastIndexOf(",");
  const lastDot = s.lastIndexOf(".");
  if (lastComma > -1 && lastDot > -1) {
    // Si hay coma y punto, el decimal es el que aparece al final
    s =
      lastComma > lastDot
        ? s.replace(/\./g, "").replace(",", ".")
        : s.replace(/,/g, "");
  } else if (lastComma > -1) {
    s = s.replace(",", ".");
  }
  return /^(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : NaN;
}

export function formatDay(isoDate) {
  // 1. Formateador configurado para Venezuela
  const formatter = new Intl.DateTimeFormat("es-VE", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    timeZone: "America/Caracas",
  });

  // 2. Obtenemos las partes individuales (respeta la zona horaria sin importar dónde se ejecute el código)
  const parts = formatter.formatToParts(new Date(`${isoDate}T12:00:00-04:00`));
  
  // 3. Extraemos cada valor por su tipo
  const day = parts.find(p => p.type === "day").value;
  const month = parts.find(p => p.type === "month").value;
  const weekday = parts.find(p => p.type === "weekday").value;

  // 4. Armamos el string en el orden exacto que necesitas: "07/12, lunes"
  return `${day}/${month}, ${weekday}`;
}