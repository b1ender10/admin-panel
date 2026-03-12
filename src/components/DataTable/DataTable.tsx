import "./DataTable.scss"
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import { Link } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { GridToolbar } from "@mui/x-data-grid/internals";

const paginationModel = { page: 0, pageSize: 10 };

type Props = {
    columns: GridColDef[],
    rows: object[],
    slug: string,
}

const DataTable = (props: Props) => {

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: (id: number) => fetch(`http://localhost:8800/api/${props.slug}/${id}`, {method: "DELETE"}),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [`all${props.slug}`] });
        }
    })

    const handleDelete = (id: number) => {
          mutation.mutate(id);
    }

    const actionColumn: GridColDef = {
        field: "action",
        headerName: "Action",
        width: 200,
        renderCell: (params) => (
            <div className="action">
                <Link to={`/${props.slug}/${params.row.id}`}>
                    <img src="view.svg" alt="" />
                </Link>
                <div className="delete" onClick={() => handleDelete(params.row.id)}>
                    <img src="delete.svg" alt="" />
                </div>
            </div>
        )
    }

    return(
        <div className="dataTable">
            <Paper sx={{ width: '100%' }}>
                <DataGrid
                    className="dataGrid"
                    rows={props.rows}
                    columns={[...props.columns, actionColumn]}
                    initialState={{ pagination: { paginationModel } }}
                    slots={{toolbar: GridToolbar}}
                    showToolbar
                    slotProps={{
                        toolbar: {
                            showQuickFilter: true,
                            quickFilterProps: {debounceMs: 500}
                        }
                    }}
                    pageSizeOptions={[5, 10]}
                    checkboxSelection
                    disableRowSelectionOnClick
                    disableColumnFilter
                    disableDensitySelector 
                    disableColumnSelector
                    sx={{ border: 0 }}
                />
            </Paper>
        </div>
    )
}

export default DataTable

