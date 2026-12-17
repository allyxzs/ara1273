# ARA 1273 · Asistente de Reclutamiento

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo de ARA 1273](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1273" width="96">

**El lado repetitivo del reclutamiento, organizado en una cola de borradores: local, privado y nunca enviado por ti.**

ARA 1273 (familia 12xx, Trabalho, Negócios & Produção) automatiza las
tareas repetitivas del reclutamiento. Describes a los candidatos —
nombre, puesto, etapa, puntuación, días esperando, documentos
completos — y reglas transparentes crean una **cola de automatización
priorizada**: agendar la siguiente entrevista, pedir los documentos
faltantes, hacer seguimiento a quien espera demasiado y redactar una
respuesta respetuosa. Cada acción en cola incluye un borrador listo
para revisar y una estimación de los minutos ahorrados. **Nada se
envía**: sin correo, sin invitación de calendario, sin decisión de
contratación. Una persona revisa, edita y decide.

## Qué hace

- **Agendar entrevista** — puntuación ≥ 75 con documentos completos en
  `applied`/`screening`, o puntuación ≥ 85 en `interview` (siguiente etapa/final).
- **Pedir documentos** — documentos incompletos para la etapa actual
  (urgente en `final`/`offer` cuando la espera crece).
- **Seguimiento** — esperando 7+ días sin un siguiente paso, u `offer`
  esperando respuesta desde hace 3+ días.
- **Borrador de respuesta** — puntuación menor de 50 tras 5+ días, o
  proceso `rejected` con respuesta aún pendiente. Siempre un borrador
  para revisión humana, nunca un rechazo automático.
- **Puntuación de prioridad** por acción (urgente / alta / normal),
  cola ordenada de mayor a menor, y **minutos ahorrados** por tipo de
  acción (agendar 12, documentos 8, seguimiento 6, respuesta 10) y en total.
- **Trilingüe**: interfaz web completa en inglés (predeterminado),
  portugués y español, con selector EN/PT/ES visible y preferencia
  guardada; los informes y borradores de la CLI aceptan `--lang en|pt|es`.

## Demo (salida real)

Determinista, sin conexión, 8 candidatos ficticios, fecha de referencia
2026-12-17:

```console
$ ./bin/ara1273 demo --lang es
ARA 1273 Asistente de Reclutamiento — demo (candidatos ficticios) (2026-12-17)
Candidatos: 8 · Acciones en cola: 11 · Tiempo estimado ahorrado: 94 min (1.57 h)
urgentes: 2 · esperando 7+ días: 4 · schedule 3 · documents 3 · follow-up 4 · feedback 1
...
```

![Panel de ARA 1273](assets/print.png)

![Minutos ahorrados por tipo de automatización](assets/grafico.svg)

## Cómo ejecutarlo

Requiere Node.js 22+ (type stripping nativo de TypeScript). Cero
dependencias, sin paso de compilación, sin acceso a la red.

```bash
./bin/ara1273 demo                              # demo ficticia
./bin/ara1273 demo --lang es                    # informe + borradores en español
./bin/ara1273 assist exemplo/candidates.json    # cola desde tu archivo JSON
./bin/ara1273 assist file.json --json --lang pt # cola completa en JSON, borradores en portugués
./bin/ara1273 grafico                           # imprime assets/grafico.svg
./bin/ara1273 serve                             # panel en http://127.0.0.1:12730/
./bin/ara1273 --version
make check                                      # pruebas + diff del gráfico determinista
```

JSON de entrada: una lista de candidatos, o `{"candidates":[...]}`.
Cada candidato: `name`, `stage`
(`applied|screening|interview|final|offer|rejected|hired`), `score`
(0–100), `daysWaiting` (0–365) y, opcionalmente, `id`, `role`,
`documentsComplete` (true/false). También se aceptan alias en
portugués/español (`nome`, `etapa`, `diasAguardando`, …).

## API local

Servida solo en `127.0.0.1:12730`:

| Ruta | Descripción |
| --- | --- |
| `GET /` | Panel lila trilingüe (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1273","porta":12730}` |
| `GET /api/demo?lang=en\|pt\|es` | Cola de la demo ficticia en JSON |
| `POST /api/assist` | Cuerpo: `{"candidates":[...],"lang":"es"}` → cola en JSON |

## Pruebas

```bash
node --test tests/*.test.ts   # o: make test
make check                    # pruebas + diff del gráfico + smoke de demo/assist
```

La suite cubre las reglas de automatización, el orden por prioridad,
los minutos ahorrados, errores de validación, demo/gráfico
deterministas, la API HTTP y el contrato trilingüe (mismo conjunto de
claves i18n en EN/PT/ES, selector, preferencia guardada, tres README
enlazándose entre sí).

## Privacidad

Local y privado por diseño: el servidor escucha solo en
`127.0.0.1:12730`, sin CDN, sin telemetría y sin llamadas de red
externas. Los datos de candidatos que escribes o cargas nunca salen de
tu máquina, y el agente no almacena nada.

## Límites honestos

- **No envía mensajes**, no agenda calendarios, no lee currículums ni
  habla con ningún ATS: solo organiza y redacta localmente.
- **No decide contrataciones**. Las puntuaciones y etapas son las que
  tú indicas; las reglas son umbrales simples y transparentes, no un
  modelo de una persona.
- **La revisión humana es obligatoria** antes de cualquier contacto, y
  cada paso de un proceso real debe respetar la ley y las normas
  antidiscriminación. Nunca uses una puntuación que no puedas explicar
  ni dejes salir un borrador sin leerlo.
- Los minutos ahorrados son una estimación fija y declarada por tipo de
  acción, no una medición de tu proceso.

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
