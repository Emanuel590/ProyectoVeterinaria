import { LogOut } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useFetchID } from "../../../global/hooks/useFetchID"
import type { ClienteResponse } from "../../../services/clientes.service"
import { useAuth } from "../../../modules/moduloLogin/components/AuthContext"

const Header = ({ title }: { title: string }) => {
	const { logout, usuario } = useAuth()

	const { dataID: clienteInfo } = useFetchID<ClienteResponse>(
		"Clientes",
		usuario?.userID ?? ""
	)


	const nombreCompleto = clienteInfo?.nombre + " " + clienteInfo?.primerApellido + " " + clienteInfo?.segundoApellido




	const navigate = useNavigate()

	const cerrarSesion = () => {
		logout()
		navigate("/login")
	}



	return (
		<>
			<header className='bg-[#30618C] bg-opacity-50 backdrop-blur-md shadow-lg border-b border-[#30618C]'>
				<div className='max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-4'>
					<h1 className='text-2xl  font-semibold text-[#F1F7FE]'>{title}</h1>
					<div className="flex items-center gap-2">
						<h3 className="text-white">{nombreCompleto ?? "Usuario anónimo"}</h3>
						<button onClick={cerrarSesion} className='bg-[#30618C] text-[#F1F7FE] py-2 px-4 rounded-md hover:bg-[#A0A8B8] transition-colors' style={{ cursor: 'pointer' }}>
							<LogOut className='text-[#F1F7FE]' />
						</button>
					</div>

				</div>


			</header>
		</>

	)
}

export default Header