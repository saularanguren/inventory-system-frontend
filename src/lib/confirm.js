// Uso: if (!(await confirmAction({ title, message, confirmText }))) return;
export function confirmAction({ title, message, confirmText = "Confirmar" }) {
  return new Promise((resolve) => {
    window.dispatchEvent(
      new CustomEvent("app:confirm", {
        detail: { title, message, confirmText, resolve },
      }),
    );
  });
}