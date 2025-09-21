import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

export const Users = () => {
    const [users, setUsers] = useState([])
    useEffect(() => {
        axios
        .get("http://localhost:4000/users")
        .then(res => setUsers(res.data))
    },[])
    return <div>
        {
            users.map(user => <div key = {user.id} > 
                   <p> {user.name} </p>
                   <p> {user.age} </p>
                   <Link to={"/users/"+user.id} > details </Link>
            </div>)
        }
    </div>
}