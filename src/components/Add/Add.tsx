import { GridColDef } from "@mui/x-data-grid"
import "./Add.scss"
import { useMutation, useQueryClient } from "@tanstack/react-query";

type Props = {
    slug: string,
    columns: GridColDef[],
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>,
}

const Add = (props: Props) => {

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: () => fetch(`http://localhost:8800/api/${props.slug}s`, {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: 111,
                img: "",
                lastName: "Hello",
                firstName: "Test",
                email: "test",
                phone: "123",
                createdAt: "01.01.2026",
                verified: true
            })
        }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [`all${props.slug}s`] });
        }
    })

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); 
        mutation.mutate();
        props.setIsOpen(false);
    }

    return(
        <div className="add">
            <div className="modal">
                <span className="close" onClick={() => props.setIsOpen(false)}>X</span>
                <h1>Add new {props.slug}</h1>

                <form onSubmit={handleSubmit}>
                    {props.columns
                        .filter(item => item.field !== "id" && item.field !== "img")
                        .map(column => (
                        <div className="item">
                            <label htmlFor="">{column.headerName}</label>
                            <input type={column.type} placeholder={column.field} />
                        </div>
                    ))}

                    <button>send</button>
                </form>
            </div>
        </div>
    )
}

export default Add

