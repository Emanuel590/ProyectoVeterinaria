import { AnimatePresence, motion } from "framer-motion";

import { sidebarInfo } from "./utils/sidebarInfo";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { useSidebar } from "./hooks/useSidebar";


const Sidebar = () => {
    const { sidebar, toggleSidebar } = useSidebar(true);

    return (
        <motion.div
            className={`relative z-10 transition-all duration-300 ease-in-out flex-shrink-0${sidebar ? " w-64" : " w-10"}`}
            animate={{ width: sidebar ? 256 : 60 }}
        >
            <div
                className="h-full bg-opacity-50 backdrop-blur-md flex flex-col border-r border-[#30618C]"
                style={{ backgroundColor: "#30618C" }}
            >
                <motion.button
                    whileHover={{ scale: 1.0 }}
                    whileTap={{ scale: 0.7 }}
                    onClick={toggleSidebar}
                    className="p-2 rounded-md hover:rounded-full cursor-pointer hover:bg-[#3E7FB0] transition-all max-w-fit ml-2 mt-2"
                >
                    <Menu size={20} color="#F1F7FE" />
                </motion.button>

                <nav className="mt-8 grow">
                    {sidebarInfo.map((item) => (
                        <Link key={item.route} to={item.route} className="no-underline hover:no-underline" >
                            <motion.div
                                className="flex  items-center p-4 text-sm font-medium rounded-lg hover:bg-[#3E7FB0] transition-colors mb-8 text-[#F1F7FE] no-underline  hover:no-underline"
                            >
                                <item.icon size={20} style={{ color: item.color, minWidth: "20px" }} />
                                <AnimatePresence>
                                    {sidebar && (
                                        <motion.span
                                            className="ml-4 whitespace-nowrap no-underline  hover:no-underline"
                                            initial={{ opacity: 0, width: 0 }}
                                            animate={{ opacity: 1, width: "auto" }}
                                            exit={{ opacity: 0, width: 0 }}
                                            transition={{ duration: 0.2, delay: 0.3 }}
                                        >
                                            {item.title}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </Link>
                    ))}
                </nav>
            </div>
        </motion.div>
    );
};

export default Sidebar;
