# lab/nivel-doctorado

Una página con tres vistas: el plan para subir Academy de nivel, una lección de muestra («Descenso de gradiente») y una muestra del Inicio, la página del curso y el buscador. Es una propuesta: no cambia el sitio ni ninguna lección. El estudio completo está en `docs/nivel-doctorado/estudio.md`.

```sh
npm install                    # en la raíz: la página usa el React del sitio
cd lab/nivel-doctorado
npm install                    # herramientas propias: no toca el package.json del sitio
npm run construir              # recalcula los números y arma la página en salida/ (unos 10 segundos)
node construir.mjs --python    # además prepara Python para el navegador (una vez, 21 MB)
npx serve salida               # o cualquier servidor de archivos
```

Necesita Node, Python y NumPy (probado con Node 22, Python 3.13 y NumPy 2.6). Las fórmulas se dibujan al construir; las letras vienen de Google Fonts, como en el sitio.

## Cómo se comprueba

| Comando | Qué revisa | Resultado (2027-01-01) |
|---|---|---|
| `npm run comprobar` | Cada número de la página contra NumPy, que entrena con los 20.640 distritos. También las 48 frases con números escritos a mano | 296 cuentas y 48 frases: todo coincide |
| `npm run probar` | 7 tamaños de pantalla, de 320 a 1.920 px, en las cuatro vistas; la clase, pantalla por pantalla; cada pieza que responde; los enlaces; y accesibilidad con axe-core en los dos temas | 67 de 67 |
| `npm run probar -- --python` | Además corre el algoritmo de verdad dentro de la página, con Python por debajo | 68 de 68 |

- **Un número que no coincide detiene la construcción.** También la detiene un decimal escrito a mano que nadie declaró en `datos/comprobar.py`.
- Las pruebas de la página usan Playwright con Chromium: `npm i --no-save playwright && npx playwright install chromium`.

## De dónde sale cada dato

| Archivo | Qué es | Cómo se rehace |
|---|---|---|
| `datos/california.json` | Ingreso y precio de 20.640 distritos de California, censo de 1990 | `python3 datos/preparar.py housing.csv` |
| `datos/borde.json` | Una red entrenada 15 veces, con la curvatura de su pérdida | `python3 datos/borde.py housing.csv` (también necesita SciPy) |
| `datos/salidas.json` | Lo que imprime el programa del laboratorio | `python3 datos/salidas.py` |
| `datos/potencia.json` | 20.000 experimentos A/B simulados | `python3 datos/potencia.py` |
| `datos/cobertura-ai.json` y `docs/nivel-doctorado/cobertura-ai.md` | AI Engineering medido igual: 79 temas | `python3 datos/cobertura_ai.py`, después de `cobertura.py` |
| `datos/cobertura-ds.json` y `docs/nivel-doctorado/cobertura-ds.md` | Data Science medido igual: 56 temas | `python3 datos/cobertura_ds.py`, después de `cobertura.py` |
| `datos/lecciones.json` y `docs/nivel-doctorado/lecciones.md` | El plan de cada una de las 15 lecciones, con su figura | `python3 datos/lecciones.py housing.csv lifesat_full.csv`; sin archivos, solo reescribe los textos |
| `datos/movimiento.json` | Cómo cambia cada paso de las 14 lecciones de ML publicadas | `node pruebas/movimiento.mjs` (abre el sitio) |
| `datos/cobertura.json` y `docs/nivel-doctorado/cobertura.md` | Los 153 temas contra el temario, las lecciones nuevas y el calendario | `python3 datos/cobertura.py`, después de cambiar el temario o publicar una lección |

`housing.csv` está en [github.com/ageron/data](https://github.com/ageron/data/tree/main/housing).

## Dónde está cada pieza

| Carpeta | Qué tiene |
|---|---|
| `src/nucleo/` | La matemática, sin pantalla: se puede probar sola |
| `src/piezas/` | Lo que reutiliza cualquier lección: fórmula, gráfico, reloj, teorema y demostración, problemas |
| `src/figuras/` | Las cinco figuras de la lección y las de sus demostraciones |
| `src/leccion/` | La clase pantalla por pantalla (`Clase.tsx`) y la parte avanzada, con el laboratorio (`Leccion.tsx`) |
| `src/plan/` | El plan, sus figuras y sus textos |
| `src/app/` | La muestra del Inicio, la página del curso y el buscador |

## Lo que salió

- **El límite de la tasa es exacto:** η = 0,2771, es decir, 2 ÷ λ con λ = 7,2183.
- **Con lotes de 1, el SGD** aguanta una tasa ocho veces menor: 0,0334.
- **En la red, la curvatura sube hasta rozar 2 ÷ η** y ahí se queda. Repite, en chico, lo que midieron Cohen et al. (2021).

## Lo que falta

- Medir la fluidez en un celular de verdad.
- Que alguien del área lea las demostraciones.
- Pasarlo a la app, si Fran lo aprueba. Los pasos están en la sección 2 del estudio.
