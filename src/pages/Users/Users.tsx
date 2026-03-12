import { GridColDef } from "@mui/x-data-grid";
import DataTable from "../../components/DataTable/DataTable"
import "./Users.scss"
// import { userRows } from "../../data";
import { useState } from "react";
import Add from "../../components/Add/Add";
import { useQuery } from "@tanstack/react-query";

const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 90 },
    {
      field: "img",
      headerName: "Avatar",
      width: 100,
      renderCell: (params) => {
        return <div className="avatar"><img src={params.row.img || "/noavatar.png"} alt="" /></div>;
      },
    },
    {
      field: "firstName",
      type: "string",
      headerName: "First name",
      width: 150,
    },
    {
      field: "lastName",
      type: "string",
      headerName: "Last name",
      width: 150,
    },
    {
      field: "email",
      type: "string",
      headerName: "Email",
      width: 200,
    },
    {
      field: "phone",
      type: "string",
      headerName: "Phone",
      width: 200,
    },
    {
      field: "createdAt",
      headerName: "Created At",
      width: 200,
      type: "string",
    },
    {
      field: "verified",
      headerName: "Verified",
      width: 150,
      type: "boolean",
    },
  ];


const Users = () => {

    const [isOpen, setIsOpen] = useState(false);

    const {isLoading, data} = useQuery({
        queryKey: ["allusers"],
        queryFn: () => fetch("http://localhost:8800/api/users").then(res => res.json())
    })

    return(
        <div className="users">
            <div className="info">
                <h1>Users</h1>
                <button onClick={() => setIsOpen(true)}>Add New User</button>
            </div>

            {isLoading ? "Loading..." : <DataTable slug="users" columns={columns} rows={data}/>}
            {isOpen && <Add slug="user" columns={columns} setIsOpen={setIsOpen} />}
        </div>
    )
}

export default Users