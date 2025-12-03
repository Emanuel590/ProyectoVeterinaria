import type { ColumnDef } from "@tanstack/react-table"
import { columnHelper } from "../../../layouts/dashBoardLayout/table/constants/helper"
import { BadgeCheck, NotebookPen } from "lucide-react"
import type { CitaInfoExtraMascota, ClienteInfo } from "../types/clientesType"

columnHelper<ClienteInfo>()

export const cliente: ClienteInfo[] = [
    {
        id: 1,
        nombre: "Alvaro ",
        apellido: "Villalobos",
        correo: "alvaro@gmail.com",
        telefono: "123456789",
        fechaDeNacimiento: new Date(2025, 11, 4, 10, 30),
        contrasena: "123456",
        estado: "Activo"
    },
    {
        id: 2,
        nombre: "Maria ",
        apellido: "Garcia",
        correo: "maria@gmail.com",
        telefono: "123456789",
        fechaDeNacimiento: new Date(2025, 11, 4, 10, 30),
        contrasena: "123456",
        estado: "Activo"
    },
    {
        id: 3,
        nombre: "Juan",
        apellido: "Perez",
        correo: "juan@gmail.com",
        telefono: "123456789",
        fechaDeNacimiento: new Date(2025, 11, 4, 10, 30),
        contrasena: "123456",
        estado: "Inactivo"
    },
]

export const clienteMascotas: CitaInfoExtraMascota[] = [
    {
        id: 1,
        nombre: "Alvaro ",
        apellido: "Villalobos",
        correo: "alvaro@gmail.com",
        telefono: "123456789",
        fechaDeNacimiento: new Date(2025, 11, 4, 10, 30),
        contrasena: "123456",
        estado: "Activo",
        CantidadMascotas: 3

    },
    {
        id: 2,
        nombre: "Maria ",
        apellido: "Garcia",
        correo: "maria@gmail.com",
        telefono: "123456789",
        fechaDeNacimiento: new Date(2025, 11, 4, 10, 30),
        contrasena: "123456",
        estado: "Activo",
        CantidadMascotas: 2
    },
    {
        id: 3,
        nombre: "Juan ",
        apellido: "Perez",
        correo: "juan@gmail.com",
        telefono: "123456789",
        fechaDeNacimiento: new Date(2025, 11, 4, 10, 30),
        contrasena: "123456",
        estado: "Inactivo",
        CantidadMascotas: 1
    },
]


export const columnsCliente: ColumnDef<ClienteInfo, any>[] = [
    columnHelper<ClienteInfo>().accessor("id", {
        header: "ID",
        cell: (info) => info.getValue(),
    }),
    columnHelper<ClienteInfo>().accessor("nombre", {
        header: "Nombre",
        cell: ({ getValue }) => {
            const value = getValue()
            return (
                <label
                    htmlFor="UsuarioDetalle"
                    className=" cursor-pointer"
                >{value}</label>
            )
        },
    }),
    columnHelper<ClienteInfo>().accessor("apellido", {
        header: "Apellido",
        cell: (info) => info.getValue(),
    }),
    columnHelper<ClienteInfo>().accessor("correo", {
        header: "Correo",
        cell: (info) => info.getValue(),
    }),
    columnHelper<ClienteInfo>().accessor("fechaDeNacimiento", {
        header: "Fecha",

    }),
    columnHelper<ClienteInfo>().accessor("telefono", {
        header: "Telefono",
        cell: (info) => info.getValue(),
    }),
    columnHelper<ClienteInfo>().accessor("estado", {
        header: "Estado",
        cell: ({ getValue }) => {
            const value = getValue()
            if (value === "Activo") {
                return (
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-green-200 rounded-3xl">
                            {value}
                        </span>
                    </div>
                )
            } else if (value === "Inactivo") {
                return (
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-red-200 rounded-3xl">
                            {value}
                        </span>
                    </div>
                )
            }
            return (
                <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-green-200 rounded">
                        {value}
                    </span>
                </div>
            )
        },

    }),
    columnHelper<ClienteInfo>().display({
        id: "acciones",
        header: "Acciones",
        cell: () => {
            return (
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                     bg-emerald-50 text-emerald-700 border border-emerald-200 
                     shadow-sm hover:bg-emerald-100 hover:shadow-md 
                     transition-all duration-150 text-xs font-medium"
                    >
                        <BadgeCheck className="w-4 h-4" />
                        <span>Estado</span>
                    </button>
                    <label
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                     bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 
                     shadow-sm hover:bg-[#30618C]/20 hover:shadow-md 
                     transition-all duration-150 text-xs font-medium cursor-pointer"
                        htmlFor="EditarUsuario"


                    >
                        <NotebookPen className="w-4 h-4" />
                        <span>Editar</span>
                    </label>
                </div>
            );
        },
    }),

];
