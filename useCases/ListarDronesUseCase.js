/**
 * Caso de uso: listar todos los drones con su última posición, altura y fecha de actualización.
 * Recibe el DAO por constructor (no conoce la implementación concreta).
 */
export default class ListarDronesUseCase {
  constructor(dronesDao) {
    this.dronesDao = dronesDao;
  }

  ejecutar() {
    return this.dronesDao.listar();
  }
}
