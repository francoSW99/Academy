---
name: leccion-academy
description: Guía completa para que cualquier LLM (Claude, GPT, Gemini u otro, solo o en un sistema multi-agente) escriba una lección de Academy, la plataforma educativa de Fran (cursos ML y DL, AI Engineering y Data Science), con el formato que Fran aprobó el 2026-11-12 — escaneable, visual, con animaciones en loop y conceptos definidos sobre el gráfico, desde varias fuentes originales. Úsala cuando Fran diga «trabajemos en ML módulo N», «escribe la lección X», «sigue con la siguiente lección», «crea el contenido de…», «rehaz esta lección» o pida revisar o corregir una lección de Academy.
---

# leccion-academy: cómo se escribe una lección de Academy

**Para quién es esta guía:** para cualquier modelo de lenguaje que vaya a escribir contenido de Academy.
No supone que conoces el proyecto ni que recuerdas conversaciones anteriores: todo lo que necesitas está aquí
o en los archivos que nombra. Síguela completa, en orden.

## La misión (léela primero: manda sobre todo lo demás)

**Academy forma ML engineers y AI engineers con el conocimiento y la sabiduría para tener criterio y dirección.**
El estudiante decide qué se hace y juzga si quedó bien. La IA escribe y ejecuta el código.

El referente es **Andrej Karpathy**: así trabaja él hoy, y a ese nivel apunta el curso.

**La idea que sostiene todo:**

- Karpathy dirige a su agente con muy pocas palabras. Lo dice él: sus prompts son cada vez más cortos.
- **Eso le funciona porque sabe lo que carga cada palabra.** Decir «endurece el servidor» es una lista de 20 tareas concretas, y él las conoce todas.
- También sabe **juzgar el resultado**: revisar es más barato que producir, pero solo para quien entiende lo que revisa.
- Entonces el prompt corto es la **consecuencia** de dominar los conceptos. No es un atajo ni una técnica que se enseña.

**Qué significa para el contenido:**

| Sí | No |
|---|---|
| Enseñar **todos** los conceptos, también los avanzados, con su porqué | Rebajar el contenido porque «la IA lo hace» |
| Dar el **vocabulario técnico exacto**: cada término es una orden que el estudiante podrá dar | Enseñar trucos de prompts o plantillas para copiar |
| Enseñar a **juzgar el resultado**: qué revisar, qué número pedir, qué señal avisa de un error | Dejar al estudiante aceptando lo que entregue el agente |
| Enseñar a **decidir**: cuándo usar algo, cuándo no, qué se gana y qué se pierde | Recetas de pasos sin criterio |
| Subir la exigencia con el curso, hasta el nivel de un ingeniero que trabaja | Quedarse en lo básico o en lo infantil |

**La prueba de cada lección:** al terminarla, ¿el estudiante puede **dirigir** a un agente en este tema con las palabras correctas, y **darse cuenta** si el resultado está mal? Si no, falta contenido.

Fuentes y citas textuales de esta misión: `docs/skill-leccion-academy/fuentes-mision.md`.

## Contexto del proyecto

- **Academy** es una plataforma educativa interactiva, en español, con tres cursos: **ML y Deep Learning**, **AI Engineering** y **Data Science**. Sitio: https://academy.woorky.app/es/.
- **Fran** (Francois) es el dueño y quien aprueba todo. Él dirige; el LLM escribe el contenido y el código.
- **A quién se le enseña:** adultos que quieren trabajar como **ML engineer**, AI engineer o data scientist. El tono es profesional. No es contenido para niños.
- **Cómo se aprende:** mirando y tocando, no leyendo. Fran tiene TDAH: si ve párrafos, se aburre y pierde el hilo. Sus referencias son **Brilliant** y **3Blue1Brown**.
- **Sin código a mano, pero con todo el conocimiento:** el estudiante no escribe código; aprende los conceptos a fondo, el lenguaje técnico y el criterio para dirigir a un agente de código y revisar lo que entrega.
- **Tecnología:** Next.js (export estático), React, TypeScript y Tailwind. Una lección es un archivo de datos (`.ts`) más componentes de React para sus visuales.
- **Reglas del repositorio:** `CLAUDE.md`, en la raíz. **Estado del trabajo:** `AVANCE.md`.

**La lección modelo** es «El mapa del ML», versión 5, aprobada por Fran el 2026-11-12:
`src/ruta/contenido/ml-mapa-del-ml.ts` (en `~/projects/Academy-ml`). Antes de escribir una lección nueva,
**ábrela y léela entera**, junto con sus escenas (`src/componentes/escenas/` y `figuras/`).
Todo lo de abajo salió de 5 vueltas de correcciones de Fran sobre ella.

## 0. Antes de empezar

1. Ponte al día: lee `CLAUDE.md` y la sección «Dónde estamos» de `AVANCE.md`. Si eres Claude Code, lee también la memoria del proyecto (`~/.claude/projects/-home-ubuntu-projects-Academy/memory/MEMORY.md`).
2. Trabaja en la carpeta del curso, nunca en `main`:

   | Curso | Carpeta | Rama | Prefijo en el tablero |
   |---|---|---|---|
   | ML y DL | `~/projects/Academy-ml` | `curso-ml` | ML-n |
   | AI Engineering | `~/projects/Academy-ai` | `curso-ai` | AI-n |

3. Las lecciones se escriben **en orden**, módulo por módulo. Mira el temario del curso en `temario/estructura.py` (ML y DS) o `temario/estructura_ai.py`: ahí está el título de la lección y las fuentes previstas.
4. Una lección no adelanta temas de lecciones posteriores. Si hace falta nombrar uno, se dice «lo verás en…» y nada más.

## 1. Fuentes: varias, originales y leídas

**Regla: nada inventado.** Cada afirmación sale de una fuente que leíste en esta sesión. Si no hay fuente, la idea no se escribe.

- **Mínimo 3 fuentes por lección, mejor 5 o 6.** Una sola fuente «limita» (feedback de Fran).
- Dónde buscar, en este orden:
  1. **BrainFran:** libros en PDF en `~/projects/BrainFran/vault/04-Biblioteca/Drive/` (`libros-ML/` y `ML-DataScience-IA/`), fichas en `04-Biblioteca/Fuentes/` y `Libros/`, videos transcritos en `04-Biblioteca/Videos/`.
  2. **Web de primer nivel:** notas de MIT (introml.mit.edu/notes), cursos de Google (developers.google.com/machine-learning), documentación oficial (scikit-learn, PyTorch), Stanford, Berkeley, DeepMind, Anthropic, Hugging Face, LangChain.
- Cómo leer un PDF: `/tmp/pdftools/venv/bin/python -I` con pypdf (si el venv no existe, créalo con `uv venv` + `uv pip install pypdf`). Extrae el capítulo a `/tmp` y léelo completo. **La página que se cita es la del libro** (mira el pie de página del texto extraído), no la del PDF.
- Cómo leer la web: `curl` al HTML y pásalo a texto. Anota la fecha de consulta.
- **Datos reales cuando existan.** Si el libro publica sus datos (por ejemplo, github.com/ageron/data), bájalos, guárdalos en `src/componentes/escenas/datos/*.json` y verifica que tus cálculos dan los números del libro.
- En el contenido:
  - `fuentes`: la lista completa en APA, con `tipo` (`libro`, `web`, `video`, `medicion`) y `url` si hay.
  - Cada idea lleva `fuentes` (con página o sección en `donde`) y una `cita` textual corta, en el idioma original.
  - Un dibujo que no es un dato lo dice en su pie: «Dibujo esquemático».
- Deja escrito en el comentario de cabecera del archivo qué fuentes leíste y cómo.

## 2. La forma de la lección

Una lección tiene **4 a 6 ideas**. Cada idea se arma así, en este orden:

1. **Título corto** (máximo 6 o 7 palabras).
2. **`clave`:** la idea en una o dos frases. Es lo que el estudiante se lleva si solo lee eso.
3. **Un visual principal** (ver sección 3). Puede ir precedido de UNA frase que lo presenta.
4. **Trozos cortos:** `lista` (2 a 4 puntos), `tabla`, o una frase suelta. Nunca dos párrafos seguidos.
5. **`comprueba`** (opcional): una pregunta corta con respuesta inmediata, sacada de la fuente. Siempre **después** de explicar.
6. `cita` y `fuentes`.

Al final de la lección:

- **`consejos`:** uno por idea, en el mismo orden. Cada consejo = `titulo` + `texto` (una frase) + `puntos` (2 a 5). **Cada consejo se entiende solo:** nunca «las cuatro situaciones de la idea 1» sin nombrarlas.
- **`practica` + `practicaPuntos`:** una ficha en puntos, sin código. El estudiante decide o describe algo de un caso propio y después dirige a su agente.
- **`preguntas`:** 3 prompts para copiar y seguir aprendiendo con un LLM.
- `videos`: solo si hay uno del tema en la biblioteca de BrainFran.

Los tipos están en `src/ruta/tipos.ts` (`ContenidoLeccion`, `Idea`, `Trozo`, `Consejo`).

### 2.1 Qué tiene que cubrir una lección sobre un modelo o una técnica

Para que el estudiante pueda dirigir y juzgar, una lección de este tipo responde estas 8 preguntas (repartidas entre sus ideas, no como una lista fija):

1. **Qué problema resuelve**, con un caso real.
2. **La intuición**, en una imagen.
3. **El algoritmo paso a paso:** pseudocódigo o diagrama, y la fórmula cuando la hay.
4. **Cómo aprende:** qué error minimiza y cómo se entrena.
5. **Sus perillas:** qué hiperparámetro mueve qué.
6. **Sus supuestos:** cuándo usarlo y cuándo falla.
7. **Cómo se evalúa:** sus métricas, y por qué una prueba propia vale más que un benchmark ajeno.
8. **Cómo dirigirlo:** qué pedirle al agente con el término exacto, y qué revisar en lo que entrega.

No se salta la matemática ni los conceptos avanzados: se enseñan con un visual mejor (sección 3.5).

## 3. Los visuales: lo más importante

**Cada idea tiene al menos un visual, y el visual carga con la explicación.** El texto acompaña.

### 3.1 Qué tipo de visual usar

| Lo que hay que mostrar | Visual | Cómo |
|---|---|---|
| Un flujo o una comparación (A contra B, entrada → proceso → salida) | **Diagrama estático** con entrada rápida, **sin loop** | Figura con `Revelar` y `--ritmo: 90ms`. Modelo: `figuras/ReglasOEjemplos.tsx` |
| Algo que cambia en el tiempo (antes y después, un ciclo, un proceso de 2 a 5 pasos) | **Loop automático**, sin botones | `useCuadro` + `Cuadros`. Modelos: `escenas/Tareas.tsx`, `Supervision.tsx`, `Representativos.tsx` |
| Varios conceptos que viven en un mismo gráfico | **Explorador de conceptos:** píldoras numeradas que encienden cada pieza | Modelo: `escenas/Recta.tsx` |
| Una relación que se entiende moviéndola (una perilla, un parámetro) | **Control dentro del explorador** (slider o botón) | Solo donde tocar enseña algo |
| Cifras de un caso real | **Barras o gráfico con datos reales** | Modelo: `figuras/Encuesta.tsx` |

No todo se toca. Botones y perillas solo donde mover algo enseña; lo demás corre solo.

### 3.2 Reglas de los visuales (cada una fue un error real)

- **El ejemplo se entiende a la primera, para el nivel de esa lección** (ver 3.5). Rechazado en la lección introductoria: correos marcados «spam/normal», porque quien parte de cero no sabe por qué un correo es spam.
- **Nada de «Qué vas a ver».** No se anuncia la escena: se muestra. Un título corto y directo al visual.
- **Nada de glosario.** Los conceptos (feature, target, parámetro…) **no** van en tarjetas de definición. Se definen **dentro del gráfico**: el estudiante toca el concepto y ese elemento se enciende, con una definición de una línea y su valor real («Aquí: el PIB de Francia es 42.026 USD»).
- **Define antes de usar.** Ningún gráfico usa una palabra que el estudiante todavía no vio en esa misma escena o antes.
- **El visual muestra el mecanismo en acción:** algo se mueve, se agrupa, se predice. Tarjetas con puntitos de colores y una frase «no enseñan» y son «fomes».
- **Minimalista:** se destaca una sola cosa a la vez; lo demás se atenúa. Sin ruido.
- **Usa los ejemplos de la misma lección.** Un diagrama no trae un caso nuevo ni códigos que haya que buscar en otra parte.
- **No dependas de un detalle del dibujo.** Los emojis cambian según el sistema: lo que importa va escrito («un chihuahua de 2 kg»).
- **Se lee en el celular:** HTML y SVG, nunca una imagen con texto. Números de ejes de 16 px o más en un `viewBox` de 560.

### 3.3 Ritmo de las animaciones

- **Fluido y a un mismo compás:** 1.200 a 1.500 ms por cuadro. Todos los cuadros de un loop duran lo mismo.
- **Sin pausa entre loop y loop:** el último cuadro NO se queda más tiempo. El loop vuelve a empezar al tiro.
- Lo que cambia entre cuadros lleva la clase `mueve` (transición de 450 ms).
- Los pasos de un loop van escritos en una **lista fija** debajo (`Cuadros`), con el actual encendido: el texto no salta. Cada loop se puede pausar.
- Un **flowchart no necesita loop:** entra una vez, rápido, de izquierda a derecha.
- Las animaciones corren en el navegador (React + SVG + CSS). No se usan videos. Remotion y ManimGX quedan para un clip especial, y solo si Fran lo pide.

### 3.4 Piezas que ya existen (reúsalas)

| Pieza | Archivo | Para qué |
|---|---|---|
| `useCuadro(duraciones)` | `escenas/useCuadro.ts` | El loop: avanza solo, se detiene fuera de la pantalla y se puede pausar |
| `Cuadros` | `escenas/Pasos.tsx` | La lista de pasos de un loop, con el actual encendido |
| `Titulo` | `escenas/Pasos.tsx` | Título de la escena; `seToca` pone la píldora «Pruébalo» |
| `Pasos` | `escenas/Pasos.tsx` | Escena por pasos con Atrás y Siguiente (úsala poco) |
| `Nube` | `escenas/Nube.tsx` | Dibujos de clasificación, regresión, clustering y anomalías |
| `Revelar` + clase `paso` | `figuras/Revelar.tsx` | Entrada escalonada de un diagrama; `--ritmo` cambia la velocidad |
| `Comprueba` | `leccion/Comprueba.tsx` | La pregunta corta (se usa con el trozo `{ comprueba }`) |
| `ConEnfasis` | `leccion/ConEnfasis.tsx` | `**negrita**` en los textos |

Estilo: clases del sistema (`escena glass-card`, `glass-pill`, `boton-luz`, `glass-rango`) y colores del tema (`acento`, `marca-grande`, `verdadero`, `falso`, `tinta`, `tenue`). Mira `DESIGN.md`. Nada de morado.

### 3.5 Los ejemplos: claros, variados y cada vez más exigentes

El estudiante va a ser ingeniero de ML. **Claro no significa infantil.**

- **«Gato o perro» fue el ejemplo de la lección introductoria, no una plantilla.** No lo repitas. Cada lección elige el ejemplo que mejor muestra su idea.
- **Varía los ejemplos** entre lecciones y dentro de una lección. Repetir siempre el mismo caso aburre y no prepara para el trabajo.
- **La dificultad sube con el curso:**

  | Dónde va la lección | Qué ejemplos usar | Qué profundidad |
  |---|---|---|
  | Módulo introductorio | Cosas que cualquiera reconoce de un vistazo | Intuición y vocabulario |
  | Fundamentos (matemática, modelo lineal, ML clásico) | Casos de ingeniería con datos reales: precios, demanda, fallas de equipos, pronóstico de generación solar, fuga de clientes, fraude | La fórmula, el algoritmo en pseudocódigo, sus supuestos y sus métricas |
  | Deep Learning y especializaciones | Los problemas reales del área: visión, lenguaje, series de tiempo, señales | Arquitecturas, entrenamiento, costo de cómputo y decisiones de diseño |
  | Salidas (Industria, Research) y proyectos | Sistemas completos y papers | Trade-offs, producción, reproducibilidad |

- **Lo que no cambia en ningún nivel:** el ejemplo se entiende a la primera *para quien ya hizo las lecciones anteriores*, el visual carga con la explicación y no hay glosarios ni párrafos.
- **Un concepto difícil se enseña con un visual mejor, no con un ejemplo más simple.** Si el tema es exigente, parte de lo que el estudiante ya sabe y suma una sola pieza nueva por paso.
- Prefiere los casos que traen las fuentes y los del trabajo real de un ML engineer. Fran viene de la energía solar: esos casos le interesan, sin abusar.

## 4. Cómo se escribe

- **Escaneable:** frases cortas, puntos, tablas, negritas. Aire entre bloques.
- **Como un manual técnico:** frases de 20 palabras o menos, voz activa (se dice quién hace qué) y una idea por frase. Es la regla del inglés técnico simplificado (ASD-STE100) que Karpathy pide a sus modelos.
- **Antes que texto, un visual:** un diagrama explica mejor que un párrafo, y un interactivo, mejor que un diagrama.
- **Sin párrafos seguidos**, en ninguna parte: ni en las ideas, ni en los consejos, ni en la práctica.
- **Arranque en negrita:** un punto de lista parte con `**Dos o tres palabras:**` y sigue el texto. Esa negrita se pinta sola de azul, para que se distinga en el tema oscuro. Un subtítulo solo en su línea (`"**Los cinco, de un vistazo:**"`) queda blanco. No abuses.
- **Directo al grano:** primero la explicación. Nada de apuestas, adivinanzas ni ganchos antes de enseñar.
- **Español claro,** de Chile, tuteando. Los términos técnicos van en inglés cuando así se usan en el trabajo (feature, target, clustering), explicados la primera vez.
- **Sin código a mano.** Se enseña con diagramas, fórmulas y pseudocódigo. El estudiante dirige a un agente: los consejos y la práctica hablan de qué pedirle, con qué término, y cómo comprobar el resultado.
- **No se enseñan prompts.** Nada de plantillas, megaprompts ni trucos. Se enseña el concepto; la indicación precisa sale sola de saberlo.
- **Ejemplos reales** del trabajo de un ML engineer o AI engineer, tomados de las fuentes.
- El texto de la interfaz no lleva números de pedido, nombres de archivos ni nombres de empresas de las ofertas.

## 5. Archivos que se tocan

1. `src/ruta/contenido/<curso>-<id>.ts`: el contenido. Regístralo en `src/ruta/contenido/index.ts` como `"<curso>/<id>"`.
2. `src/componentes/escenas/*.tsx` y `figuras/*.tsx`: los visuales nuevos. Regístralos en su `index.tsx` y suma el nombre a `NombreEscena` o `NombreFigura` en `src/ruta/tipos.ts`.
3. `messages/es.json`: **todo** el texto de escenas y figuras (bajo `escenas.<nombre>` o `figuras.<nombre>`). Edítalo con un script de Python que cargue y guarde el JSON (`ensure_ascii=False, indent=2`), no a mano.
4. `temario/publicadas.py`: suma el id a la línea del curso. Después corre `python3 temario/gen_temario.py`.
5. `AVANCE.md` (en la rama del curso): casilla, resumen y una fila en el registro con el prefijo del curso.

Los archivos compartidos (`tipos.ts`, `messages/es.json`, los índices) se cambian solo si la lección lo necesita, y se avisa a Fran.

## 6. Verificar antes de mostrar

```bash
cd ~/projects/Academy-ml            # o Academy-ai
npm run typecheck
nohup npx next dev --webpack -p 3917 > /tmp/dev.log 2>&1 &     # Turbopack falla en el worktree: siempre --webpack
NODE_PATH=/tmp/pw/node_modules CHROME=~/.cache/ms-playwright/chromium-1243/chrome-linux-arm64/chrome \
  node docs/skill-leccion-academy/scripts/capturar.js \
  http://localhost:3917/es/<slug-del-curso>/leccion/<id>/ /tmp/leccion
```

- Slugs: `ml-deep-learning`, `ai-engineering`, `data-science`.
- **Mira las capturas** (JPG), en PC y en celular: sin errores, sin desbordes, texto legible. Si tu modelo no puede ver imágenes, dilo en la entrega y revisa al menos el HTML y los errores de consola.
- Para ver un cuadro puntual de un loop, pausa y toca la línea de ese paso desde Playwright.
- Las capturas son cuadros quietos: **el ritmo real no se ve**. Dilo en la entrega en vez de afirmar que quedó fluido.

## 7. Entregar

1. **Al borrador**, para que Fran la vea (el sitio público no cambia):

   ```bash
   BASE_PATH=/borrador npx next build --webpack
   D="$(readlink -f ~/projects/Academy/publicado)/borrador"; ls "$D" 2>/dev/null | head   # mira qué hay antes de reemplazar
   rm -rf "$D" && cp -r out "$D" && rm -rf out
   ```

   Enlace: `https://academy.woorky.app/borrador/es/<slug>/leccion/<id>/`. Comprueba que responde 200.
   Si `next dev` dejó un `AGENTS.md` suelto en el worktree, bórralo: lo genera Next.
2. **No hagas commit, push ni publiques** hasta que Fran lo pida. Publicar es solo desde `main` (reglas en `CLAUDE.md`).
3. Actualiza `AVANCE.md`. Si eres Claude Code, actualiza también la memoria del módulo.
4. En el chat: el enlace primero, una tabla corta de lo que trae, lo que no pudiste verificar, y el bloque «Dónde estamos» con la carta Gantt.

**Una lección por entrega.** Fran la revisa antes de seguir con la próxima, salvo que pida varias de una vez.

## 8. Lista de control (repásala antes de entregar)

- [ ] **Misión:** al terminar, ¿el estudiante puede dirigir a un agente en este tema con los términos correctos, y darse cuenta si el resultado está mal?
- [ ] ¿La lección enseña el concepto completo, con su porqué y sus límites, sin rebajarlo?
- [ ] ¿Las frases tienen 20 palabras o menos, en voz activa y con una idea cada una?
- [ ] ¿Leí al menos 3 fuentes en esta sesión, y cada idea cita la suya con página o sección?
- [ ] ¿Cada idea tiene `clave`, un visual principal y ningún par de párrafos seguidos?
- [ ] ¿Cada ejemplo se entiende a la primera para el nivel de la lección, sin ser infantil ni repetir el de otra lección?
- [ ] ¿La profundidad corresponde a dónde va la lección en el curso (tabla 3.5)?
- [ ] ¿Elegí bien entre diagrama estático, loop y explorador (tabla 3.1)?
- [ ] ¿Los conceptos se definen sobre el gráfico, y no en un glosario?
- [ ] ¿Ninguna escena dice «Qué vas a ver»?
- [ ] ¿Los loops van a un compás, con todos los cuadros iguales y sin pausa al reiniciar?
- [ ] ¿Los consejos y la práctica van en puntos, y cada consejo se entiende solo?
- [ ] ¿Nada adelanta temas de lecciones futuras?
- [ ] ¿`typecheck` pasa y miré las capturas en PC y en celular?
- [ ] ¿Está en el borrador, sin commit, con `AVANCE.md` y la memoria al día?

## 9. Si trabajas en un sistema multi-agente

- **Un agente por lección**, de principio a fin: fuentes, guion, visuales, verificación y entrega. No partas una lección entre agentes: pierde el hilo.
- Dos agentes nunca editan a la vez los archivos compartidos (`messages/es.json`, `src/ruta/tipos.ts`, los `index`): se turnan.
- El agente que escribe no se aprueba solo. Si hay un revisor, usa la lista de control de la sección 8 y mira las capturas.
- Quien aprueba una lección es Fran. Nadie hace commit, push ni publica sin que él lo pida.

## 10. Mantener esta guía

Esta guía vive en el repositorio, en `docs/skill-leccion-academy/SKILL.md` (hasta que se mezcle en `main`, solo en la rama `curso-ml`, carpeta `~/projects/Academy-ml`). Los archivos de `~/.claude/skills/leccion-academy/` son enlaces a esa carpeta, para que Claude Code la cargue como skill. A cualquier otro LLM se le pasa este archivo tal cual.
Cuando Fran corrija el formato de una lección, **actualiza esta guía en el mismo turno**: la corrección tiene que servirle al próximo LLM, no solo a ti.
