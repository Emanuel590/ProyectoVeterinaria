import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const uploadService = {
    subirArchivo: async (archivo: File): Promise<string> => {
        const formData = new FormData();
        formData.append("archivo", archivo);
        const { data } = await axios.post<{ url: string }>(
            `${API_URL}/Upload`,
            formData,
            { headers: { "Content-Type": "multipart/form-data" } }
        );
        return data.url;
    },
};