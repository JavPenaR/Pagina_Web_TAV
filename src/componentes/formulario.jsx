import { useState } from "react";

function Formulario() {
    const [nombre, setNombre] = useState('');

    function enviarAlerta(event){
        event.preventDefault()
        alert(nombre)
        setNombre("")
    }

    return (
        <form>
            <label>
                Nombre:
                <input type="text" name="nombre" value={nombre} onChange={(e) => setNombre(e.target.value) } />
            </label>
            <button type="submit" onClick={enviarAlerta}>Enviar</button>
        </form>
    )
}

export default Formulario;