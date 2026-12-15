export const BADGE =
  "inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold";
export const BADGE_ACTIVE = "bg-palette-1/20 text-palette-3";
export const BADGE_INACTIVE = "bg-palette-3/10 text-palette-3/60";
export const BADGE_WARN = "bg-[#b8862f]/15 text-[#b8862f]";

// Botón de texto para las acciones de cada fila
export const BTN_LINK =
  "rounded-md px-2 py-1 text-xs font-medium text-palette-3/70 transition-colors hover:bg-palette-3/10 hover:text-palette-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-palette-1/40";

// Muestra (o limpia) el error de un campo; el <p> del error debe llamarse "<id>-error"
export function setFieldError(input, message) {
  const errorEl = document.getElementById(`${input.id}-error`);
  if (errorEl) errorEl.textContent = message;
  input.classList.toggle("border-[#b84a5a]/70", Boolean(message));
  input.classList.toggle("border-palette-3/30", !message);
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

// Estilo de los campos de formulario
export const CONTROL =
  "hover:cursor-pointer h-11 w-full rounded-lg border border-palette-3/30 bg-white px-3 text-sm text-basetext outline-none transition-all focus:border-palette-1 focus:ring-2 focus:ring-palette-1/40";

export const BTN_PRIMARY =
  "hover:cursor-pointer h-11 rounded-lg border border-palette-3 bg-gradient-to-r from-palette-1 to-palette-2 px-5 text-sm font-medium text-palette-4 shadow-lg shadow-palette-1/10 transition-all hover:from-palette-2 hover:to-palette-3 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60";

export const BTN_DANGER_OUTLINE =
  "hover:cursor-pointer h-11 rounded-lg border border-[#b84a5a]/50 bg-white px-5 text-sm font-medium text-[#b84a5a] transition-colors hover:bg-[#b84a5a]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b84a5a]/40";

// Botón de selección (tipo "interruptor"): resaltado cuando aria-pressed es true
export const TOGGLE =
  "rounded-md border border-palette-3/30 px-3 py-1 text-xs font-medium text-palette-3/70 transition-colors hover:bg-palette-3/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-palette-1/40 aria-pressed:border-palette-1 aria-pressed:bg-palette-1/15 aria-pressed:text-palette-3 disabled:cursor-not-allowed disabled:opacity-40";