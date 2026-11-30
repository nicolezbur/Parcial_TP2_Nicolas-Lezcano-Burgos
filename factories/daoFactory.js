/**
 * Factory de DAOs. Es el único lugar que conoce las implementaciones concretas
 * de persistencia (hoy: memoria RAM). Devuelve siempre la misma instancia, porque
 * en memoria los datos viven dentro del objeto y deben compartirse entre casos de uso.
 */
import DronesMemoryDao from "../dao/memory/DronesMemoryDao.js";
import ZonasMemoryDao from "../dao/memory/ZonasMemoryDao.js";

let dronesDao;
let zonasDao;

export function obtenerDronesDao() {
  dronesDao ??= new DronesMemoryDao();
  return dronesDao;
}

export function obtenerZonasDao() {
  zonasDao ??= new ZonasMemoryDao();
  return zonasDao;
}
