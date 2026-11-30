# TP2 – Final: monitoreo de drones y zonas restringidas

Backend REST (Node.js + Express, MVC en capas). Persistencia en memoria RAM, sin base de datos.

## Puesta en marcha

```bash
npm install
npm run dev
```

Probar con `requests.http`.

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/drones` | Reporta ubicación de un dron; responde `{ guardado, alerta }` |
| GET | `/drones` | Lista drones con última posición, altura y fecha de actualización |

## Estructura y dependencias entre capas

```
routes → controllers → useCases → models
   │                      │
   └→ factories ──→ dao (implementaciones en memoria)
```

| Carpeta | Rol |
|---|---|
| `routes/` | Define rutas y obtiene los casos de uso desde las factories |
| `controllers/` | Traduce HTTP ↔ casos de uso (status codes), sin reglas de negocio |
| `useCases/` | Reglas de negocio (reportar ubicación, detectar alerta, listar). Reciben los DAOs por constructor |
| `models/` | Entidades (`Drone`, `ZonaRestringida`), validación de datos y fórmula Haversine |
| `dao/memory/` | Persistencia en RAM; las zonas hardcodeadas viven acá |
| `factories/` | Único lugar que conoce las implementaciones concretas; arma DAOs y casos de uso |
| `middlewares/`, `errors/` | logger, notFound, errorHandler central, `AppError` |

Las capas internas (`useCases`, `models`) no importan DAOs concretos ni Express.

## Flujo de ramas

`main` (estable) · `develop` (integración) · `feature/*` (desde `develop`, merge con `--no-ff`).

# SOS UN GRAN PROFE OSVALDO, MAS ALLA DE LA NOTA FUE UN GUSTO TENERTE DE PROFE!!
