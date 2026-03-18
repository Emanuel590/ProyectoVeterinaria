export const formatFecha = (fecha: string) => {
    const format = new Date(fecha).toISOString().split('T')[0];
    return format;
}