/**
 * Composition root: arma las dependencias de la app.
 * Según PERSISTENCE_TYPE elige qué DAO inyectar, y devuelve el router principal.
 *
 * Para cada recurso nuevo (ej: "productos"):
 *   1. dao/memory/ProductosMemoryDao.js (+ dao/sequelize/ProductosSequelizeDao.js)
 *   2. controllers/productosController.js  (makeProductosController(dao))
 *   3. routes/productosRoutes.js           (crearProductosRouter(controller))
 *   4. schemas/productoSchema.js           (Zod)
 *   5. registrarlo acá abajo.
 */
import { Router } from "express";
import config from "../config/config.js";

function crearDaos(tipo) {
  if (tipo === "memory") {
    return {
      // ej: productosDao: new ProductosMemoryDao(productosSeed),
    };
  }
  if (tipo === "sequelize") {
    throw new Error("Persistencia sequelize todavía no implementada");
  }
  throw new Error(`PERSISTENCE_TYPE inválido: ${tipo}`);
}

export function crearContainer() {
  const daos = crearDaos(config.persistenceType);

  const controllers = {
    // ej: productos: makeProductosController(daos.productosDao),
  };

  const router = Router();
  // ej: router.use("/productos", crearProductosRouter(controllers.productos));

  return { daos, controllers, router };
}
