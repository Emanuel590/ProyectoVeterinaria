
const Header = ({ title }: { title: string }) => {
	return (
		<>
			<header className='bg-[#30618C] bg-opacity-50 backdrop-blur-md shadow-lg border-b border-[#30618C]'>
				<div className='max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex items-center gap-4 justify-between'>
					<h1 className='text-2xl  font-semibold text-[#F1F7FE]'>{title}</h1>
				</div>
				
			</header>
		</>

	)
}

export default Header