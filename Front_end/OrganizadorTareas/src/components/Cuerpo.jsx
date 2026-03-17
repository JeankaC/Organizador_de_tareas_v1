import axios from "axios";
import "./Cuerpo.css";
import { useState } from "react";

function Cuerpo() {
  const [tarea, setTarea] = useState("");
  const [lectura, setLectura] = useState([]);

  // LEER TAREAS
  const cargarTareas = async () => {
    try {
      const respuesta = await axios.get("http://localhost:5002/");
      setLectura(respuesta.data);
    } catch (error) {
      console.error("Error al cargar tareas:", error);
    }
  };

  // GUARDAR TAREAS
  const addPost = async () => {
    try {
      await axios.post("http://localhost:5002/tarea", {
        tarea: tarea,
      });

      await cargarTareas();

      setTarea("");

      alert("Tarea guardada");
    } catch (error) {
      console.error("Error al guardar:", error);
    }
  };

  //BORRAR TAREAS
  const deletePost = async (id) => {
    try {
      await axios.delete(`http://localhost:5002/tarea/${id}`);
      setLectura(lectura.filter((lecturas) => lecturas.id !== id));
      console.log(`Módulo con ${id} borrado exitosamente`);
    } catch (error) {
      console.error("Error deleting item:", err);
    }
  };

  return (
    <div className="Cuerpo">
      <div className="ingreso_datos">
        <h2>Tarea</h2>

        <input
          type="text"
          value={tarea}
          onChange={(e) => setTarea(e.target.value)}
          placeholder="Ingrese su tarea"
        />

        <button onClick={addPost}>Guardar</button>
      </div>

      <div className="lectura_datos">
        <ul>
          {lectura.map((item) => (
            <li key={item.id}>
              {item.tarea}{" "}
              <button onClick={() => deletePost(item.id)}>Borrar</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Cuerpo;
