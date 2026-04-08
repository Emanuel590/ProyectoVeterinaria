import TableLayout from "../../layouts/dashBoardLayout/table/tableLayout"
import type { ServicioResponse } from "./Types/serviciosType"
import { columnsServicio } from "./utils/tableinfo"


const Servicios = ({ data, onEstadoServicio, onEditServicio }: { data: ServicioResponse[], onEstadoServicio: (id: number) => void, onEditServicio: (id: number) => void }) => {

    return (
        <>
            <TableLayout<ServicioResponse> columns={columnsServicio(onEstadoServicio, onEditServicio)} pageSizeInicial={5} data={data ?? []} />
        </>
    )
}

export default Servicios