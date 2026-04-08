import { motion } from 'framer-motion'
import Header from '../../layouts/dashBoardLayout/Header/Header'
import Cards from '../../layouts/dashBoardLayout/cards/Cards'
import { cardsInfo } from './utils/cardsInfo'
import TableLayout from '../../layouts/dashBoardLayout/table/tableLayout'
import { columnsCliente } from './utils/tableInfo'
import PieChartBoard from '../../layouts/dashBoardLayout/charts/PieChartBoard'
import { chartInfo } from './utils/chartInfo'
import { CirclePlus } from 'lucide-react'
import ModalUser from './components/ModalUser'
import UsuarioDetalle from './components/UsuarioDetalle'
import BtnAgregar from '../../global/components/BTN/BtnAgregar'
import ModalEditar from './components/ModalEditar'
import ModalPromoverCliente from './components/ModalPromoverCliente'
import type { ClienteResponse } from './types/clientesinfo'
import { useFetch } from '../../global/hooks/useFetch'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { EditarClienteEstado } from './services/ClienteServices'
import type { CitasResponse } from '../moduloCitas/types/citasInfo'

const Clientes = () => {

    const { data, refetch } = useFetch<ClienteResponse[]>('Clientes')
    const { data : dataCitas } = useFetch<CitasResponse[]>('Citas')
    const [clienteEditar, setClienteEditar] = useState<string>("");
    const [clienteDetalle, setClienteDetalle] = useState<string>("");
    const [clientePromover, setClientePromover] = useState<{ id: string; nombre: string } | null>(null);

    const onEdit = (id: string) => {
        setClienteEditar(id);
        setTimeout(() => {
            const modal = document.getElementById("EditarUsuario") as HTMLInputElement | null;
            if (modal) modal.checked = true;
        }, 0);
    };

    const onDetalle = (id: string) => {
        setClienteDetalle(id);
        setTimeout(() => {
            const modal = document.getElementById("UsuarioDetalle") as HTMLInputElement | null;
            if (modal) modal.checked = true;
        }, 0);
    };

    const onEstado = async (id: string) => {
        const cliente = (data ?? []).find(x => x.userID === id);
        if (!cliente) return toast.error("No se encontró el cliente");

        const nuevoEstadoID = cliente.estado === "Activo" ? 2 : 1;

        try {
            await EditarClienteEstado(id, { EstadoID: nuevoEstadoID });
            toast.success("Estado actualizado");
            refetch();
        } catch (e: any) {
            toast.error(e?.message ?? "No se pudo actualizar el estado");
        }
    };

    const onPromover = (id: string, nombre: string) => {
        setClientePromover({ id, nombre });
    };

    const pendientes = (dataCitas ?? []).filter(x => x.estado === "Pendiente").length
    const clientesActivos = (data ?? []).filter(c => c.estado === "Activo").length;
    const clientesInactivos = (data ?? []).filter(c => c.estado === "Inactivo").length;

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
                        cardsInfo(pendientes, clientesActivos, clientesInactivos).map((item) => (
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
                            <BtnAgregar title='Nuevo Usuario' icon={<CirclePlus />} color='#73B2D9' modalName='AgregarUsuario' />
                        </div>
                        <TableLayout<ClienteResponse> data={data ?? []} columns={columnsCliente(onEdit, onDetalle, onEstado, onPromover)} pageSizeInicial={10} />
                    </div>
                    <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                        <h1 className='text-2xl font-bold py-4'>Mayor indice de Clientes</h1>
                        <PieChartBoard orderStatusData={chartInfo(clientesActivos, clientesInactivos, pendientes)} COLORS={['#00B87C', '#FF0000', '#DEDB21']} />
                    </div>
                </motion.div>
            </main>

            <ModalUser idModal='AgregarUsuario' onSuccess={refetch} data={data ?? []} />
            <ModalEditar idModal="EditarUsuario" onSuccess={refetch} cliente={clienteEditar} />
            <UsuarioDetalle idModal='UsuarioDetalle' cliente={clienteDetalle} />
            {clientePromover && (
                <ModalPromoverCliente
                    isOpen={!!clientePromover}
                    onClose={() => setClientePromover(null)}
                    clienteID={clientePromover.id}
                    clienteNombre={clientePromover.nombre}
                    onExito={() => { refetch(); setClientePromover(null); }}
                />
            )}
        </div>
    )
}

export default Clientes