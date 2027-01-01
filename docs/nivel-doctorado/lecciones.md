# Las 15 lecciones publicadas, una por una

> Lo escribe `lab/nivel-doctorado/datos/lecciones.py`. No lo edites a mano: cambia ese archivo y vuelve a correrlo.

- **Qué es:** lo que cada lección gana cuando suba de nivel. Es un plan: ninguna lección cambió.
- **Los números** salen de datos reales o de un cálculo que se repite al construir la página.
- **Los papers** se leyeron en el buscador. Hay que abrir cada uno antes de citarlo en la lección.
- **Las 14 de ML, hoy:** de 165 cambios de paso, 66 saltan, 39 se mueven y en 60 el dibujo queda quieto.

## ML 01 · El mapa del ML

| | |
|---|---|
| Corrige | **[Error 2]** En «Los países que faltaban», la recta sale recortada. Su pendiente se ve como 4,35 × 10⁻⁵ en vez de 6,78 × 10⁻⁵. Los mandos de la recta quedan hasta a 52 px de su línea. Las barras del Literary Digest mezclan dos escalas. El ciclo del refuerzo termina en una flecha sin destino. |
| Cómo se mueve hoy | De 13 cambios de paso, 6 saltan, 1 se mueve y en 6 el dibujo queda quieto. |
| Cómo se va a mover | Los mismos puntos pasan de una forma de aprender a otra: su etiqueta aparece, se borra o llega tarde. |
| Qué demuestra | **Cuánto vale una muestra sesgada.** n efectivo = p(1 − p) ÷ error². El tamaño no entra en la fórmula: por eso el Digest vale 6,5 personas. |
| Qué paper lee y rehace | [Meng (2018)](https://www.projecteuclid.org/euclid.aoas/1532743473): 2,3 millones de respuestas voluntarias, con un sesgo mínimo, valen como unas 400 al azar. |
| Falla que trae | **Medir la recta con los mismos países que la ajustaron.** Error 0,39 en esos 27; 2,03 en los 9 que quedaron fuera. |
| Problemas | (1) Tres casos nuevos: di qué forma de aprender usa cada uno y qué dato le falta. (2) Una encuesta web de 500.000 personas falla por 5 puntos. ¿A cuántas al azar equivale? (3) Demuestra que duplicar las respuestas no baja el sesgo. |

## ML 02 · ML engineer o data scientist

| | |
|---|---|
| Corrige | Las barras del examen dibujan el 28 % como si fuera el total. |
| Cómo se mueve hoy | De 10 cambios de paso, 2 saltan y en 8 el dibujo queda quieto. |
| Cómo se va a mover | Al cambiar de rol, cada barra crece o baja desde donde estaba, y se ve qué tarea cambia de manos. |
| Qué demuestra | **No lleva teorema: lleva evidencia.** Cada afirmación sobre un rol cita avisos contados o un estudio, con fecha. |
| Qué paper lee y rehace | [Shankar et al. (2022)](https://arxiv.org/abs/2209.09125): Entrevistaron a 18 ML engineers. Se clasifican tareas reales en velocidad, validación y versiones. |
| Falla que trae | **Un aviso con el título equivocado.** Dice «data scientist» y pide mantener modelos en producción. SQL aparece en 48 % de unos avisos y 18 % de los otros. |
| Problemas | (1) Seis avisos sin título: di de qué rol es cada uno y qué tarea lo delata. (2) Compara tu perfil con un aviso real y elige qué aprender primero. (3) Velocidad y validación chocan en un lanzamiento. Defiende tu decisión en dos minutos. |

## ML 03 · Un proyecto de punta a punta

| | |
|---|---|
| Corrige | **[Error 4]** «Casi todos los distritos valen entre 120.000 y 265.000»: entre esos valores está la mitad. Llama «medio» a lo que son medianas. Dice que aparta el 20 %, y son 105 de 600. |
| Cómo se mueve hoy | De 13 cambios de paso, 3 se mueven y en 10 el dibujo queda quieto. |
| Cómo se va a mover | Una misma tabla recorre los ocho pasos: se parte, se limpia, se ajusta y se mide. Hoy avanza la línea, no los datos. |
| Qué demuestra | **Cuántos casos de prueba hacen falta.** Cota de Hoeffding: 18.445 casos para ±1 punto con un modelo, y 52.984 si comparas mil. |
| Qué paper lee y rehace | [Recht et al. (2019)](https://arxiv.org/abs/1902.10811): Con un test nuevo, los modelos de ImageNet pierden de 11 % a 14 % de acierto. Su orden casi no cambia. |
| Falla que trae | **Elegir las columnas con todos los datos, antes de validar.** En datos al azar parece que te equivocas 1,4 % de las veces. Bien hecho, 54 %: no hay nada que aprender. |
| Problemas | (1) ¿Cuántos casos hacen falta para ±2 puntos? (4.612) (2) Encuentra la fuga en un `Pipeline` que escala antes de partir los datos. (3) Demuestra la cota de la unión y por qué el costo crece con ln k. |

## ML 04 · Las herramientas del ML

| | |
|---|---|
| Corrige | La auditoría no encontró errores en esta lección. Trae un bloque de código SQL: pasa a palabras y a una figura que filtra y agrupa. |
| Cómo se mueve hoy | En los 13 cambios de paso, el dibujo queda quieto. |
| Cómo se va a mover | Al entrenar y al predecir, los números viajan de la tabla al modelo y de vuelta. Hoy cambia el texto. |
| Qué demuestra | **La regla de broadcasting.** Dos formas encajan si, de derecha a izquierda, cada largo es igual o uno de los dos es 1. |
| Qué paper lee y rehace | [Harris et al. (2020)](https://www.nature.com/articles/s41586-020-2649-2): El paper de NumPy en Nature. Se rehace su figura 1: cómo se recorta, se estira y se suma un arreglo. |
| Falla que trae | **Restar una columna (n, 1) a una lista (n,).** NumPy arma 4.128 × 4.128 restas sin avisar. El error pasa de 84,4 a 140,5 mil USD. |
| Problemas | (1) Di la forma del resultado de cinco operaciones antes de correrlas. (2) Explica por qué calcular la tabla entera de una vez le gana a ir fila por fila. (3) Demuestra que ese error mal hecho siempre vale √(var(ŷ) + var(y) + sesgo²). |

## ML 05 · Repaso · Datos

| | |
|---|---|
| Corrige | La auditoría no encontró errores en esta lección. |
| Cómo se mueve hoy | De 11 cambios de paso, 5 se mueven y en 6 el dibujo queda quieto. |
| Cómo se va a mover | Al tapar un dato, su punto se apaga y reaparece donde lo pone cada salida: fuera, sin columna o en el promedio. |
| Qué demuestra | **Rellenar con el promedio.** Si falta una parte p al azar, la desviación y la correlación quedan multiplicadas por √(1 − p). |
| Qué paper lee y rehace | [Matejka y Fitzmaurice (2017)](https://www.research.autodesk.com/publications/same-stats-different-graphs/): Mover los puntos cambia el dibujo entero sin tocar promedio, desviación ni correlación. |
| Falla que trae | **Rellenar el 20 % de los ingresos con el promedio.** La correlación con el precio baja de 0,69 a 0,61, y nada avisa. |
| Problemas | (1) ¿Qué le pasa al promedio, a la mediana y a σ si rellenas con el promedio? (2) Tres tablas con huecos: borra, rellena o marca, y defiende por qué. (3) Demuestra el factor √(1 − p) para la correlación. |

## ML 06 · Álgebra lineal

| | |
|---|---|
| Corrige | **[Error 8]** «Las columnas de V son los componentes principales»: solo si antes restas el promedio de cada columna. |
| Cómo se mueve hoy | De 12 cambios de paso, 4 saltan y en 8 el dibujo queda quieto. |
| Cómo se va a mover | La grilla gira, se estira y vuelve a girar sin cortes. Hoy salta cada vez que cambias de matriz. |
| Qué demuestra | **Eckart–Young.** Cortar la SVD en k da la mejor aproximación de rango k. Hoy la lección lo afirma; aquí se demuestra. |
| Qué paper lee y rehace | [Hu et al. (2021), LoRA](https://arxiv.org/abs/2106.09685): Entrena 10.000 veces menos parámetros en GPT-3, porque al cambio le basta un rango bajo. |
| Falla que trae | **Componentes principales sin centrar.** El primero «explica» el 99,98 % y solo apunta al promedio. El de verdad está a 30°. |
| Problemas | (1) Da las formas de U, Σ y V para una tabla de 600 × 8. (2) ¿Cuántos parámetros entrena LoRA con rango 8 en una capa de 4.096 × 4.096? (3) Demuestra Eckart–Young para k = 1 con la norma de Frobenius. |

## ML 07 · Derivadas y gradientes

| | |
|---|---|
| Corrige | **[Error 6]** «Cero, estás en un mínimo»: también puede ser un máximo o un punto de silla. En «El fondo», el dibujo marca derivada 1,5 y el texto dice 0. |
| Cómo se mueve hoy | De 12 cambios de paso, 6 saltan, 3 se mueven y en 3 el dibujo queda quieto. |
| Cómo se va a mover | La secante se acerca a la tangente cuadro por cuadro mientras h baja de 20 a 0,1. |
| Qué demuestra | **El gradiente es la dirección que más sube.** Sale de Cauchy–Schwarz. Y un grafo muestra por qué ir hacia atrás da todas las derivadas de una pasada. |
| Qué paper lee y rehace | [Baydin et al. (2018)](https://arxiv.org/abs/1502.05767): Las diferencias finitas piden una evaluación por parámetro; el modo inverso, un costo fijo. [Dauphin et al. (2014)](https://arxiv.org/abs/1406.2572): Con muchas dimensiones abundan los puntos de silla, no los mínimos malos. |
| Falla que trae | **Pisar un gradiente en vez de sumarlo.** Si un valor se usa dos veces, sus dos aportes se suman. Pisarlos da la mitad en x · x. |
| Problemas | (1) Deriva a mano una cadena de tres pasos. (2) Recorre hacia atrás un grafo donde un valor se usa dos veces. (3) Deduce el mejor h: cerca de √ε hacia adelante y de ∛ε centrada. |

## ML 08 · Descenso de gradiente

| | |
|---|---|
| Corrige | **[Error 3]** «El camino va directo»: con esa tasa el primer paso sale 32° desviado, y aguanta una tasa mayor. Con η = 0,3 el punto final se dibuja cerca de 0, y w vale −745. «Da 10 pasos» los muestra en medio segundo. |
| Cómo se mueve hoy | De 6 cambios de paso, 3 saltan y 3 se mueven. |
| Cómo se va a mover | Ya está hecho en la muestra: los datos, el error y la ecuación avanzan con un solo reloj. |
| Qué demuestra | **Dos teoremas.** Hasta qué tasa converge, y cuál es la mejor tasa fija. Cada línea de la demostración mueve la figura. |
| Qué paper lee y rehace | [Cohen et al. (2021)](https://arxiv.org/abs/2103.00065): Al entrenar con todos los datos, la curvatura sube hasta rozar 2 ÷ η y se queda. |
| Falla que trae | **Sumar los errores en vez de promediarlos.** El gradiente crece 20.640 veces y el programa diverge. |
| Problemas | (1) Hasta qué tasa converge una parábola. (2) La mejor tasa en un valle, y cuántos pasos cuesta. (3) Ordena la demostración, línea por línea. |

## ML 09 · Entropía y pérdidas

| | |
|---|---|
| Corrige | **[Error 7]** Llama «piso» a la línea base, que hay que superar. El piso de verdad es la entropía, y no se puede superar. |
| Cómo se mueve hoy | De 12 cambios de paso, 4 saltan, 5 se mueven y en 3 el dibujo queda quieto. |
| Cómo se va a mover | El punto recorre la curva de la sorpresa de una zona a la otra, sin cortes. |
| Qué demuestra | **Desigualdad de Gibbs.** La entropía cruzada nunca baja de la entropía, y la diferencia es la divergencia KL. |
| Qué paper lee y rehace | [Guo et al. (2017)](https://arxiv.org/abs/1706.04599): Una red más profunda acierta más y queda peor calibrada. Se rehace su diagrama y se corrige con una temperatura. |
| Falla que trae | **Softmax aplicado dos veces.** Con 10 clases la pérdida no baja de 1,461, aunque el modelo acierte siempre. |
| Problemas | (1) ¿Cuánto debe dar la pérdida sin entrenar, con 7 clases? (1,95) (2) Calcula la pérdida con un logit de 1.000 sin que dé infinito. (3) Demuestra Gibbs a partir de ln x ≤ x − 1. |

## ML 10 · Probabilidad para ML

| | |
|---|---|
| Corrige | El pie dice «barras oscuras» y, en el tema oscuro, son las claras. «y = x² tiene covarianza 0» vale si x es simétrica alrededor de 0. Falta decirlo. |
| Cómo se mueve hoy | De 9 cambios de paso, 7 saltan y en 2 el dibujo queda quieto. |
| Cómo se va a mover | Las casillas de la tabla se apilan hasta formar la marginal, y se estiran hasta llenar la condicional. |
| Qué demuestra | **Cuántos datos nuevos valen n datos parecidos.** n ÷ (1 + (n − 1)ρ). Después, la ley de los grandes números y el teorema del límite central. |
| Qué paper lee y rehace | [Bickel et al. (1975)](https://homepage.stat.uiowa.edu/~mbognar/1030/Bickel-Berkeley.pdf): En seis carreras de Berkeley entró el 44,5 % de los hombres y el 30,4 % de las mujeres. Con la misma mezcla de carreras: 38,7 % y 43,0 %. |
| Falla que trae | **Contar filas del mismo usuario como si fueran independientes.** Con ρ = 0,01, diez mil filas valen 99. |
| Problemas | (1) Saca la marginal y la condicional de la tabla de Berkeley. (2) Ajusta las tasas a la misma mezcla de carreras. (3) Demuestra la fórmula de las filas que valen. |

## ML 11 · Máxima verosimilitud

| | |
|---|---|
| Corrige | La auditoría no encontró errores en esta lección. |
| Cómo se mueve hoy | De 11 cambios de paso, 10 saltan y 1 se mueve. |
| Cómo se va a mover | La campana se desliza sobre los datos y la verosimilitud sube o baja con ella. |
| Qué demuestra | **Maximizar la verosimilitud es minimizar la KL.** Con ruido normal sale el error cuadrático; con ruido de Laplace, el absoluto. |
| Qué paper lee y rehace | [Kendall y Gal (2017)](https://arxiv.org/abs/1703.04977): La red aprende también cuánto duda en cada caso. [Seitzer et al. (2022)](https://arxiv.org/abs/2203.09168): Por qué a veces eso empeora el promedio, y cómo se arregla. |
| Falla que trae | **Olvidar el log σ.** Sin él, la pérdida baja siempre que σ crece. Con él, el mínimo queda en σ = 83,7 mil USD. |
| Problemas | (1) Di qué pérdida corresponde a conteos, a clases y a precios con colas largas. (2) Estima σ con los residuos y dilo en dólares. (3) Demuestra que la mediana minimiza el error absoluto. |

## ML 12 · Bayes y modelos generativos

| | |
|---|---|
| Corrige | **[Error 5]** «Weight decay equivale a un prior gaussiano»: vale con SGD. Con Adam no es lo mismo, y por eso existe AdamW. Dice «1 caros» y se ven comillas de código sin dibujar. |
| Cómo se mueve hoy | De 13 cambios de paso, 6 saltan, 6 se mueven y en 1 el dibujo queda quieto. |
| Cómo se va a mover | El prior y los datos se multiplican punto por punto hasta formar el posterior. |
| Qué demuestra | **Un prior gaussiano da ridge.** Y por qué con Adam el castigo deja de ser parejo. |
| Qué paper lee y rehace | [Loshchilov y Hutter (2019)](https://arxiv.org/abs/1711.05101): AdamW separa el castigo del gradiente. [Ng y Jordan (2001)](https://papers.nips.cc/paper/2001/hash/7b7a53e239400a13bd6be6c91c4f6c4e-Abstract.html): El generativo aprende con menos datos y el discriminativo termina mejor. Hoy la lección dice «no lo medimos»: se mide. |
| Falla que trae | **Castigar también el intercepto.** Con λ = 0,1 la predicción promedio baja de 206,9 a 188,1 mil USD. |
| Problemas | (1) Actualiza un prior Beta con doce casos nuevos. (2) Convierte λ en el ancho del prior: τ² = σ² ÷ λ. (3) Demuestra por qué Adam no castiga igual a todos los pesos. |

## ML 13 · Sesgo y varianza

| | |
|---|---|
| Corrige | **[Error 7]** Aquí «piso» es el ruido; en Entropía es la línea base. Cada idea recibe su propio nombre. Muestra 5.670.245 sin unidad. Se ven comillas de código sin dibujar. |
| Cómo se mueve hoy | De 19 cambios de paso, 7 saltan y 12 se mueven. |
| Cómo se va a mover | Las doce curvas se ajustan a la vista: de una recta tiesa a una curva que persigue cada punto. |
| Qué demuestra | **Por qué el error se parte en tres.** Sesgo² + varianza + ruido. El término cruzado vale cero, y se ve por qué. |
| Qué paper lee y rehace | [Belkin et al. (2019)](https://arxiv.org/abs/1812.11118): El doble descenso, con distritos de California: 89 con 20 parámetros, 791 con 100 y 93 con 4.000. |
| Falla que trae | **Elegir el modelo con el test.** El mejor de 50 modelos que aciertan 80 % parece acertar 86,1 %. |
| Problemas | (1) Dos curvas de aprendizaje: di si faltan datos o flexibilidad. (2) ¿Cuánto se infla el mejor de 10 y de 1.000 modelos? (84,3 % y 88,6 %) (3) Demuestra que el término cruzado vale cero. |

## ML 14 · Repaso · Inferencia

| | |
|---|---|
| Corrige | En dos gráficos, las etiquetas quedan encima de las barras. |
| Cómo se mueve hoy | Los 11 cambios de paso saltan. |
| Cómo se va a mover | Cada muestra cae una por una y el histograma crece con ellas. |
| Qué demuestra | **Qué promete un intervalo de 95 %.** Y cuánto pierde si las filas vienen en grupos: la varianza crece 1 + (m − 1)ρ veces. |
| Qué paper lee y rehace | [Dietterich (1998)](https://web.engr.oregonstate.edu/~tgd/publications/dietterich-approximate-statistical-tests-nc1998.pdf): Cinco pruebas para comparar dos clasificadores, y cuáles ven diferencias que no existen. [Bouthillier et al. (2021)](https://arxiv.org/abs/2103.03098): Cuánto cambia un resultado solo por la semilla y la partición. |
| Falla que trae | **Calcular el intervalo por fila cuando hay grupos.** Con 50 grupos de 20 y ρ = 0,3, el intervalo «de 95 %» acierta 55 %. |
| Problemas | (1) Explica un intervalo sin decir «95 % de probabilidad». (2) Dos modelos en los mismos 4.128 distritos: el error estándar es 0,32 pareado y 1,21 sin parear. ¿Cuál usas? (3) Demuestra el factor 1 + (m − 1)ρ. |

## AI 03 · Cómo funciona un LLM

| | |
|---|---|
| Corrige | **[Error 1]** Con temperatura 0 «responde igual cada vez»: no hay garantía, y la API de Claude rechaza ese ajuste desde la versión 2026-10-21. **[Error 9]** La ventana también incluye lo que el modelo escribe. Hoy la mayoría de los modelos de Claude llega a 1 millón de tokens. Quedó una frase de otra versión: «también inventa ingredientes». Dice 75 % donde los porcentajes de la figura suman 73 %. |
| Cómo se mueve hoy | De 7 cambios de paso, 1 salta, 2 se mueven y en 4 el dibujo queda quieto. |
| Cómo se va a mover | Cada token que entra empuja a los demás en la ventana. Leer y escribir se ven a su ritmo real. |
| Qué demuestra | **Qué hace la temperatura en los extremos.** Cerca de 0 gana siempre el mayor; al crecer, todos empatan. En el medio, la entropía solo sube. |
| Qué paper lee y rehace | [Holtzman et al. (2020)](https://arxiv.org/abs/1904.09751): Elegir siempre lo más probable da texto repetido. Top-p corta la cola y lo evita. |
| Falla que trae | **Dividir por T las probabilidades y no los logits.** Al normalizar se cancela: el token más probable queda en 69 % con cualquier T. |
| Problemas | (1) Calcula cuántos tokens te quedan para la respuesta. (2) Elige top-p para un clasificador y para un correo, y defiéndelo. (3) Demuestra que la entropía sube con T. |
