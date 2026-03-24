import React, {useState, useContext} from 'react'
import { GlobalContext } from '../context/GlobalState'

const AddForm = () => {

    // definimos estados locales para los inputs
    const [descripcion, setDescripcion] = useState("")
    const [importe, setImporte] = useState(0)
    
    // del contexto global traemos la accion global addMovimiento
    const {addMovimiento} = useContext(GlobalContext)

    // submit
    const onSubmit = (e) => {
        e.preventDefault()

        const nuevoMovimiento = {
            descripcion,
            importe: +importe
        }

        addMovimiento(nuevoMovimiento)
        setDescripcion('')
        setImporte(0)
    }

  return (
    <>
        <h3>Agregar movimiento</h3>
        <form onSubmit={onSubmit}>
            <div className="form-control">
                <label htmlFor="descripcion">Descripcion:</label>
                <input type="text" id='descripcion' value={descripcion} placeholder='Teclea la descripción' onChange={(e) => setDescripcion(e.target.value)}/>
            </div>
            <div className="form-control">
                <label htmlFor="importe">Importe:</label>
                <input type="number" id='importe' value={importe} placeholder='Teclea el importe' onChange={(e) => setImporte(e.target.value)}/>
            </div>
            <button className="btn">Agregar movimiento</button>
        </form>
    </>
  )
}

export default AddForm