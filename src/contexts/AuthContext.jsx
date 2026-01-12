import { createContext, useState } from "react";


export const AuthContext = createContext()

export function AuthContextProvider( {children} ){
    const [nombre,setNombre] = useState("")
    const [pass, setPass] = useState("")

    function registrarUser(nom , password){
        setNombre(nom)
        setPass(password)
    }

    function validarUser(nom, password){
        if (nom === nombre){
            if(password === pass){
                alert("iniciado sesion correctamente")
            }
        }
    }

    function cerrarSesion(){
        setNombre("")
        setPass("")
    }

    return (
        <AuthContext.Provider value={{registrarUser, validarUser, cerrarSesion}} >
            {children}
        </AuthContext.Provider>
    )

}