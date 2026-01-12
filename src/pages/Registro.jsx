import { useContext, useState } from "react"
import { AuthContext } from "../contexts/AuthContext"


export function Registro(){

    const { registrarUser } = useContext(AuthContext)
    const [ nombre, setNombre] = useState("")
    const [ pass, setPass ] = useState("")
    const [pass2, setPass2] = useState("")

    function validador(){
        if(pass === pass2){
            registrarUser(nombre,pass)
            alert("Registrados correctamente")
        }
        else{
            alert("las contraseñas no son iguales")
        }
    }


    return (
        <form onSubmit={validador}>
            
            <input type="text" placeholder="Ingrese su nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <input type="password" placeholder="Ingrese una contraseña segura" value={pass} onChange={(e) => setPass(e.target.value)}/>
            <input type="password" placeholder="Ingrese nuevamente la contraseña" value={pass2} onChange={(e) => setPass2(e.target.value)}/>

            <button type="submit" >Registrarse</button>

        </form>



    )
}