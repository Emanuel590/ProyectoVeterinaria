// Utilidades para el módulo de empleados
export const formatearTelefono = (telefono: string): string => {
  return telefono.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
};

export const validarEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validarContrasenaSegura = (
  contrasena: string
): { valida: boolean; mensaje?: string } => {
  if (contrasena.length < 8) {
    return {
      valida: false,
      mensaje: "La contraseña debe tener al menos 8 caracteres",
    };
  }
  if (!/[A-Z]/.test(contrasena)) {
    return {
      valida: false,
      mensaje: "La contraseña debe contener al menos una mayúscula",
    };
  }
  if (!/[a-z]/.test(contrasena)) {
    return {
      valida: false,
      mensaje: "La contraseña debe contener al menos una minúscula",
    };
  }
  if (!/[0-9]/.test(contrasena)) {
    return {
      valida: false,
      mensaje: "La contraseña debe contener al menos un número",
    };
  }
  return { valida: true };
};

export const obtenerIniciales = (nombre: string, apellidos: string): string => {
  return `${nombre.charAt(0)}${apellidos.charAt(0)}`.toUpperCase();
};
