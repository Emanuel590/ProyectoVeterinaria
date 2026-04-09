import { motion } from 'framer-motion'
import Header from '../../layouts/dashBoardLayout/Header/Header'
import Cards from '../../layouts/dashBoardLayout/cards/Cards'
import { cardsInfo } from './utils/cardsInfo'
import { localizerConst } from '../../layouts/dashBoardLayout/calendar/constants/localizerConstant'
import CalendarLayout from '../../layouts/dashBoardLayout/calendar/CalendarLayout'
import TableLayout from '../../layouts/dashBoardLayout/table/tableLayout'
import { columnsCitasDia } from './utils/tableInfo'
import ChartLineTwo from '../../layouts/dashBoardLayout/charts/ChartLineTwo'
import { chartFacInfo } from './utils/chartFacInfo'
import ModalEditar from './components/ModalEditar'
import type { CitasResponse } from '../moduloCitas/types/citasInfo'
import { useFetch } from '../../global/hooks/useFetch'
import { useEffect, useMemo, useState } from 'react'
import { CalendarOff } from 'lucide-react'
import { EditarCitaEstado } from '../moduloCitas/services/citas.service'
import { toast } from 'react-toastify'
import { useCalendarInfo } from './utils/calendarInfo'
import type { FacturasResponse } from '../moduloFinanzas/types/tableFacInfo'
import ModalEditarCita from '../moduloCitas/components/ModalEditarCita'

const Inicio = () => {
    const { data, refetch } = useFetch<CitasResponse[]>('Citas/citasDiarias')
    const { data: facturas } = useFetch<FacturasResponse[]>('Facturas')

    const [dataDiaria, setDataDiaria] = useState<CitasResponse[]>([])

    const info = (data: CitasResponse[]) => {
        setDataDiaria(data)
    }
    const [citaEditar, setCitaEditar] = useState<string>("")


    const evento = useCalendarInfo()

    useEffect(() => {
        if (data) {
            info(data)
        }
    }, [data])

    const onEstado = async (id: string) => {
        const cita = (dataDiaria ?? []).find(x => x.citaID === id);
        if (!cita) return toast.error("No se encontró la cita");

        let nuevoEstadoID = 3;

        if (cita.estado === "Pendiente") nuevoEstadoID = 4;
        else if (cita.estado === "Completada") nuevoEstadoID = 5;
        else if (cita.estado === "Cancelada") nuevoEstadoID = 3;

        try {
            await EditarCitaEstado(id, { estadoID: nuevoEstadoID });
            toast.success("Estado actualizado");
            refetch();
        } catch (e: any) {
            toast.error(e?.message ?? "No se pudo actualizar el estado");
        }
    };

    const onEdit = (id: string) => {
        setCitaEditar(id)

        setTimeout(() => {
            const modal = document.getElementById("EditarCitas") as HTMLInputElement | null
            if (modal) modal.checked = true
        }, 0)
    }

    const pendientes = (data ?? []).filter(x => x.estado === "Pendiente").length;

    const parseFechaLocal = (valor: string) => {
        if (!valor) return new Date("invalid");

        const limpio = valor.trim();

        if (/^\d{4}-\d{2}-\d{2}$/.test(limpio)) {
            const [year, month, day] = limpio.split("-").map(Number);
            return new Date(year, month - 1, day);
        }

        if (/^\d{4}-\d{2}-\d{2}T/.test(limpio)) {
            const soloFecha = limpio.slice(0, 10);
            const [year, month, day] = soloFecha.split("-").map(Number);
            return new Date(year, month - 1, day);
        }

        return new Date(limpio);
    };

    const ingresosDelDia = useMemo(() => {
        const hoy = new Date();

        return (facturas ?? []).reduce((acc, factura) => {
            const fechaFactura = parseFechaLocal(String(factura.fecha ?? ""));
            if (isNaN(fechaFactura.getTime())) return acc;

            const esMismoDia =
                fechaFactura.getFullYear() === hoy.getFullYear() &&
                fechaFactura.getMonth() === hoy.getMonth() &&
                fechaFactura.getDate() === hoy.getDate();

            if (!esMismoDia) return acc;

            return acc + Number(factura.monto ?? 0);
        }, 0);
    }, [facturas]);

    const chartFacturacionSemanal = useMemo(() => {
        const lista = facturas ?? [];
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);

        const inicioSemana = new Date(hoy);
        inicioSemana.setDate(hoy.getDate() - 6);

        const diasSemana = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

        const resultado: { date: string; orders: number }[] = [];

        for (let i = 0; i < 7; i++) {
            const fecha = new Date(inicioSemana);
            fecha.setDate(inicioSemana.getDate() + i);
            fecha.setHours(0, 0, 0, 0);

            const totalDia = lista.reduce((acc, factura) => {
                const fechaFactura = parseFechaLocal(String(factura.fecha ?? ""));
                if (isNaN(fechaFactura.getTime())) return acc;

                fechaFactura.setHours(0, 0, 0, 0);

                const esMismoDia =
                    fechaFactura.getFullYear() === fecha.getFullYear() &&
                    fechaFactura.getMonth() === fecha.getMonth() &&
                    fechaFactura.getDate() === fecha.getDate();

                if (!esMismoDia) return acc;

                return acc + Number(factura.monto ?? 0);
            }, 0);

            resultado.push({
                date: diasSemana[fecha.getDay()],
                orders: totalDia,
            });
        }

        return resultado;
    }, [facturas]);
    const hoy = new Date().toLocaleDateString("en-CA", { timeZone: "America/Costa_Rica" });
    const diarias = (data ?? []).filter(x => x.estado === "Completada" && x.fecha.split("T")[0] === hoy.split("T")[0]).length;
    const canceladas = (data ?? []).filter(x => x.estado === "Cancelada" && x.fecha.split("T")[0] === hoy.split("T")[0]).length;

    return (
        <div className="flex-1 overflow-auto relative z-10">
            <Header title="Inicio" />

            <main className='max-w-7xl mx-auto py-6 px-4 lg:px-8'>
                <div className='mb-6'>
                    <h1 className='font-bold tracking-tight text-[#263238]  sm:text-3xl'>
                        Panel de Gestión - Drs. Villalobos
                    </h1>
                </div>

                <motion.div
                    className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8'
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    {cardsInfo(pendientes, ingresosDelDia, diarias, canceladas).map((item) => (
                        <Cards
                            key={item.nombre}
                            nombre={item.nombre}
                            icon={item.icon}
                            color={item.color}
                            valor={item.valor}
                            moneda={item.moneda}
                        />
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6 sm:grid-cols-1'>
                        <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                            <h1 className='text-2xl font-bold py-4'>Citas del dia</h1>
                            {
                                dataDiaria.length !== 0 ? (
                                    <TableLayout<CitasResponse>
                                        data={dataDiaria}
                                        columns={columnsCitasDia(onEstado, onEdit)}
                                        pageSizeInicial={5}
                                    />
                                ) : (
                                    <>
                                        <div className='my-30'>
                                            <div className='flex justify-center items-center space-y-10'>
                                                <CalendarOff className='h-15 w-15 text-gray-400' />
                                            </div>
                                            <div className='text-center text-gray-400'>
                                                <h1 className='font-bold py-4'>No hay citas diarias</h1>
                                            </div>
                                        </div>
                                    </>
                                )
                            }
                        </div>

                        <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                            <h1 className='text-2xl font-bold py-4'>Calendario</h1>
                            <CalendarLayout eventos={evento} localizer={localizerConst} />
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6 mt-6'>
                        <h1 className='text-2xl font-bold py-4'>Facturación semanal</h1>
                        <ChartLineTwo dailyOrdersData={chartFacturacionSemanal} />
                    </div>
                </motion.div>

                <ModalEditar idModal='EditarUsuario' />
                <ModalEditarCita
                    idModal='EditarCitas'
                    citaID={citaEditar}
                    onSuccess={() => {
                        refetch()
                        setCitaEditar("")
                    }}
                    onClose={() => setCitaEditar("")}
                />
            </main>
        </div>
    )
}

export default Inicio;