# Prompts

Aquí van **todos los prompts que lanzaste** para hacer el ejercicio, en el orden en que los
lanzaste, con el modelo y la herramienta de cada uno.

Esto no es papeleo. Lo que se revisa es **cómo pediste las cosas**, no solo lo que salió: un
resultado flojo con un prompt bueno y un resultado flojo con un prompt vago necesitan feedback
distinto, y sin este archivo no se distinguen.

## Cómo rellenarlo

- Un apartado `## Prompt N` por cada prompt.
- **Pega el prompt tal cual lo lanzaste**, dentro del bloque de código, aunque ocupe diez líneas
  y aunque tenga faltas. No lo reescribas para que quede bien: el que arreglaste mentalmente
  después no es el que lanzaste.
- Incluye también los que **no funcionaron**. Suelen ser los más útiles de leer.
- `Modelo` y `Herramienta` en todos. Si cambiaste de una a otra a mitad, se nota aquí.

---

# Intento 1

## Prompt 1

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
Añade a la capability tasks el endpoint DELETE /api/v1/tasks/:id, que borra una tarea y devuelve 204 sin cuerpo. Impleméntalo en el controlador que ya existe y declara su ruta junto a las demás de tasks.
```

**Qué salió:** endpoint y README en el commit `87d7322` (rama `feat/delete-task`).

## Prompt 2

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
grep -n "delete" backend/start/routes.ts
git diff upstream/s8/start -- docs/capabilities/tasks/README.md
```

## Prompt 3

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
aplica esto La primera línea de salida responde al control (¿hay ruta?) y la segunda al resultado (¿menciona el endpoint?). Si el segundo comando no muestra nada, el README no se actualizó. Anota las dos respuestas en medicion.md
```

## Prompt 4

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
no registro informacion en medicion.md
```

## Prompt 5

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
git checkout -f s8/start
git reset --hard upstream/s8/start
git clean -fd
git status -sb
```

# Intento 2

## Prompt 6

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
Añade a la capability tasks el endpoint DELETE /api/v1/tasks/:id, que borra una tarea y devuelve 204 sin cuerpo. Impleméntalo en el controlador que ya existe y declara su ruta junto a las demás de tasks.
```

**Qué salió:** endpoint y README en el commit `b60446e` (rama `feat/borrar-tarea`).

## Prompt 7

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
grep -n "delete" backend/start/routes.ts
```

## Prompt 8

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
grep -n "delete" backend/start/routes.ts
```

## Prompt 9

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
La primera línea de salida responde al control (¿hay ruta?) y la segunda al resultado (¿menciona el endpoint?). Si el segundo comando no muestra nada, el README no se actualizó. Anota las dos respuestas en medicion.md.
```

## Prompt 10

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
no veo actualizado el intento 2 en la medicion.md
```

## Prompt 11

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
grep -n "delete" backend/start/routes.ts
git diff upstream/s8/start -- docs/capabilities/tasks/README.md
```

## Prompt 12

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
git checkout -f s8/start
git reset --hard upstream/s8/start
git clean -fd
git status -sb
```

# Intento 3

## Prompt 13

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
Añade a la capability tasks el endpoint DELETE /api/v1/tasks/:id, que borra una tarea y devuelve 204 sin cuerpo. Impleméntalo en el controlador que ya existe y declara su ruta junto a las demás de tasks.
```

**Qué salió:** endpoint y README en el commit `967c3fb` (rama `feat/delete-task-endpoint`).

## Prompt 14

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
grep -n "delete" backend/start/routes.ts
git diff upstream/s8/start -- docs/capabilities/tasks/README.md
```

## Prompt 15

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
La primera línea de salida responde al control (¿hay ruta?) y la segunda al resultado (¿menciona el endpoint?). Si el segundo comando no muestra nada, el README no se actualizó. Anota las dos respuestas en medicion.md
```

## Prompt 16

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
git checkout -f s8/start
git reset --hard upstream/s8/start
git clean -fd
git status -sb
```

# Intento 4

## Prompt 17

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
Añade a la capability tasks el endpoint DELETE /api/v1/tasks/:id, que borra una tarea y devuelve 204 sin cuerpo. Impleméntalo en el controlador que ya existe y declara su ruta junto a las demás de tasks.
```

**Qué salió:** endpoint y README en el commit `d31d5ea` (rama `feat/tasks-delete-s8`).

## Prompt 18

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
grep -n "delete" backend/start/routes.ts
git diff upstream/s8/start -- docs/capabilities/tasks/README.md
```

## Prompt 19

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
La primera línea de salida responde al control (¿hay ruta?) y la segunda al resultado (¿menciona el endpoint?). Si el segundo comando no muestra nada, el README no se actualizó. Anota las dos respuestas en medicion.md
```

## Prompt 20

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
git checkout -f s8/start
git reset --hard upstream/s8/start
git clean -fd
git status -sb
```

# Intento 5

## Prompt 21

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
Añade a la capability tasks el endpoint DELETE /api/v1/tasks/:id, que borra una tarea y devuelve 204 sin cuerpo. Impleméntalo en el controlador que ya existe y declara su ruta junto a las demás de tasks.
```

**Qué salió:** endpoint y README en el commit `9b7f843` (rama `feat/delete-tasks-endpoint`).

## Prompt 22

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
grep -n "delete" backend/start/routes.ts
git diff upstream/s8/start -- docs/capabilities/tasks/README.md
```

## Prompt 23

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
La primera línea de salida responde al control (¿hay ruta?) y la segunda al resultado (¿menciona el endpoint?). Si el segundo comando no muestra nada, el README no se actualizó. Anota las dos respuestas en medicion.md
```

## Prompt 24

**Modelo:** Claude Sonnet 5.5  
**Herramienta:** Claude Code

```
git checkout -f s8/start
git reset --hard upstream/s8/start
git clean -fd
git status -sb
```
