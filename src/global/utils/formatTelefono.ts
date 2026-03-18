export const formatTelefono = (telefono: number) => {
    const telefonoFormato = telefono.toString()
    return `${telefonoFormato.substring(0,4)}-${telefonoFormato.substring(4,8)}`
}