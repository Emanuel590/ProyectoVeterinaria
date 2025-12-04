import { motion } from 'framer-motion'
import Header from '../../layouts/dashBoardLayout/Header/Header'
import Cards from '../../layouts/dashBoardLayout/cards/Cards'
import { cardsInfo } from './utils/cardsInfo'
import TableLayout from '../../layouts/dashBoardLayout/table/tableLayout'
import PieChartBoard from '../../layouts/dashBoardLayout/charts/PieChartBoard'
import { chartInfo, data } from './utils/chartInfo'
import { CirclePlus } from 'lucide-react'

import BtnAgregar from '../../global/components/BTN/BtnAgregar'
import ModalEditar from './components/ModalEditar'
import type { InventarioInfo } from './types/inventarioType'
import { categoria, columnsCategoria, columnsInventario, inventario } from './utils/tableInfo'
import BarChartLayout from '../../layouts/dashBoardLayout/charts/BarChartLayout'
import ModalAgregar from './components/ModalAgregar'
import type { CategoriaInfo } from './types/categoriaType'
import ModalAgregarCategoria from './components/ModalAgregarCategoria'
import ModalEditarCategoria from './components/ModalEditarCategoria'

const Inventario = () => {
    return (
        <div className='flex-1 overflow-auto relative z-10'>
            <Header title='Inventario' />


            <main className='max-w-7xl mx-auto py-6 px-4 lg:px-8'>
                <div className='mb-6'>
                    <h1 className='font-bold tracking-tight text-[#263238]  sm:text-3xl'>
                        Panel de Inventario - Drs. Villalobos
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
                            <h1 className='text-2xl font-bold py-4'>Inventario</h1>
                            <BtnAgregar title='Agregar Producto' icon={<CirclePlus />} color='#73B2D9' modalName='AgregarInventario' />
                        </div>
                        <TableLayout<InventarioInfo> data={inventario} columns={columnsInventario} pageSizeInicial={10} />
                    </div>
                    <br />
                    <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                        <div className='flex justify-between items-center'>
                            <h1 className='text-2xl font-bold py-4'>Categoria de Inventario</h1>
                            <BtnAgregar title='Agregar Categoria' icon={<CirclePlus />} color='#73B2D9' modalName='AgregarCategoria' />
                        </div>
                        <TableLayout<CategoriaInfo> data={categoria} columns={columnsCategoria} pageSizeInicial={10} />
                    </div>
                    <br />
                    <div className='grid grid-cols-1 sm:grid-cols-2 '>
                        <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                            <h1 className='text-2xl font-bold py-4'>Stocks por estado</h1>
                            <PieChartBoard orderStatusData={chartInfo} COLORS={['#F5F527', '#F57627', '#F52727']} />

                        </div>
                        <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                            <h1 className='text-2xl font-bold py-4'>Precio por Stock</h1>
                            <BarChartLayout data={data} />

                        </div>
                    </div>


                </motion.div>






            </main>
            <ModalAgregar idModal='AgregarInventario' />
            <ModalEditar idModal='EditarInventario' />
            <ModalAgregarCategoria idModal='AgregarCategoria' />
            <ModalEditarCategoria idModal='EditarCategoria' />
        </div>
    )
}

export default Inventario
