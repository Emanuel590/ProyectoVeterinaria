import { motion } from 'framer-motion'
import Header from '../../layouts/dashBoardLayout/Header/Header'
import Cards from '../../layouts/dashBoardLayout/cards/Cards'
import { cardsInfo } from './utils/cardsInfo'
import TableLayout from '../../layouts/dashBoardLayout/table/tableLayout'
import PieChartBoard from '../../layouts/dashBoardLayout/charts/PieChartBoard'
import { chartInfo, chartInfoBar } from './utils/chartInfo'
import { CirclePlus } from 'lucide-react'
import BtnAgregar from '../../global/components/BTN/BtnAgregar'
import { columnsCita } from './utils/tableInfo'
import ModalCita from './components/ModalCita'
import ChartLineTwo from '../../layouts/dashBoardLayout/charts/ChartLineTwo'
import ModalCitaEditar from './components/ModalCitaEditar'
import type { CitasResponse } from './types/citasInfo'
import { useFetch } from '../../global/hooks/useFetch'

const Citas = () => {

    const { data, refetch } = useFetch<CitasResponse[]>('Citas')
    




    return (
        <div className='flex-1 overflow-auto relative z-10'>
            <Header title='Citas' />


            <main className='max-w-7xl mx-auto py-6 px-4 lg:px-8'>
                <div className='mb-6'>
                    <h1 className='font-bold tracking-tight text-[#263238]  sm:text-3xl'>
                        Panel de Citas - Drs. Villalobos
                    </h1>
                </div>
                <motion.div
                    className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8'
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    {
                        cardsInfo.map((item) => (
                            <Cards key={item.nombre} nombre={item.nombre} icon={item.icon} color={item.color} valor={item.valor} />
                        ))
                    }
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
                            <BtnAgregar title='Agregar Citas' icon={<CirclePlus />} color='#73B2D9' modalName='AgregarCitas' />
                        </div>
                        {/*<TableLayout<CitasResponse> columns={columnsCita} data={citasAgregar} />*/}
                        <TableLayout<CitasResponse> columns={columnsCita} data={data ?? []} />
                    </div>
                    <br />
                    <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 mb-8'>
                        <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                            <h1 className='text-2xl font-bold py-4'>Mayor indice de Citas</h1>
                            <PieChartBoard orderStatusData={chartInfo} COLORS={['#00B87C', '#FF0000', '#DEDB21']} />
                        </div>
                        <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                            <h1 className='text-2xl font-bold py-4'>Cantidad de citas diarias</h1>
                            <ChartLineTwo dailyOrdersData={chartInfoBar} />
                        </div>

                    </div>


                </motion.div>

                <ModalCita idModal='AgregarCitas' onSuccess={refetch} />
                <ModalCitaEditar idModal='EditarCitas' />







            </main>

        </div>
    )
}

export default Citas
