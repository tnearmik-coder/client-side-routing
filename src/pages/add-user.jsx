import axios from "axios"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"

export const AddUser = () => {
    const { register, handleSubmit, formState: {errors}} = useForm()
    const navigate = useNavigate()

    const onSubmit = (data) => {
        axios
        .post("http://localhost:4000/users",data)
        .then(() => {
            navigate("/")
        })
    }
    return <div>
        <h1> Add user </h1>
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <label > name </label>
                <input {...register("name", {required: "Name is required"})}
                />
                {errors.name && <p style={{color:"red"}}> {errors.name.message}</p>}
            </div>
            <div>
                <label > age </label>
                <input {...register("age", {required: "Age is required"})}
                />
                {errors.age && <p style={{color:"red"}}> {errors.age.message}</p>}
            </div>
            <button> save </button>
        </form>
    </div>
}