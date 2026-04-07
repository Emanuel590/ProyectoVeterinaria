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
import { useEffect, useState } from 'react'
import { CalendarOff } from 'lucide-react'
import { EditarCitaEstado } from '../moduloCitas/services/citas.service'
import { toast } from 'react-toastify'
import { useCalendarInfo } from './utils/calendarInfo'

const Inicio = () => {
    const { data, refetch } = useFetch<CitasResponse[]>('Citas/citasDiarias')
    const [dataDiaria, setDataDiaria] = useState<CitasResponse[]>([])

    const info = (data: CitasResponse[]) => {
        setDataDiaria(data)
    }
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
        console.log("Editar cita:", id);
    };

    const pendientes = (data ?? []).filter(x => x.estado === "Pendiente").length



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
                    {
                        cardsInfo(pendientes).map((item) => (
                            <Cards key={item.nombre} nombre={item.nombre} icon={item.icon} color={item.color} valor={item.valor} />
                        ))
                    }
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
                                dataDiaria.length !== 0 ?
                                    (
                                        <TableLayout<CitasResponse>
                                            data={dataDiaria}
                                            columns={columnsCitasDia(onEstado, onEdit)}
                                            pageSizeInicial={5} />
                                    )
                                    : (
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
                    <div
                        className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6 mt-6'
                    >
                        <h1 className='text-2xl font-bold py-4'>Facturación diaria</h1>
                        <ChartLineTwo dailyOrdersData={chartFacInfo} />
                    </div>

                </motion.div>

                <ModalEditar idModal='EditarUsuario' />




            </main>
        </div>
    )
}

export default Inicio;
