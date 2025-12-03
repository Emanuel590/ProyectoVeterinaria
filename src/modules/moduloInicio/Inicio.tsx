import { motion } from 'framer-motion'
import Header from '../../layouts/dashBoardLayout/Header/Header'
import Cards from '../../layouts/dashBoardLayout/cards/Cards'
import { cardsInfo } from './utils/cardsInfo'
import { localizerConst } from '../../layouts/dashBoardLayout/calendar/constants/localizerConstant'
import { calendarInfo } from './utils/calendarInfo'
import CalendarLayout from '../../layouts/dashBoardLayout/calendar/CalendarLayout'
import TableLayout from '../../layouts/dashBoardLayout/table/tableLayout'
import type { CitasDia } from './types/citasInfoType'
import { citasDia, columnsCitasDia } from './utils/tableInfo'
import ChartLineTwo from '../../layouts/dashBoardLayout/charts/ChartLineTwo'
import { chartFacInfo } from './utils/chartFacInfo'
import ModalEditar from './components/ModalEditar'

const Inicio = () => {
    return (
        <div className='flex-1 overflow-auto relative z-10'>
            <Header title='Inicio' />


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
                        cardsInfo.map((item) => (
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
                            <TableLayout<CitasDia> data={citasDia} columns={columnsCitasDia} pageSizeInicial={5} />
                        </div>
                        <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                            <h1 className='text-2xl font-bold py-4'>Calendario</h1>
                            <CalendarLayout eventos={calendarInfo} localizer={localizerConst} />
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
                        <h1 className='text-2xl font-bold py-4'>Citas diarias</h1>
                        <ChartLineTwo dailyOrdersData={chartFacInfo} />
                    </div>

                </motion.div>

                <ModalEditar idModal='EditarUsuario' />




            </main>
        </div>
    )
}

export default Inicio
