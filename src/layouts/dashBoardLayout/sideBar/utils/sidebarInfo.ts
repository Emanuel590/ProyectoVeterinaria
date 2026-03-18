import {
  Box,
  CalendarDaysIcon,
  ClockArrowDown,
  Dog,
  HomeIcon,
  IdCardLanyard,
  UserIcon,
  Wallet,
} from "lucide-react";

export const sidebarInfo = [
  {
    id: 1,
    title: "Inicio",
    icon: HomeIcon,
    route: "/",
    color: "#F1F7FE",
  },
  {
    id: 2,
    title: "Clientes",
    icon: UserIcon,
    route: "/clientes",
    color: "#F1F7FE",
  },
  {
    id: 3,
    title: "Empleados",
    icon: IdCardLanyard,
    route: "/empleados",
    color: "#F1F7FE",
  },
  {
    id: 4,
    title: "Mascotas",
    icon: Dog,
    route: "/mascotas",
    color: "#F1F7FE",
  },
  {
    id: 5,
    title: "Citas",
    icon: CalendarDaysIcon,
    route: "/citas",
    color: "#F1F7FE",
  },
  {
    id: 6,
    title: "Inventario",
    icon: Box,
    route: "/inventario",
    color: "#F1F7FE",
  },
  {
    id: 7,
    title: "Finanzas",
    icon: Wallet,
    route: "/finanzas",
    color: "#F1F7FE",
  },
];