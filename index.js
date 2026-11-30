/**
 * Punto de entrada: crea la app Express, registra los middlewares globales,
 * monta las rutas y levanta el servidor.
 * El ORDEN de los app.use es el orden en que corren.
 */
import express from "express";
import config from "./config/config.js";
import { crearDronesRouter } from "./routes/dronesRoutes.js";
import logger from "./middlewares/logger.js";
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();

app.use(logger); // 1º: loguea todo, incluso lo que después da error
app.use(express.json()); // 2º: parsea el body antes de que lo usen las rutas

app.use("/drones", crearDronesRouter()); // 3º: rutas

app.use(notFound); // 4º: si nada matcheó → AppError 404
app.use(errorHandler); // 5º: SIEMPRE el último, responde todos los errores

app.listen(config.port, () => {
  console.log(`Servidor en http://localhost:${config.port}`);
});
