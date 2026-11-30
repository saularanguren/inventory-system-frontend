let isToastActive = false;

// Uso: showToast("Mensaje", "success" | "error" | "warning" | "info", 2000)
export function showToast(message, type = "info", duration = 2000) {
  if (isToastActive) return;

  isToastActive = true;

  window.dispatchEvent(
    new CustomEvent("app:toast", { detail: { message, type, duration } })
  );

  setTimeout(() => { isToastActive = false; }, duration);
}