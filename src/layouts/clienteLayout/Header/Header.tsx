import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, User } from "lucide-react";
import { navItems } from "./utils/HeaderItems";
import { isActive } from "./utils/isActive";



const Header = () => {
    const [open, setOpen] = useState(false);

    const navigate = useNavigate();

    const toggleMenu = () => setOpen((prev) => !prev);

    // 🔹 Si está activo, ocultamos el botón "Iniciar Sesión"
    const visibleNavItems = navItems.filter((item) => {
        if (isActive && item.path === "/login") return false;
        return true;
    });

    const Profile = () => {
        navigate("/perfil");
    }

    const ProfileBubble = () => (
        <button
            type="button"
            onClick={Profile}
            className="w-9 h-9 rounded-full bg-[#E3EFFB] border border-[#C7D8EE] flex items-center justify-center shadow-sm hover:bg-[#D7E6FB] transition-colors cursor-pointer"
        >
            <User size={18} className="text-[#30618C]" />
        </button>
    );

    return (
        <header className="bg-[#30618C] bg-opacity-50 backdrop-blur-md shadow-lg border-b border-[#30618C] sticky top-0 z-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                {/* Logo */}
                <div className="flex items-center h-full">
                    <Link to="/" className="no-underline flex items-center">
                        <img
                            src="/images/Logo.png"
                            alt="Veterinaria Villalobos"
                            className="
                h-20 sm:h-20
                w-auto
                transform scale-[1.4] origin-left
                drop-shadow-md
                select-none
              "
                        />
                    </Link>
                </div>

                {/* Desktop nav + perfil */}
                <div className="hidden md:flex items-center gap-4">
                    <nav className="flex items-center gap-6">
                        {visibleNavItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive: active }) =>
                                    `text-sm font-medium no-underline px-3 py-2 rounded-lg transition-colors ${active
                                        ? "bg-[#3E7FB0] text-[#F1F7FE]"
                                        : "text-[#F1F7FE] hover:bg-[#3E7FB0]"
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* bolita de perfil si está logueado */}
                    {isActive && <ProfileBubble />}
                </div>

                {/* Mobile: perfil + botón menú */}
                <div className="md:hidden flex items-center gap-3">
                    {isActive && <ProfileBubble />}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.85 }}
                        onClick={toggleMenu}
                        className="p-2 rounded-md hover:rounded-full cursor-pointer hover:bg-[#3E7FB0] transition-all"
                    >
                        <Menu size={22} color="#F1F7FE" />
                    </motion.button>
                </div>
            </div>

            {/* Menú desplegable mobile */}
            <AnimatePresence>
                {open && (
                    <motion.nav
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden border-t border-[#30618C] bg-[#30618C] bg-opacity-80 backdrop-blur-md"
                    >
                        <div className="px-4 py-3 flex flex-col gap-2">
                            {visibleNavItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setOpen(false)}
                                    className={({ isActive: active }) =>
                                        `text-sm font-medium no-underline px-3 py-2 rounded-lg transition-colors ${active
                                            ? "bg-[#3E7FB0] text-[#F1F7FE]"
                                            : "text-[#F1F7FE] hover:bg-[#3E7FB0]"
                                        }`
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            ))}
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
