import Header from '../../layouts/dashBoardLayout/Header/Header'

const Inicio = () => {
  return (
        <div className='flex-1 overflow-auto relative z-10'>
            <Header title='Inicio' />


            <main className='max-w-7xl mx-auto py-6 px-4 lg:px-8'>
                <div className='mb-6'>
                    <h1 className='font-bold tracking-tight text-[#263238]  sm:text-3xl'>
                        Panel de Gestión - Veterinaria Drs. Villalobos
                    </h1>
                </div>



            </main>
        </div>
  )
}

export default Inicio
