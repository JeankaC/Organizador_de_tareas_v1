import express, { json } from "express";
import cors from "cors";
import "dotenv/config";
import router from "./routes/route.api.js";

//Puertos
const PORT = process.env.PORT || 5000;

const app = express();
app.use(express.json());
app.use(cors());

app.use("/", router);

app.listen(PORT, () => {
  console.log(`El servidor está conectado en el puerto ${PORT}`);
});
