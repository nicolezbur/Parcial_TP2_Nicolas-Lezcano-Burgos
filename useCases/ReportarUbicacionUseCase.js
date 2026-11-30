/**
 * Caso de uso: recibir un reporte de ubicación de un dron.
 *  1. Valida y construye el Drone (el modelo lanza AppError VALIDACION si es inválido;
 *     en ese caso no se toca nada).
 *  2. Lo guarda (alta o actualización).
 *  3. Compara su posición y altura contra todas las zonas y devuelve la alerta de la más cercana.
 *
 * No importa ningún DAO concreto: recibe por constructor objetos que cumplan el "puerto"
 *   dronesDao: { guardar(drone), obtenerPorId(id) }
 *   zonasDao:  { listar() }
 */
import Drone from "../models/Drone.js";
import { distanciaGPS } from "../models/distanciaGPS.js";

const DISTANCIA_MAXIMA_M = 120;

export default class ReportarUbicacionUseCase {
  constructor(dronesDao, zonasDao) {
    this.dronesDao = dronesDao;
    this.zonasDao = zonasDao;
  }

  ejecutar(datos) {
    const drone = Drone.crear(datos);

    const creado = this.dronesDao.obtenerPorId(drone.id) === undefined;
    this.dronesDao.guardar(drone);

    const alerta = this.#detectarAlerta(drone);
    return { creado, alerta };
  }

  /** Alerta si distancia < 120 m y altura del dron < alturaMaxima. Gana la zona más cercana. */
  #detectarAlerta(drone) {
    let masCercana = null;

    for (const zona of this.zonasDao.listar()) {
      const distancia = distanciaGPS(drone.latitud, drone.longitud, zona.latitud, zona.longitud);
      const hayAlerta = distancia < DISTANCIA_MAXIMA_M && drone.altura < zona.alturaMaxima;

      if (hayAlerta && (masCercana === null || distancia < masCercana.distanciaGPS)) {
        masCercana = {
          idZona: zona.idZona,
          nombre: zona.nombre,
          distanciaGPS: distancia,
          altura: drone.altura,
        };
      }
    }

    return masCercana; // null si no hay alerta
  }
}
