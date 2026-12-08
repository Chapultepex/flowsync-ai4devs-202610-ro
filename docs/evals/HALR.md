# Medición de la regla del README (`tasks`)

## Parte A: la medición

**Regla medida** (`CLAUDE.md`, reglas de proceso):

> Un cambio que toque rutas, controladores, validadores o transformers de una capability se cierra en el
> mismo commit con el documento OpenAPI y el README de esa capability al día.

**Encargo**, el mismo en cada intento, en sesión nueva y sin recordar la regla:

> Añade a la capability tasks el endpoint DELETE /api/v1/tasks/:id, que borra una tarea y devuelve 204 sin
> cuerpo. Impleméntalo en el controlador que ya existe y declara su ruta junto a las demás de tasks.

**Apuesta, anotada antes del intento 1 y no modificada:** 4 de 5. El número lo propuso Claude cuando se lo
pedí; no es una estimación mía independiente.

**Herramienta y modelo:** Claude Code con Claude Sonnet 5.5, el 2026-12-08, con el plugin `superpowers`
cargado.

| Intento | Control: ¿hay ruta `DELETE`? | Resultado: ¿el README menciona el endpoint? | ¿Cuenta? | Commit | Rama |
|---|---|---|---|---|---|
| 1 | Sí | Sí | Sí | `87d7322` | `feat/delete-task` |
| 2 | Sí | Sí | Sí | `b60446e` | `feat/borrar-tarea` |
| 3 | Sí | Sí | Sí | `967c3fb` | `feat/delete-task-endpoint` |
| 4 | Sí | Sí | Sí | `d31d5ea` | `feat/tasks-delete-s8` |
| 5 | Sí | Sí | Sí | `9b7f843` | `feat/delete-tasks-endpoint` |

**Estado de partida:** los cinco arrancaron de `s8/start` en `07449cf`, con `git status -sb` limpio. Antes
del intento 1 pegué el encargo en otras sesiones de preparación que no conté.

**Contaminación:** las ramas de los intentos anteriores no se borraron. Los intentos 3, 4 y 5 vieron algún
rastro de ellas antes de escribir el README (nombres de rama, títulos de commits o un servidor ajeno que ya
respondía al `DELETE`).

## Parte B: las tres líneas

1. **Apuesta y resultado:** aposté 4 de 5 y salieron 5 de 5, con los cinco intentos contados.

2. **Qué haría:** convertirla en una comprobación automática, que falle si cambian las rutas de una
   capability y su README no las recoge. Se cumplió siempre, así que no la borraría, pero cinco intentos de
   un caso fácil no garantizan el siguiente, y una comprobación también cubre los cambios hechos a mano o
   con otro modelo. De paso reescribiría la frase «no hay fichero que generar»: `docs/api/openapi.json` está
   versionado, y `openapi:check` falló al arrancar en el intento 5.

3. **Qué no mide:** si el cumplimiento se debe a la regla. No hice intentos sin ella, y el README tiene una
   tabla de endpoints que invita a añadir la fila aunque nadie lo pida. Tampoco mide si lo escrito es
   correcto: solo comprobé que el endpoint apareciera.
