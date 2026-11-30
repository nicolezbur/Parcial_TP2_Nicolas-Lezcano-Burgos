/**
 * Modelo Dron. La validación de datos es una regla de negocio, por eso vive acá:
 * no se puede construir un Dron inválido, sin importar por dónde llegue el dato.
 *
 * - id: 6 caracteres alfanuméricos
 * - latitud y longitud: numéricas
 * - altura: numérica, mayor o igual a 0
 */
import AppError from "../errors/AppError.js";

const ID_REGEX = /^[A-Za-z0-9]{6}$/;

const esNumero = (valor) => typeof valor === "number" && Number.isFinite(valor);

export default class Drone {
  constructor({ id, latitud, longitud, altura, fechaActualizacion }) {
    this.id = id;
    this.latitud = latitud;
    this.longitud = longitud;
    this.altura = altura;
    this.fechaActualizacion = fechaActualizacion;
  }

  /** Valida el reporte y devuelve un Drone con la fecha de actualización actual. */
  static crear(datos) {
    const { id, latitud, longitud, altura } =
      datos !== null && typeof datos === "object" ? datos : {};
    const errores = [];

    if (typeof id !== "string" || !ID_REGEX.test(id)) {
      errores.push({ campo: "id", mensaje: "Debe tener 6 caracteres alfanuméricos" });
    }
    if (!esNumero(latitud)) {
      errores.push({ campo: "latitud", mensaje: "Debe ser numérica" });
    }
    if (!esNumero(longitud)) {
      errores.push({ campo: "longitud", mensaje: "Debe ser numérica" });
    }
    if (!esNumero(altura) || altura < 0) {
      errores.push({ campo: "altura", mensaje: "Debe ser numérica y mayor o igual a 0" });
    }

    if (errores.length > 0) {
      throw new AppError("VALIDACION", "Datos del dron inválidos", 400, errores);
    }

    return new Drone({ id, latitud, longitud, altura, fechaActualizacion: new Date() });
  }

  toJSON() {
    return {
      id: this.id,
      latitud: this.latitud,
      longitud: this.longitud,
      altura: this.altura,
      fechaActualizacion: this.fechaActualizacion.toISOString(),
    };
  }
}
