export const ROLE_LABELS = {
    ADMIN: "Administrador",
    EMPLOYEE: "Empleado",
};

export function fillUserFields(user) {
    const values = {
        username: user.username,
        email: user.email,
        role: ROLE_LABELS[user.role] ?? user.role,
    };

    document.querySelectorAll("[data-user]").forEach((el) => {
        const value = values[el.dataset.user];
        if (value !== undefined) el.textContent = value;
    });
}