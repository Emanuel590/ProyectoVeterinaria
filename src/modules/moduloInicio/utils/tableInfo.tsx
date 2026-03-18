import type { ColumnDef } from "@tanstack/react-table";
import { columnHelper } from "../../../layouts/dashBoardLayout/table/constants/helper";
import { BadgeCheck, CalendarCheck2, CalendarCog, CalendarX2, NotebookPen } from "lucide-react";
import type { CitasResponse } from "../../moduloCitas/types/citasInfo";

export const columnsCitasDia = (
    onEstado: (citaID: string) => void,
    onEdit: (citaID: string) => void
): ColumnDef<CitasResponse, any>[] => [
        columnHelper<CitasResponse>().accessor("usuario", {
            header: "Nombre",
            cell: (info) => info.getValue(),
        }),

        columnHelper<CitasResponse>().accessor("tipo", {
            header: "Mascota",
            cell: (info) => info.getValue(),
        }),

        columnHelper<CitasResponse>().accessor("nMascotas", {
            header: "Cantidad de Mascotas",
        }),

        columnHelper<CitasResponse>().accessor("servicio", {
            header: "Razón",
            cell: (info) => info.getValue(),
        }),

        columnHelper<CitasResponse>().accessor("fecha", {
            header: "Fecha",
        }),

        columnHelper<CitasResponse>().accessor("estado", {
            header: "Estado",
            cell: ({ getValue }) => {
                const value = getValue();
                if (value === "Pendiente") {
                    return <span className="px-3 py-1 bg-yellow-300 rounded-3xl">{value}</span>;
                }
                if (value === "Cancelada") {
                    return <span className="px-3 py-1 bg-red-200 rounded-3xl">{value}</span>;
                }
                return <span className="px-3 py-1 bg-green-200 rounded-3xl">{value}</span>;
            },
        }),

        columnHelper<CitasResponse>().display({
            id: "acciones",
            header: "Acciones",
            cell: ({ row }) => {
                const citaID = row.original.citaID;
                const estadoActual = row.original.estado;

                let siguienteEstado = "Pendiente";
                let clases = "";
                let Icon = BadgeCheck;

                if (estadoActual === "Pendiente") {
                    siguienteEstado = "Completada";
                    clases = "bg-green-50 text-green-700 border border-green-200";
                    Icon = CalendarCheck2;
                } else if (estadoActual === "Completada") {
                    siguienteEstado = "Cancelada";
                    clases = "bg-red-50 text-red-700 border border-red-200";
                    Icon = CalendarX2;
                } else if (estadoActual === "Cancelada") {
                    siguienteEstado = "Pendiente";
                    clases = "bg-yellow-50 text-yellow-700 border border-yellow-200";
                    Icon = CalendarCog;
                }

                return (
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => onEstado(citaID)}
                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full  cursor-pointer
              ${clases}
              shadow-sm hover:shadow-md 
              transition-all duration-150 text-xs font-medium`}
                        >
                            <Icon className="w-4 h-4" />
                            <span>{siguienteEstado}</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => onEdit(citaID)}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
              bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 
              shadow-sm hover:bg-[#30618C]/20 hover:shadow-md 
              transition-all duration-150 text-xs font-medium cursor-pointer"
                        >
                            <NotebookPen className="w-4 h-4" />
                            <span>Editar</span>
                        </button>
                    </div>
                );
            },
        }),
    ];