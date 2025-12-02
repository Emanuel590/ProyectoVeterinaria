import { useState } from 'react'

export const useSidebar = (inicio =  true) => {
    const [sidebar, setSidebar] = useState(inicio);

    const toggleSidebar = () => {
        setSidebar(prev => !prev);
    };

    const openSidebar = () => {
        setSidebar(true);
    };

    const closeSidebar = () => {
        setSidebar(false);
    };

    return {
        sidebar,
        toggleSidebar,
        openSidebar,
        closeSidebar
    }
}