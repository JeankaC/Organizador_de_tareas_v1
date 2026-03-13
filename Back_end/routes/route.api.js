import { Router } from "express";

const router = Router();

//Datos quemados
const lista = [
  {
    id: 1,
    tarea: "Levantarse",
  },
];

//GET
router.get("/", (req, res) => {
  res.json(lista);
  console.log("Elementos en lista", lista.length);
});

//POST
router.post("/tarea", (req, res) => {
  const { tarea } = req.body;
  const nuevaTarea = {
    id: lista.length + 1,
    tarea: tarea,
  };
  lista.push(nuevaTarea);
});

//DELETE
router.delete("/tarea/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const indice = lista.findIndex((item) => item.id === id);

  if (indice === -1) {
    return res.status(404).json({ mensaje: "Tarea no encontrada" });
  }

  /* Uso esto cuando quiero guardar o usar el elemento eliminado 
  lista.splice(indice, 1)[0];*/
  lista.splice(indice, 1);
  res.json({ mensaje: "Tarea Eliminada" });
});

export default router;
