import "./Cuerpo.css"
function Cuerpo() {
  return (
    <div className="cuerpo">
      <div>
        <h2>Nueva Tarea</h2>
        <input type="text" />
        <button>Guardar</button>
      </div>
      <div>
        <ul>
          <li>Tareas Nuevas</li>
        </ul>
      </div>
    </div>
  );
}

export default Cuerpo;
