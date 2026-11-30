/**
 * Controller de drones: traduce HTTP ↔ casos de uso. No tiene reglas de negocio ni validaciones.
 * Recibe los casos de uso ya construidos (los provee la capa de ruteo vía factories).
 */
import AppError from "../errors/AppError.js";

export function makeDronesController({ reportarUbicacion, listarDrones }) {
  return {
    // POST /drones → 201 si es un dron nuevo, 200 si actualiza uno existente, 400 si es inválido
    crear(req, res, next) {
      try {
        const { creado, alerta } = reportarUbicacion.ejecutar(req.body);
        res.status(creado ? 201 : 200).json({ guardado: true, alerta });
      } catch (err) {
        if (err instanceof AppError && err.code === "VALIDACION") {
          return res.status(400).json({ guardado: false });
        }
        next(err); // cualquier otro error lo resuelve el errorHandler central
      }
    },

    // GET /drones → 200
    listar(req, res) {
      res.status(200).json(listarDrones.ejecutar());
    },
  };
}
