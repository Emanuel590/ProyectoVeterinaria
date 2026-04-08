import { motion } from 'framer-motion'
import Header from '../../layouts/dashBoardLayout/Header/Header'
import Cards from '../../layouts/dashBoardLayout/cards/Cards'
import { cardsInfo } from './utils/cardsInfo'
import TableLayout from '../../layouts/dashBoardLayout/table/tableLayout'
import PieChartBoard from '../../layouts/dashBoardLayout/charts/PieChartBoard'
import { chartInfo } from './utils/chartInfo'
import { CirclePlus } from 'lucide-react'
import BtnAgregar from '../../global/components/BTN/BtnAgregar'
import { columnsCita } from './utils/tableInfo'
import ModalCita from './components/ModalCita'
import ChartLineTwo from '../../layouts/dashBoardLayout/charts/ChartLineTwo'
import type { CitasResponse } from './types/citasInfo'
import { useFetch } from '../../global/hooks/useFetch'
import { EditarCitaEstado } from './services/citas.service'
import { toast } from 'react-toastify'
import { useEffect, useState } from 'react'
import ModalEditarCita from './components/ModalEditarCita'

const Citas = () => {
    const { data, refetch } = useFetch<CitasResponse[]>('Citas')
    const [citaEditar, setCitaEditar] = useState<string>("")

    const onEstado = async (id: string) => {
        const cita = (data ?? []).find((x) => x.citaID === id)
        if (!cita) return toast.error("No se encontró la cita")

        let estadoIDActual = 3
        if (cita.estado === "Pendiente") estadoIDActual = 3
        else if (cita.estado === "Completada") estadoIDActual = 4
        else if (cita.estado === "Cancelada") estadoIDActual = 5

        let nuevoEstadoID = 3
        if (estadoIDActual === 3) nuevoEstadoID = 4
        else if (estadoIDActual === 4) nuevoEstadoID = 5
        else if (estadoIDActual === 5) nuevoEstadoID = 3

        try {
            await EditarCitaEstado(id, { estadoID: nuevoEstadoID })
            toast.success("Estado actualizado")
            refetch()
        } catch (e: any) {
            toast.error(e?.message ?? "No se pudo actualizar el estado")
        }
    }

    const onEdit = (id: string) => {
        setCitaEditar(id)

        setTimeout(() => {
            const modal = document.getElementById("EditarCitas") as HTMLInputElement | null
            if (modal) modal.checked = true
        }, 0)
    }

    const pendientes = (data ?? []).filter(x => x.estado === "Pendiente").length
    const completadas = (data ?? []).filter(x => x.estado === "Completada").length
    const canceladas = (data ?? []).filter(x => x.estado === "Cancelada").length

    const chartInfoBar = Object.entries(
        (data ?? []).reduce((acc, cita) => {
            const dia = cita.fecha.split('T')[0]
            acc[dia] = (acc[dia] || 0) + 1
            return acc
        }, {} as Record<string, number>)
    ).map(([fecha, cantidad]) => ({
        date: fecha,
        orders: cantidad
    }))

    return (
        <div className='flex-1 overflow-auto relative z-10'>
            <Header title='Citas' />

            <main className='max-w-7xl mx-auto py-6 px-4 lg:px-8'>
                <div className='mb-6'>
                    <h1 className='font-bold tracking-tight text-[#263238] sm:text-3xl'>
                        Panel de Citas - Drs. Villalobos
                    </h1>
                </div>

                <motion.div
                    className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8'
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    {cardsInfo(pendientes, completadas, canceladas).map((item) => (
                        <Cards
                            key={item.nombre}
                            nombre={item.nombre}
                            icon={item.icon}
                            color={item.color}
                            valor={item.valor}
                        />
                    ))}
                </motion.div>

                <br />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                        <div className='flex justify-between items-center'>
                            <h1 className='text-2xl font-bold py-4'>Citas</h1>
                            <BtnAgregar
                                title='Agregar Citas'
                                icon={<CirclePlus />}
                                color='#73B2D9'
                                modalName='AgregarCitas'
                            />
                        </div>

                        <TableLayout<CitasResponse>
                            columns={columnsCita(onEstado, onEdit)}
                            data={data ?? []}
                        />
                    </div>

                    <br />

                    <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 mb-8'>
                        <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                            <h1 className='text-2xl font-bold py-4'>Mayor indice de Citas</h1>
                            <PieChartBoard
                                orderStatusData={chartInfo(pendientes, completadas, canceladas)}
                                COLORS={['#00B87C', '#FF0000', '#DEDB21']}
                            />
                        </div>

                        <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                            <h1 className='text-2xl font-bold py-4'>Cantidad de citas por día</h1>
                            <ChartLineTwo dailyOrdersData={chartInfoBar} />
                        </div>
                    </div>
                </motion.div>

                <ModalCita idModal='AgregarCitas' onSuccess={refetch} />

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

export default Citas