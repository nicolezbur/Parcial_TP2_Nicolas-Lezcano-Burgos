/**
 * Factory de casos de uso de drones. La capa de ruteo pide los casos de uso acá,
 * sin conocer qué DAOs usan por dentro (inyección de dependencias manual).
 */
import ReportarUbicacionUseCase from "../useCases/ReportarUbicacionUseCase.js";
import ListarDronesUseCase from "../useCases/ListarDronesUseCase.js";
import { obtenerDronesDao, obtenerZonasDao } from "./daoFactory.js";

export function crearReportarUbicacionUseCase() {
  return new ReportarUbicacionUseCase(obtenerDronesDao(), obtenerZonasDao());
}

export function crearListarDronesUseCase() {
  return new ListarDronesUseCase(obtenerDronesDao());
}
