/**
 * Router de drones. Obtiene los casos de uso desde las factories
 * y se los inyecta al controller.
 */
import { Router } from "express";
import { makeDronesController } from "../controllers/dronesController.js";
import {
  crearReportarUbicacionUseCase,
  crearListarDronesUseCase,
} from "../factories/dronesUseCasesFactory.js";

export function crearDronesRouter() {
  const controller = makeDronesController({
    reportarUbicacion: crearReportarUbicacionUseCase(),
    listarDrones: crearListarDronesUseCase(),
  });

  const router = Router();
  router.post("/", controller.crear);
  router.get("/", controller.listar);
  return router;
}
