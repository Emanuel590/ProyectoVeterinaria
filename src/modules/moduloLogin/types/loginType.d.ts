export type Usuario = {
    userID:   string;
    correo:   string;
    nombre:   string;
    roleID:   number;
    estadoID: number;
}

interface AuthContextType {
    usuario:         Usuario | null;
    isAuthenticated: boolean;
    loading:         boolean;
    error:           string | null;
    login:           (correo: string, contrasena: string) => Promise<any>;
    logout:          () => void;
    fetchWithAuth:   (url: string, options?: RequestInit) => Promise<Response>;
}