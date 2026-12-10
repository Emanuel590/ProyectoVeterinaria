// src/modules/moduloLogin/context/AuthContext.tsx
import { createContext, useContext, useCallback, useState } from "react";
import type { AuthContextType, Usuario } from "../types/loginType";

// ── Helpers cookie (los mismos que ya tenés) ──────────────────
const setCookie = (name: string, value: string, minutes: number) => {
    const expires = new Date(Date.now() + minutes * 60 * 1000).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Strict`;
};

const getCookie = (name: string): string | null => {
    const match = document.cookie.split("; ").find(row => row.startsWith(`${name}=`));
    return match ? decodeURIComponent(match.split("=")[1]) : null;
};

const deleteCookie = (name: string) => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};



const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    // La sesión se lee de la cookie ANTES del primer render. Si se leía en un useEffect,
    // el primer render creía que no había sesión y las rutas protegidas (agendar citas,
    // mis citas...) mandaban al login al recargar la página o entrar por un enlace.
    const [usuario, setUsuario] = useState<Usuario | null>(() => {
        const saved = getCookie("usuario");
        if (!saved) return null;
        try {
            return JSON.parse(saved);
        } catch {
            deleteCookie("usuario");
            return null;
        }
    });
    const [loading, setLoading] = useState(false);
    const [error, setError]     = useState<string | null>(null);

    const login = useCallback(async (correo: string, contrasena: string) => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/Clientes/login`, {
                method:  "POST",
                headers: { "Content-Type": "application/json" },
                body:    JSON.stringify({ correo, contrasena }),
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.message);
            }

            const data = await res.json();
            setCookie("usuario", JSON.stringify(data), 60);
            setCookie("token", data.token, 60);
            setUsuario(data);
            return data;
        } catch (err: any) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const logout = useCallback(() => {
        deleteCookie("usuario");
        deleteCookie("token");
        setUsuario(null); 
    }, []);

    const fetchWithAuth = useCallback(async (url: string, options: RequestInit = {}) => {
        const token = getCookie("token");
        return fetch(url, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
                ...options.headers,
            },
        });
    }, []);

    return (
        <AuthContext.Provider value={{
            usuario,
            isAuthenticated: !!usuario,
            loading,
            error,
            login,
            logout,
            fetchWithAuth
        }}>
            {children}
        </AuthContext.Provider>
    );
};


export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
    return context;
};