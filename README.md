# TP2 – Final

Base del proyecto para el final de Taller de Programación 2 (API REST con Node.js + Express). La consigna todavía no está definida: ver `docs/CONSIGNA.md` cuando esté.

## Puesta en marcha

```bash
npm install
cp .env.example .env
npm run dev
```

Probar: `GET http://localhost:3000/health` (o con `requests.http`).

## Estructura

| Carpeta | Para qué |
|---|---|
| `config/` | Variables de entorno y valores por defecto |
| `container/` | Composition root: crea DAOs, controllers y router (inyección manual) |
| `routes/` | Un router por recurso |
| `controllers/` | Manejo de req/res, llama a services/DAO |
| `services/` | Casos de uso / reglas de negocio |
| `dao/memory/` | Persistencia en memoria (+ seed) |
| `dao/sequelize/` | Persistencia con Sequelize (SQLite) |
| `schemas/` | Validación con Zod |
| `middlewares/` | logger, notFound, errorHandler, validate (y auth JWT cuando se necesite) |
| `errors/` | `AppError` |
| `events/` | EventEmitter para desacoplar efectos secundarios |
| `docs/` | Consigna, decisiones, contexto del equipo |

## Flujo de ramas

- `main`: estable, sin errores.
- `develop`: integración. Todos hacen merge acá.
- `feature/*`: una por funcionalidad, creada desde `develop`.

```bash
git checkout develop && git pull
git checkout -b feature/<nombre>
# trabajar, probar, commitear
git push -u origin feature/<nombre>
```

Merge a develop:

```bash
git checkout develop
git merge --no-ff feature/<nombre> -m "Merge feature/<nombre> into develop"
git push
```

Avisar cada dependencia nueva instalada con npm.
