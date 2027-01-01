# Plan para mejorar Academy

> Propuesta del 1 de enero de 2027, ajustada ese día con las decisiones de Fran (sección 8). No cambia lecciones ni publica nada: ninguna se edita hasta que Fran termine su feedback.

**No es una sección nueva del sitio.** Es el borrador del plan: todo lo que propone va dentro de las lecciones que Academy ya tiene.

| Qué | Dónde |
|---|---|
| El plan con sus figuras, una lección de muestra completa y la muestra del Inicio y la página del curso | `lab/nivel-doctorado/` |
| Los 153 temas de ML, uno por uno | [`cobertura.md`](cobertura.md) |
| Lo mismo para AI Engineering (79) y Data Science (56) | [`cobertura-ai.md`](cobertura-ai.md) y [`cobertura-ds.md`](cobertura-ds.md) |
| El plan de cada una de las 15 lecciones publicadas | [`lecciones.md`](lecciones.md) |
| El porqué, las reglas para escribir, el orden y las fuentes | Este documento |

## En corto

- **Hoy las lecciones explican bien y se dejan tocar.** Les falta lo que pide un doctorado: demostrar, leer papers y medir.
- **También les falta criterio:** encontrar errores, auditar lo que hace la IA y diseñar en voz alta.
- **Sin código literal:** se entienden los algoritmos y cómo Claude trabaja y decide. No se estudia Python.
- **El orden:** primero se mejoran por completo las 15 lecciones publicadas; de sus errores sale el estándar para crear el resto.
- **Hoy no alcanza para trabajar como ML engineer.** De 153 temas del oficio, 10 se pueden estudiar completos: hay 14 de 121 lecciones de ML publicadas.
- **Terminar el temario actual tampoco basta.** Cubre 88 temas, deja 47 a medias y 18 sin lección.
- **Con el plan, los 153 quedan con lección.** Suma 28 lecciones y 5 repasos, amplía 8 y pasa 9 optativas a esenciales.
- **Los otros dos cursos** cubren casi todo el trabajo diario. Les faltan partes de la entrevista y del doctorado: 10 lecciones en AI Engineering y 9 en Data Science.
- **Nadie puede asegurar un contrato.** Lo que sí se puede asegurar está en la sección 5.

## 1. Lo que hay hoy, medido

Todo se midió en el sitio publicado, versión del 14 de diciembre de 2026. Los conteos se repitieron el 1 de enero de 2027.

| Qué | Hoy | Cómo se midió |
|---|---|---|
| Lecciones publicadas | ML 14 de 121 · AI 1 de 126 · Data Science 0 de 65 | Enlaces de cada página de curso |
| Lo que ya está bien, en ML | 57 escenas que se tocan, 8 figuras, 48 preguntas y 62 citas con página | Conteo en el HTML y en pantalla |
| Rigor | Ninguna demostración; una derivación de una línea | Lectura de las 15 lecciones y búsqueda de «teorema» y «demostración» |
| Fórmulas | Van como texto: ninguna página usa KaTeX ni MathML | Búsqueda en el HTML |
| Código | 1 bloque en 15 lecciones, en «Las herramientas» | Etiquetas `<pre>` |
| Práctica | Solo opción múltiple | Lectura y `src/ruta/tipos.ts` |
| Letra de los gráficos | En 13 de 14 lecciones de ML hay letras de menos de 10 px | Tamaño real en un celular de 390 px |
| Animación | De 165 cambios de paso en ML, 66 saltan, 39 se mueven y en 60 el dibujo queda quieto | Se tocó cada paso y se compararon los cuadros del medio |
| Título y tiempo | Las 15 se titulan «Academy»; las 14 de ML dicen «1 min de lectura» | `src/app/[lang]/layout.tsx` y `src/ruta/lectura.ts` |
| Largo | De 12 a 17 pantallas en PC y de 18 a 28 en celular | Alto de cada página |
| Inicio | Promete «visual» y no tiene figuras | Captura y HTML |
| Página de ML | Una lista de 121 lecciones, 107 en «Pronto»: 16 pantallas de celular | Alto de la página |
| Avance | Una marca a mano, guardada en un solo navegador | `src/lib/avance.ts` |
| Repaso, buscador, portafolio, imagen al compartir | No hay | Búsqueda en `src/` |
| Accesibilidad | 3 lecciones medidas: enlaces que solo se distinguen por el color en las 3, y texto con poco contraste en 2 | axe-core 4.14.1, a 390 px, temas claro y oscuro |
| Pruebas | Ninguna automática | `package.json` y `scripts/publicar.sh` |

**Para ser justo:** la lección de descenso publicada ya trae la regla, el límite η = 0,277 y una tabla de síntomas. La muestra parte de ahí; no corrige una lección vacía.

## 2. Qué cambia en cada lección

| Cambio | La regla para escribirla | La pieza, en `lab/nivel-doctorado/src/` |
|---|---|---|
| **Rigor** | Lo central se enuncia con sus supuestos y se demuestra. Cada línea mueve la figura de al lado | `piezas/formal.tsx` |
| **Fórmulas** | Se dibujan al construir. Un color por idea, y una ficha por símbolo con su valor | `piezas/formula.tsx`, `leccion/simbolos.tsx` |
| **Gráficos** | Un solo componente: ejes con nombre y unidad, letra de 13 px o más, lectura con dedo, cursor o teclado, y tabla de valores | `piezas/Grafico.tsx` |
| **Animación** | La figura es una función del tiempo. Un solo reloj: corre en bucle, se pausa, se arrastra y va paso a paso | `piezas/pelicula.tsx` |
| **Algoritmo** | Se lee en palabras, paso a paso. Se predice, se corre en la página y se audita: trae un paso malo que hay que encontrar | `leccion/Laboratorio.tsx` |
| **Práctica** | Tres problemas: aplicar, decidir y demostrar. Con pistas, solución y aviso del error típico | `piezas/practica.tsx` |
| **Investigación** | Un paper por lección de técnica: qué dice, una figura rehecha, qué no prueba y qué sigue abierto | `figuras/FigBorde.tsx` |
| **Presentación** | Título propio, tiempo real, índice, versión, fecha y cómo citarla | `leccion/Leccion.tsx` |
| **Calidad** | Cada número sale de un cálculo que se repite al construir. Si no coincide, no se arma | `datos/comprobar.py`, `pruebas/` |

**Un solo camino.** La teoría va al centro de la lección, pantalla por pantalla. Al final, un enlace abre las demostraciones largas, el laboratorio, los problemas y el paper.

**El mismo molde en los tres cursos:** una pregunta de ingeniería, la fórmula que la responde y la medición encima. El plan trae un ejemplo de AI Engineering (memoria de un LLM al servirlo) y uno de Data Science (tamaño de un experimento A/B).

**Lección por lección:** [`lecciones.md`](lecciones.md) dice qué se corrige, cómo se mueve, qué demuestra, qué paper rehace y qué falla trae cada una de las 15.

### Que se vea, no que se lea

La gran condición de Fran: matemática avanzada, demostraciones y teoría, pero visual, didáctico y entretenido. Una lección que no la cumple no se publica.

| Regla | En la lección | Cómo se comprueba |
|---|---|---|
| Del problema al teorema | Parte del problema formal. Un resultado por pantalla, con su ecuación al lado de su figura | Cada ecuación tiene figura y dice para qué sirve |
| Nada sin definir | Cada símbolo se explica en la pantalla donde aparece | Alguien que no conoce el tema marca lo que no entiende |
| Primero se ve | Mueves un valor y cambian la ecuación y la figura | Ninguna pantalla empieza con texto largo |
| Poco texto | Puntos y frases cortas | Un programa marca todo texto de más de 30 palabras |
| Demostrar es mover | Cada línea de la demostración cambia la figura | Una línea sin su cambio no pasa |
| Tú haces algo | Predecir, mover, diagnosticar | Al menos una acción por pantalla |
| Un problema real | Un problema de ingeniería con datos reales | El problema del inicio tiene respuesta al cierre |
| En tramos cortos | Una idea, unos 5 minutos | Fran estudia una lección y dice dónde se aburrió |

**El lector es ingeniero.** La claridad viene del orden y de definir cada símbolo, no de quitar matemática ni de ejemplos cotidianos.

Los límites de 30 palabras y 5 minutos son propuestas. Fran no entendió la primera muestra y se rehízo con estas reglas: 11 pantallas, de minimizar J al lema de descenso. Las pruebas revisan el límite de palabras en todas. La parte avanzada (`#fondo`) conserva el formato anterior.

### Cómo pasa a la app

1. **Tipos:** `Trozo` (`src/ruta/tipos.ts`) suma `formula`, `formal`, `algoritmo`, `problema` y `capa`. Lo que ya existe sigue funcionando.
2. **Fórmulas:** KaTeX corre al construir el sitio. El navegador recibe el resultado, no la librería.
3. **Figuras:** el gráfico y el reloj pasan a `src/componentes/`. Cada escena vieja se cambia cuando su lección sube de nivel, no antes.
4. **El algoritmo corre de verdad:** Python va por debajo, no se muestra, y se carga solo al tocarlo. Son unos 19 MB sin comprimir, servidos desde el propio sitio: no cuesta tokens ni usa servidor.
5. **Título y tiempo:** `generateMetadata` en la página de lección, y `lectura.ts` cuenta todos los trozos.
6. **Pruebas:** `npm run publicar` las corre primero. Un número que no coincide o una falla de accesibilidad detienen la publicación.

## 3. La app que rodea a la lección

| Qué | Nuevo | Cómo, sin cuenta ni servidor |
|---|---|---|
| Inicio | Abre con una figura viva y dice qué vas a saber hacer | La figura usa el mismo reloj |
| Página del curso | Arriba, tu día; debajo, el mapa de temas con lo que ya dominas | El mapa sale de `cobertura.json` |
| Tu avance | Cuenta lo que resolviste, no lo que marcaste | `localStorage`, y un archivo para llevarlo a otro equipo |
| Repaso | Tres preguntas al día, cada vez más espaciadas | Usa las preguntas que ya existen. Plazos propuestos: 1, 3, 7, 16, 35 y 80 días |
| Buscar | Un concepto o un símbolo lleva a la idea exacta | El índice se arma al construir |
| Compartir y citar | Título e imagen propios, versión, fecha y cómo citarla | `generateMetadata` y una imagen por lección |
| Accesibilidad | Cero fallas automáticas | axe-core en las pruebas |
| Portafolio | Tus proyectos, su código y sus métricas en una página | Se arma con lo que guardas |

Hay evidencia a favor de espaciar el repaso. No la hay de que estos plazos exactos sean los mejores: son un punto de partida.

**La muestra** está en la tercera vista de `lab/nivel-doctorado/`, «La app nueva»: el Inicio con su figura, tu día, un buscador que funciona con los 288 temas y el mapa. El título del Inicio es una propuesta.

## 4. El nivel de doctorado

La referencia es el doctorado en ML de Carnegie Mellon: su núcleo (10-715 y 36-705) y su menú de cursos.

- **Faltaba:** teoría del aprendizaje, optimización con tasas, e inferencia probabilística.
- **El plan suma 12 lecciones:** las 10 de esos tres módulos, más autosupervisado y redes en grafos.
- **Cada lección de técnica** trae teorema, demostración y paper leído por dentro.
- **Lo que un curso no reemplaza:** una tesis original, un profesor guía y un jurado. «Tu primer estudio» y las réplicas acercan; no son un doctorado.

## 5. ¿Alcanza para trabajar como ML engineer en 2027?

**Cómo se hizo:** una lista de 153 temas que piden los avisos, las certificaciones, las entrevistas, los doctorados y los libros. Cada uno se comparó con los títulos y las notas del temario. `cobertura.py` falla si un tema queda sin lección o si una lección nueva no cierra ninguno.

| Área | Temas | Cubiertos | A medias | Faltan |
|---|---|---|---|---|
| Matemática y estadística | 16 | 9 | 3 | 4 |
| Teoría e inferencia | 12 | 3 | 4 | 5 |
| ML clásico | 16 | 14 | 1 | 1 |
| Recomendar y buscar | 6 | 1 | 2 | 3 |
| Evaluar y experimentar | 12 | 9 | 3 | 0 |
| Deep learning | 22 | 15 | 6 | 1 |
| Modelos de lenguaje | 12 | 5 | 7 | 0 |
| **Algoritmos y trabajar con IA** | 13 | **4** | 9 | 0 |
| Datos a escala | 8 | 7 | 1 | 0 |
| Producción | 18 | 10 | 7 | 1 |
| Diseñar sistemas | 8 | 3 | 3 | 2 |
| Investigar y trabajar | 10 | 8 | 1 | 1 |
| **Total** | **153** | **88** | **47** | **18** |

**El conteo cambió por el criterio, no por lecciones nuevas.** Antes eran 84 cubiertos, porque la lista exigía escribir código. Ahora exige entender el algoritmo y auditar a la IA.

**Lo que queda fuera:** escribir código a mano. Algunas empresas lo prueban en la entrevista; si Fran postula a una, se practica aparte.

### Lo que se suma

| Módulo nuevo | Lecciones | Para qué |
|---|---|---|
| Algoritmos y cómo trabaja la IA | 5 | Que te contraten |
| Buscar, recomendar y ordenar | 3 | Que te contraten |
| Producción a fondo | 5 | Que te contraten (4) y AWS, para después (1) |
| Casos de diseño | 2 | Que te contraten |
| Pocas etiquetas y estructura | 3 | Que te contraten (1) y doctorado (2) |
| Teoría del aprendizaje | 3 | Doctorado |
| Optimización | 3 | Doctorado |
| Inferencia probabilística | 4 | Doctorado |

El curso de ML pasa de 121 a 154 lecciones, contando los repasos. La salida de Industria pasa de 85 a 103 esenciales.

**El módulo «Algoritmos y cómo trabaja la IA»** reemplaza al taller de código:

| Lección | Qué se entiende |
|---|---|
| Cómo piensa un algoritmo I y II | La idea de cada algoritmo, su costo y cuándo conviene. Con figuras, sin sintaxis |
| Cómo resuelve Claude un problema de ML | Cómo lee el contexto, arma un plan, usa herramientas y comprueba |
| Por qué Claude elige una respuesta | Qué viene del entrenamiento y qué del contexto, y por qué su explicación puede no ser la causa real |
| Auditar un resultado de Claude | De la cifra rara a la causa: datos, fuga, métrica o supuesto |

AI Engineering ya enseña el loop del agente a fondo. Estas lecciones lo aplican a un problema de ML y enlazan hacia allá.

### Los otros dos cursos

Medidos con las mismas reglas que ML. AI Engineering se juzgó además por las fichas aprobadas de cada lección.

| Curso | Temas | Cubiertos | A medias | Faltan | Lecciones nuevas | Lecciones, hoy → plan |
|---|---|---|---|---|---|---|
| AI Engineering | 79 | 49 | 26 | 4 | 10 (7 de trabajo, 3 de doctorado) | 126 → 140 |
| Data Science | 56 | 37 | 12 | 7 | 9 (7 de trabajo, 2 de doctorado) | 65 → 77 |

- **AI Engineering:** faltan casos de diseño resueltos, estadística de los evals, la interfaz de una app de IA, plataformas de nube y algoritmos explicados en voz alta.
- **Data Science:** faltan A/B que engañan, causalidad moderna, supervivencia, el caso de producto y teoría estadística.

### Lo que se puede asegurar, y lo que no

| El plan completo asegura | Nadie puede asegurar |
|---|---|
| Cada tema de la lista queda con lección, práctica y prueba | Que te contraten «con facilidad» |
| Explicas cada algoritmo y defiendes lo que hizo la IA | Que pases una ronda de código sin IA, ni cuántos avisos de entrada habrá en 2027 |
| Llegas con un sistema que funciona hace meses, con código y métricas | Que ese proyecto reemplace los años que pide un aviso |

**El mercado, hoy:** en Estados Unidos, el 6 % de los avisos de IA y ML es de entrada. De los que dicen años, el 64 % pide cinco o más. Por eso el plan pone el proyecto vivo y la práctica de entrevista al mismo nivel que las lecciones.

## 6. El calendario, y lo que supone

Es la salida de Industria, a tres lecciones por semana desde el lunes 4 de enero de 2027.

| Etapa | Lecciones | Publicadas hoy | Desde | Hasta |
|---|---|---|---|---|
| Bases | 21 | 11 | 4 de enero | 21 de febrero |
| ML clásico y recomendar | 30 | 0 | 22 de febrero | 2 de mayo |
| Deep learning | 23 | 0 | 3 de mayo | 27 de junio |
| Producción y diseño | 24 | 0 | 28 de junio | 22 de agosto |
| Carrera y simulacros | 5 | 0 | 23 de agosto | 5 de septiembre |

- **El proyecto queda vivo** el 9 de agosto y **se postula** desde el 6 de septiembre.
- **Supone que las lecciones existen.** Faltan 92 de las 103 por publicar, y antes van las 15 mejoras: ese es el verdadero límite. Las fechas se recalculan al cerrar la fase 1.
- **A dos por semana** se termina en enero de 2028.
- **No incluye** las 12 lecciones de doctorado ni la salida de Research: vienen después.

## 7. En qué orden

| Fase | Qué se hace | Está lista cuando |
|---|---|---|
| 1. Mejorar por completo lo que existe | Las 15 lecciones publicadas: errores, animaciones, gráficos y profundidad académica, siempre más visual y con menos texto. «Descenso de gradiente» va primero y estrena las piezas comunes | Las 15 cumplen su ficha y cada número pasa por NumPy |
| 2. Aprender de los errores | Por lección se anota qué estaba mal, qué aburría, por qué pasó y qué lo habría evitado | Cada error repetido tiene una regla o una prueba que lo detiene |
| 3. Fijar el estándar | La guía de lecciones, las piezas y las pruebas se reescriben con lo aprendido | Fran aprueba el estándar y una lección nueva lo cumple entera |
| 4. Crear el resto, módulo por módulo | Las lecciones que faltan nacen con el estándar. Primero, lo de Industria | El mapa se ve completo en «Ya publicado» |
| 5. Proyecto, réplicas y simulacros | En su sección propia: pronóstico solar en producción, papers replicados y entrevistas con rúbrica | Hay un sistema vivo durante meses que otra persona puede revisar |

**Nada de esto empieza** hasta que Fran diga que terminó su feedback.

**Lo que frena la fase 1:** de las 14 lecciones de ML publicadas, solo «El mapa del ML» está en GitHub (`curso-ml`). Las otras 13 hay que subirlas desde el computador de Fran.

### Dentro de la fase 1: los 9 errores de fondo

| # | Lección | Qué dice | Qué es |
|---|---|---|---|
| 1 | Cómo funciona un LLM | Enseña a elegir la temperatura. Con 0, «responde igual cada vez» | La API de Claude la rechaza desde la versión 2026-10-21. Con 0 tampoco hay garantía de repetir |
| 2 | El mapa del ML | «Los países que faltaban»: la recta pasa por debajo de los 27 puntos | Sus extremos se recortan al borde del gráfico (`Representativos.tsx:28`). La pendiente queda en 4,35 × 10⁻⁵, y la de los datos es 6,78 × 10⁻⁵ |
| 3 | Descenso de gradiente | «El camino va directo» y «usa el η más alto que aguanta» | Zigzaguea: el primer paso va 32° desviado. Y aguanta un η mayor |
| 4 | Un proyecto de punta a punta | «Casi todos los distritos valen entre 120.000 y 265.000» | Entre esos valores está el 50 % |
| 5 | Bayes y modelos generativos | «Weight decay equivale a un prior gaussiano» | Vale con SGD, como aclara un punto de la lección. La pregunta lo generaliza: con Adam no es lo mismo, y por eso existe AdamW |
| 6 | Derivadas y gradientes | «Cero, estás en un mínimo» | También puede ser un máximo o un punto de silla |
| 7 | Entropía, y Sesgo y varianza | «Piso» es la línea base en una y el ruido en la otra | Son ideas opuestas: una se debe superar y la otra no se puede |
| 8 | Álgebra lineal | «Las columnas de V son los componentes principales» | Solo si antes se restó el promedio de cada columna |
| 9 | Cómo funciona un LLM | La ventana es lo que el modelo lee, de «cientos de miles de tokens» | También entra lo que escribe. La mayoría de los modelos de Claude llega a 1 millón |

El resto de la auditoría son detalles de etiquetas, unidades y pies de figura. Se corrigen en la misma fase, lección por lección.

## 8. Lo que decide Fran

**Ya decidido, el 1 de enero de 2027:**

- **Sin código literal.** No se estudia Python ni se escribe código, salvo que algo sea muy urgente. Se entienden los algoritmos y cómo Claude trabaja, decide y llega a un resultado.
- **Primero, lo que ya existe.** Se mejora por completo y de ahí sale el estándar para el resto.
- **Académica y teórica, sí o sí.** La matemática va al centro de la lección, no escondida.
- **Visual y entretenido.** Gráficos, animaciones y puntos en vez de párrafos grandes. Es parte del estándar.
- **Nada va aparte.** El nivel académico entra en las lecciones actuales; no hay una sección de doctorado.
- **Los problemas van en la sección de proyectos.** Las lecciones son la teoría necesaria.

**Queda una pregunta:**

| Pregunta | Recomiendo | Por qué | Qué regla cambia |
|---|---|---|---|
| ¿Se suman las 28 lecciones de ML? | Sí, primero las 15 del trabajo, después de la fase 3 | Sin ellas quedan temas sin cubrir | Crece el temario aprobado. No se quita nada. Las 19 de los otros dos cursos siguen la misma regla |

La decisión 7 de `docs/roadmap/ml-dl/feedback.md` dejaba practicar código a mano para «más adelante». Con esto queda fuera del curso.

## 9. Lo que no cambia

- Se aprende tocando figuras con datos reales. Si no hay dato, la figura dice que es un dibujo.
- Frases de 20 palabras o menos, y nunca dos párrafos seguidos.
- Mínimo tres fuentes originales por lección, con página o sección.
- Sitio estático: sin cuenta, sin servidor y sin costo por visita.
- Sin videos propios, sin puntos ni XP, y el estilo Glassboards.
- Una lección por entrega, y nada se publica sin el sí de Fran.

## 10. Límites de este estudio

- **Las páginas de empleos y de programas** se leyeron en el buscador, no en el original. Hay que abrirlas antes de citarlas en una lección.
- **La cobertura juzga títulos y notas**, no lecciones que todavía no existen.
- **Las rondas de AI engineer y de data scientist** salen de guías de terceros, no de las empresas.
- **La ronda con asistente de IA** se apoya solo en lo que publica Meta. Otras empresas pueden no tenerla.
- **La fluidez no se midió en un celular de verdad.** El equipo de prueba no tiene tarjeta gráfica.
- **Nadie más revisó las demostraciones.** Conviene que las lea alguien del área antes de publicarlas.
- **Sueldos y avisos de Chile:** las cifras que aparecieron se contradicen, así que no se usaron.

## 11. Fuentes

Las de cada oficio están al final de [`cobertura.md`](cobertura.md), [`cobertura-ai.md`](cobertura-ai.md) y [`cobertura-ds.md`](cobertura-ds.md). Las de la lección de muestra, dentro de ella.

### Cómo se aprende

| Qué dice | Qué cambia aquí | Fuente |
|---|---|---|
| 52 ingenieros aprendieron una librería: con IA sacaron 50 % en la prueba; a mano, 67 % | Primero se predice qué hará el algoritmo; después se mira qué hizo la IA | [Shen y Tamkin (2026)](https://www.anthropic.com/research/AI-assistance-coding-skills). Leída. Son de Anthropic, que hace Claude |
| Con un chat libre se practicó mejor, pero sin él se rindió 17 % menos | Pistas por pasos, nunca la respuesta de entrada | [Bastani et al. (2025)](https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html). Resumen |
| Animar ayuda poco en promedio (g = 0,23) | Solo se anima cuando el cambio es la idea | [Berney y Bétrancourt (2016)](https://archive-ouverte.unige.ch/unige:92234). Resumen |
| Una transición ayuda a seguir qué cambió en un gráfico | Nada salta | [Heer y Robertson (2007)](https://par.nsf.gov/servlets/purl/10172013). Resumen |
| Practicar con preguntas y espaciar rinde más que releer | Problemas y repaso diario | [Dunlosky et al. (2013)](https://www.aft.org/ae/fall2013/dunlosky). Resumen |
| Explicarse a uno mismo ayuda (g = 0,55) | Ordenar y justificar demostraciones | [Bisra et al. (2018)](https://doi.org/10.1007/s10648-018-9434-x). Resumen |
| Ver la definición de un símbolo al tocarlo acorta la lectura | Cada símbolo tiene su ficha | [Head et al. (2021)](https://arxiv.org/abs/2009.14237). Resumen |

### El mercado

| Dato | Fuente, leída en el buscador |
|---|---|
| 648 avisos de ML engineer: qué piden y cuántos años | [Jobpedia](https://jobpedia.ai/roles/machine-learning-engineer), 90 días hasta el 25-12-2026 |
| 6 % de 2.698 avisos de IA y ML en Estados Unidos es de entrada | [SimpleApply](https://simpleapply.ai/blog/ai-ml-engineer-job-market-2026), 30 días hasta el 15-10-2026 |
| En todos los oficios de Estados Unidos, los avisos de entrada bajaron 7,5 % en un año | [Indeed Hiring Lab](https://www.hiringlab.org/2026/07/23/the-labor-market-is-tilting-toward-seniority/), 23-07-2026 |

### Los errores 1, 5 y 9

- Anthropic: [versiones de la API](https://platform.claude.com/docs/en/api/versioning) y [ventanas de contexto](https://platform.claude.com/docs/en/build-with-claude/context-windows).
- Loshchilov y Hutter (2019): [AdamW](https://arxiv.org/abs/1711.05101).
