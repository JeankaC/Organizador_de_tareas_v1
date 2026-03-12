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

export default router;
