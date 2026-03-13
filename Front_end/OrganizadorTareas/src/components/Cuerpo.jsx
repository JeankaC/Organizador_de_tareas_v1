import { useState } from "react";
import "./Cuerpo.css";
import axios from "axios";

function Cuerpo() {
  const [guardarDatos, setGuardarDatos] = useState("");
  const [obtenerDatos, setObtenerDatos] = useState([]);

  //LEER TAREAS
  const addGet = async () => {
    const respuesta = await axios.get("http://localhost:5002");
    setObtenerDatos(respuesta.data);
  };

  //GUARDAR TAREAS
  const addPost = async () => {
    const respuesta = await axios.post("http://localhost:5002/tarea", {
      tarea: guardarDatos,
    });
    await addGet(); //Actualiza la lista
    alert("Datos Guardados");
  };
  return (
    <div className="cuerpo">
      <div className="ingreso_datos">
        <h2>Nueva Tarea</h2>
        <input
          type="text"
          value={guardarDatos}
          onChange={(e) => setGuardarDatos(e.target.value)}
        />
        <button onClick={addPost}>Guardar</button>
      </div>
      <div className="lectura_datos">
        <ul>
          <li>wqer</li>
        </ul>
      </div>
    </div>
  );
}

export default Cuerpo;
