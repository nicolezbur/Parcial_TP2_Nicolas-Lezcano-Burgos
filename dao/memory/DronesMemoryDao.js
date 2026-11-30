/**
 * DAO en memoria (RAM del servidor) de drones.
 * Guarda solo el último reporte de cada dron (clave: id): guardar con un id existente
 * reemplaza su posición, altura y fecha de actualización.
 */
export default class DronesMemoryDao {
  constructor() {
    this.drones = new Map();
  }

  guardar(drone) {
    this.drones.set(drone.id, drone);
    return drone;
  }

  obtenerPorId(id) {
    return this.drones.get(id);
  }

  listar() {
    return [...this.drones.values()];
  }
}
