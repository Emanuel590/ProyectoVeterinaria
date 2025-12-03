import { getCoreRowModel, getPaginationRowModel, useReactTable, type ColumnDef} from "@tanstack/react-table"
import { useState } from "react"

export const useTabla = <TData> (data : TData[], columns : ColumnDef<TData , any>[], pageSizeInicial : number = 10) => {
    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: pageSizeInicial,
    })

        const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel<TData>(),
        getPaginationRowModel: getPaginationRowModel<TData>(),
        onPaginationChange: setPagination,
        state: {
            pagination, 
        },
        autoResetPageIndex: false,
        autoResetAll: false
    })

    return {
        table,
        pagination,
        setPagination,
    }
}