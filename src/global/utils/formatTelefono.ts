// Muestra un teléfono de 8 dígitos como "8888-8888".
// Algunos usuarios no tienen teléfono (la API omite el campo cuando está vacío),
// así que no se puede asumir que siempre viene.
export const formatTelefono = (telefono?: number | string | null): string => {
    if (telefono === null || telefono === undefined || String(telefono).trim() === "") {
        return "Sin teléfono";
    }

    const digitos = String(telefono).trim();
    return digitos.length === 8 ? `${digitos.substring(0, 4)}-${digitos.substring(4, 8)}` : digitos;
};
