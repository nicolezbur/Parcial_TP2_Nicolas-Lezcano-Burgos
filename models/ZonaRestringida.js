/**
 * Modelo ZonaRestringida. alturaMaxima en metros.
 */
export default class ZonaRestringida {
  constructor({ idZona, nombre, latitud, longitud, alturaMaxima }) {
    this.idZona = idZona;
    this.nombre = nombre;
    this.latitud = latitud;
    this.longitud = longitud;
    this.alturaMaxima = alturaMaxima;
  }
}
