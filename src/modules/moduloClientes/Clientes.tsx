import { motion } from 'framer-motion'
import Header from '../../layouts/dashBoardLayout/Header/Header'
import Cards from '../../layouts/dashBoardLayout/cards/Cards'
import { cardsInfo } from './utils/cardsInfo'
import TableLayout from '../../layouts/dashBoardLayout/table/tableLayout'
import { cliente, columnsCliente } from './utils/tableInfo'
import PieChartBoard from '../../layouts/dashBoardLayout/charts/PieChartBoard'
import { chartInfo } from './utils/chartInfo'
import { CirclePlus } from 'lucide-react'
import ModalUser from './components/ModalUser'
import UsuarioDetalle from './components/UsuarioDetalle'
import BtnAgregar from '../../global/components/BTN/BtnAgregar'
import type { ClienteInfo } from './types/clientesType'
import ModalEditar from './components/ModalEditar'

const Clientes = () => {
    return (
        <div className='flex-1 overflow-auto relative z-10'>
            <Header title='Clientes' />


            <main className='max-w-7xl mx-auto py-6 px-4 lg:px-8'>
                <div className='mb-6'>
                    <h1 className='font-bold tracking-tight text-[#263238]  sm:text-3xl'>
                        Panel de Clientes - Drs. Villalobos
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
                            <h1 className='text-2xl font-bold py-4'>Usuarios</h1>
                            <BtnAgregar title='Agregar Usuario' icon={<CirclePlus />} color='#73B2D9' modalName='AgregarUsuario' />
                        </div>
                        <TableLayout<ClienteInfo> data={cliente} columns={columnsCliente} pageSizeInicial={10} />
                    </div>
                    <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                        <h1 className='text-2xl font-bold py-4'>Mayor indice de Clientes</h1>
                        <PieChartBoard orderStatusData={chartInfo} COLORS={['#00B87C', '#FF0000', '#DEDB21']} />

                    </div>

                </motion.div>






            </main>
            <ModalUser idModal='AgregarUsuario' />
            <ModalEditar idModal='EditarUsuario' />
            <UsuarioDetalle idModal='UsuarioDetalle' />
        </div>
    )
}

export default Clientes
