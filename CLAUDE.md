# CLAUDE.md

Este repositorio es el proyecto **Academy**, dedicado al desarrollo de una plataforma educativa interactiva para IA, ML, DL y Data Science.

## Misión
**Academy forma ML engineers y AI engineers con el conocimiento y la sabiduría para tener criterio y dirección.** El estudiante decide qué se hace y juzga si quedó bien; la IA escribe y ejecuta el código. El referente es Andrej Karpathy, y a ese nivel apunta el curso.

- Karpathy dirige con pocas palabras **porque sabe lo que carga cada una** y sabe juzgar el resultado. El prompt corto es la consecuencia de dominar los conceptos, no un atajo.
- Por eso el contenido enseña **todos** los conceptos, también los avanzados, con el vocabulario técnico exacto. No se rebaja porque «la IA lo hace», y no se enseñan trucos de prompts.
- Cada lección se mide así: ¿el estudiante puede dirigir a un agente en ese tema y darse cuenta si el resultado está mal?
- Fuentes de la misión: `docs/skill-leccion-academy/fuentes-mision.md`.

## Directrices del Proyecto
1. **Enfoque Visual**: Priorizar explicaciones con diagramas, simulaciones y componentes interactivos.
2. **Aprendizaje Aplicado**: Cada concepto debe estar vinculado a una implementación técnica (código, script, o caso real).
3. **Rol del Agente**: Tú (Claude) eres el programador táctico. Yo (Fran) soy el estratega (CEO/CTO).
4. **Tecnologías**: Enfocarse en tecnologías 2026 (Next.js, Tailwind, Framer Motion, integraciones MCP, etc.).

## Estructura Sugerida
- `src/`: Lógica de la plataforma educativa.
- `lab/`: Laboratorio para experimentos, APIs y pruebas rápidas.
- `docs/`: Documentación de alto nivel y specs.

## Dos líneas de trabajo: una conversación por curso (desde el 2026-11-07, pedido 106)
Las lecciones de ML y DL y de AI Engineering se escriben en conversaciones separadas, una por curso, módulo por módulo y en orden. Para que no choquen:

| Curso | Carpeta (worktree) | Rama |
|---|---|---|
| ML y DL | `~/projects/Academy-ml` | `curso-ml` |
| AI Engineering | `~/projects/Academy-ai` | `curso-ai` |
| Mezclar y publicar | `~/projects/Academy` | `main` |

1. **Cada conversación trabaja solo en la carpeta de su curso.** La conversación empieza en `~/projects/Academy`, como siempre, porque ahí está la memoria; después pasa a la carpeta del curso.
2. **Solo se tocan los archivos del curso:** sus lecciones (`src/ruta/contenido/`), su línea en `temario/publicadas.py`, sus fuentes y su memoria. Los archivos compartidos (`temario/estructura*.py`, `src/ruta/conexiones.ts`, los componentes) se cambian solo si la lección lo necesita, y se avisa.
3. **Se publica solo desde `main`, en `~/projects/Academy`, una conversación a la vez.** Primero se mezcla la rama del curso en `main`, se corre `temario/gen_temario.py`, y después `npm run typecheck` y `npm run publicar`. Después de publicar, la otra rama trae `main` (`git merge main`).
4. **El tablero (`AVANCE.md`) se ordena al mezclar.** Cada rama anota sus pedidos con su prefijo (ML-1, ML-2… y AI-1, AI-2…), y al pasar a `main` se juntan. Si `src/ruta/temario.ts` choca, se regenera.
- Un worktree nuevo necesita sus dependencias y los tipos de Next: `ln -s ~/projects/Academy/node_modules node_modules` y `cp ~/projects/Academy/next-env.d.ts .` (git ya ignora los dos).
- El cómo de los temarios está en `temario/README.md`.
- **El cómo de las lecciones** está en `docs/skill-leccion-academy/SKILL.md`: la guía que sigue cualquier LLM para escribir una lección (formato aprobado el 2026-11-12, ML-7). Léela completa antes de escribir contenido.
