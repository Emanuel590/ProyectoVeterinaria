import { LogOut } from "lucide-react"
import { useNavigate } from "react-router-dom"

const Header = ({ title }: { title: string }) => {


	const navigate = useNavigate()

	const cerrarSesion = () => {
		navigate("/login")
	}

	return (
		<>
			<header className='bg-[#30618C] bg-opacity-50 backdrop-blur-md shadow-lg border-b border-[#30618C]'>
				<div className='max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-4'>
					<h1 className='text-2xl  font-semibold text-[#F1F7FE]'>{title}</h1>
					<button onClick={cerrarSesion} className='bg-[#30618C] text-[#F1F7FE] py-2 px-4 rounded-md hover:bg-[#A0A8B8] transition-colors' style={{ cursor: 'pointer' }}>
						<LogOut className='text-[#F1F7FE]' />
					</button>
				</div>


			</header>
		</>

	)
}

export default Header