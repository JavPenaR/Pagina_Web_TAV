import { useContext, useState } from "react"
import { AuthContext } from "../contexts/AuthContext"


export function Inicio(){

    const { validarUser } = useContext(AuthContext)
    const [ nombre, setNombre] = useState("")
    const [ pass, setPass ] = useState("")


    return (
        <form onSubmit={validarUser(nombre,pass)}>
            
            <input type="text" placeholder="Ingrese su nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <input type="password" placeholder="Ingrese su contraseña" value={pass} onChange={(e) => setPass(e.target.value)} />

            <button type="submit" >Inicie Sesion</button>

        </form>


    )


}