
const BtnAgregar = ({title, icon, color , modalName}: {title: string, icon: any , color?: string, modalName : string}) => {
    return (
        <div>
            <label htmlFor={modalName}  className={`btn bg-[${color}]  cursor-pointer text-white`} >{icon} {title}</label>
        </div>
    )
}

export default BtnAgregar
