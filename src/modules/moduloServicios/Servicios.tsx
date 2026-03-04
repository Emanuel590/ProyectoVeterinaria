import TableLayout from "../../layouts/dashBoardLayout/table/tableLayout"
import { columnsServicio } from "./utils/tableinfo"


const Servicios = ({ data } : { data : ServicioResponse[] }) => {

    return (
        <>
            <TableLayout<ServicioResponse> columns={columnsServicio()} data={data ?? []} />
        </>
    )
}

export default Servicios