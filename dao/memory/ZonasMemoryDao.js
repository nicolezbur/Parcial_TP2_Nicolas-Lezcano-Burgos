/**
 * DAO en memoria de zonas restringidas (solo lectura).
 * El listado fijo (hardcodeado) del enunciado vive acá, en la capa de datos.
 */
import ZonaRestringida from "../../models/ZonaRestringida.js";

const ZONAS = [
  { idZona: "Z01", nombre: "Helipuerto", latitud: -34.6037, longitud: -58.3816, alturaMaxima: 150 },
  { idZona: "Z02", nombre: "Hospital", latitud: -34.606, longitud: -58.385, alturaMaxima: 100 },
  { idZona: "Z03", nombre: "Central eléctrica", latitud: -34.6095, longitud: -58.392, alturaMaxima: 120 },
  { idZona: "Z04", nombre: "Predio de seguridad", latitud: -34.5982, longitud: -58.3731, alturaMaxima: 80 },
];

export default class ZonasMemoryDao {
  constructor() {
    this.zonas = ZONAS.map((z) => new ZonaRestringida(z));
  }

  listar() {
    return [...this.zonas];
  }
}
