# Cobertura: lo que necesita un ML engineer, y dónde lo enseña Academy

> Generado por `lab/nivel-doctorado/datos/cobertura.py`. No se edita a mano.
>
> Juzga el **temario** por sus títulos y sus notas de origen, no las lecciones escritas: al 2027-01-01 hay 14 de ML publicadas.

**153 temas:** 88 cubiertos, 47 a medias y 18 que faltan.

- **Cubierto:** una lección esencial lo nombra o lo contiene.
- **A medias:** es optativo, está de paso, o vive en otro curso sin un puente desde ML.
- **Falta:** ninguna lección lo nombra.

**Lo que ya se puede estudiar** (14 lecciones de ML publicadas): 10 temas completos y 5 a medias.

**Sin código literal.** Fran decidió el 2027-01-01 que el curso no enseña a escribir código: se entiende el algoritmo y cómo trabaja la IA que lo escribe. Por eso escribir a mano, que piden algunas entrevistas, queda fuera de esta lista. La medición anterior daba 84 cubiertos: la diferencia es el criterio, no lecciones nuevas.

**Cómo leer «quién lo pide».** Sale de índices, temarios, guías de examen y resúmenes del buscador. Falta abrir cada original antes de citarlo en una lección.

**El arreglo:** 28 lecciones nuevas (15 para que te contraten, 12 para el nivel de doctorado y 1 para después), 5 repasos con puente, 9 optativas que pasan a esenciales y 8 lecciones que se amplían.

## Matemática y estadística

9 de 16 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Álgebra lineal, valores propios y SVD | CMU, Stanford CS229, Géron | ✅ Cubierto | ML: Álgebra lineal: los datos como matriz, y la SVD | — |
| Gradiente y regla de la cadena | Géron, Stanford CS229, Clozo | ✅ Cubierto | ML: Derivadas, gradientes y la regla de la cadena | — |
| Jacobiano y hessiano | CMU, Prince | ◐ A medias | ML: Derivadas, gradientes y la regla de la cadena | Se amplía: «Derivadas, gradientes y la regla de la cadena» |
| Descenso de gradiente | Géron, Chang | ✅ Cubierto | ML: Descenso de gradiente: cómo aprende casi todo modelo | — |
| Tasas de convergencia y aceleración | CMU | ◐ A medias | ML: Descenso de gradiente: cómo aprende casi todo modelo; ML: Optimizadores: SGD, momentum y Adam | Lección nueva: «Qué tan rápido converge: tasas, aceleración y SGD» |
| Convexidad, dualidad y KKT | CMU | ✗ Falta | — | Lección nueva: «Convexidad, dualidad y condiciones KKT» |
| Segundo orden: Newton y cuasi-Newton | CMU | ✗ Falta | — | Lección nueva: «Segundo orden y precisión: Newton, condicionamiento y punto flotante» |
| Estabilidad numérica y punto flotante | Clozo | ◐ A medias | ML: Entropía, entropía cruzada y KL: de dónde salen las funciones de pérdida | Lección nueva: «Segundo orden y precisión: Newton, condicionamiento y punto flotante» |
| Probabilidad y distribuciones | Oferta de ML Jr, CMU 36-705 | ✅ Cubierto | ML: Repaso: probabilidad y distribuciones; DS: Probabilidad, variables aleatorias y distribuciones | — |
| Grandes números y teorema central del límite | CMU 36-705 | ✅ Cubierto | DS: Muestreo, estimadores, sesgo y varianza | — |
| Concentración: Hoeffding y Bernstein | CMU 36-705, Stanford CS229M | ✗ Falta | — | Lección nueva: «Del error que ves al que importa: riesgo, concentración y PAC» |
| Máxima verosimilitud y MAP | Stanford CS229, CMU 36-705 | ✅ Cubierto | ML: Máxima verosimilitud: de dónde sale la función de pérdida; ML: Bayes y modelos generativos | — |
| Información de Fisher, Cramér–Rao y asintótica | CMU 36-705 | ✗ Falta | — | Lección nueva: «Qué tan bien se puede estimar: Fisher, Cramér–Rao y asintótica» |
| Intervalos, tests y p-valor | Oferta de ML Jr, CMU 36-705 | ✅ Cubierto | ML: Repaso: muestreo, intervalos, tests y bootstrap; DS: Intervalos de confianza, tests de hipótesis y p-valor | — |
| Bootstrap y pruebas múltiples | CMU 36-705 | ✅ Cubierto | DS: Bootstrap: medir la incertidumbre remuestreando; DS: Muchas pruebas a la vez: tasa de falsos descubrimientos y tests de permutación | — |
| Entropía, entropía cruzada y KL | Géron, Prince | ✅ Cubierto | ML: Entropía, entropía cruzada y KL: de dónde salen las funciones de pérdida | — |

## Teoría e inferencia

3 de 12 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Riesgo empírico y aprendizaje PAC | CMU, Stanford CS229M | ✗ Falta | — | Lección nueva: «Del error que ves al que importa: riesgo, concentración y PAC» |
| Dimensión VC y complejidad de Rademacher | CMU 36-705, Stanford CS229M | ✗ Falta | — | Lección nueva: «Cuánto puede aprender un modelo: VC y Rademacher» |
| Sesgo, varianza y curvas de aprendizaje | Stanford CS229, Géron | ✅ Cubierto | ML: Sesgo, varianza y curvas de aprendizaje | — |
| Doble descenso | Prince | ◐ A medias | ML: Sesgo, varianza y curvas de aprendizaje | Lección nueva: «Más parámetros que datos: doble descenso, sesgo implícito y NTK» |
| Sesgo implícito y NTK | Stanford CS229M, Prince | ✗ Falta | — | Lección nueva: «Más parámetros que datos: doble descenso, sesgo implícito y NTK» |
| Aprendizaje en línea y arrepentimiento | CMU | ◐ A medias | DS: Explorar o explotar: bandits y Thompson sampling | Lección nueva: «Predecir clics: anuncios, calibración y exploración» |
| Inferencia bayesiana | CMU 36-705 | ✅ Cubierto | DS: Inferencia bayesiana: actualizar lo que crees con evidencia | — |
| Modelos gráficos probabilísticos | CMU | ✗ Falta | — | Lección nueva: «Modelos gráficos: qué depende de qué» |
| EM, ELBO e inferencia variacional | Stanford CS229, CMU | ◐ A medias | ML: Clustering: k-medias, jerárquico, DBSCAN y mezclas gaussianas; ML: Autoencoders y VAE (optativa) | Lección nueva: «EM, ELBO e inferencia variacional» |
| Monte Carlo y MCMC | CMU | ◐ A medias | DS: Simular para decidir: Monte Carlo | Lección nueva: «MCMC y procesos gaussianos: incertidumbre de verdad» |
| Procesos gaussianos | CMU | ✗ Falta | — | Lección nueva: «MCMC y procesos gaussianos: incertidumbre de verdad» |
| Causalidad, confusores y uplift | Oferta de ML Jr | ✅ Cubierto | ML: Repaso: econometría e inferencia causal; DS: Correlación no es causalidad: confusores y experimentos; DS: Personalizar: segmentar clientes y medir el efecto real (uplift) | — |

## ML clásico

14 de 16 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Regresión lineal, supuestos y diagnóstico | Oferta de ML Jr, Géron | ✅ Cubierto | ML: Regresión lineal: predecir y explicar un número; ML: MCO por dentro: coeficientes, tests t y F, y tipos de predicción; ML: Diagnosticar el modelo: normalidad, heteroscedasticidad y autocorrelación | — |
| Ridge, LASSO y elegir variables | Géron, Stanford CS229 | ✅ Cubierto | ML: Ridge, LASSO, PCR y PLS: muchas variables sin perder el control; ML: Colinealidad y elegir variables: AIC, BIC, forward, backward y stepwise | — |
| Modelos lineales generalizados | Stanford CS229 | ✅ Cubierto | ML: Más allá de la recta: regresión polinomial y modelos lineales generalizados | — |
| Regresión logística | Géron, Chang | ✅ Cubierto | ML: Regresión logística: predecir una categoría con probabilidad | — |
| kNN y Naive Bayes | Stanford CS229 | ✅ Cubierto | ML: kNN y Naive Bayes | — |
| SVM y kernels | CMU, Stanford CS229 | ✅ Cubierto | ML: SVM: margen máximo, kernels y regresión con SVM | — |
| Árboles, random forest y boosting | Géron, Chang, CMU | ✅ Cubierto | ML: Árboles de decisión; ML: Ensambles: random forest, boosting y XGBoost | — |
| Clustering y mezclas gaussianas | Géron, Stanford CS229 | ✅ Cubierto | ML: Clustering: k-medias, jerárquico, DBSCAN y mezclas gaussianas | — |
| PCA, t-SNE y UMAP | Géron, Stanford CS229 | ✅ Cubierto | ML: Reducción de dimensiones: PCA, t-SNE y UMAP | — |
| Detección de anomalías | Oferta de ML Jr | ✅ Cubierto | ML: Detección de anomalías: encontrar lo raro antes de que falle | — |
| Crear, codificar y escalar features | AWS MLA-C02, Géron, Chang | ✅ Cubierto | ML: Features: crear, codificar y escalar para el modelo | — |
| Validación cruzada, fuga y baseline | Géron, Huyen | ✅ Cubierto | ML: Regularización y validación cruzada; ML: La fuga de datos y el baseline | — |
| Datos faltantes, duplicados y outliers | AWS MLA-C02, Oferta de ML Jr | ✅ Cubierto | ML: Repaso: datos, limpieza y exploración; DS: Limpieza y calidad: faltantes, duplicados, outliers y unidades | — |
| Etiquetar: calidad, supervisión débil y aprendizaje activo | AWS MLA-C02, Huyen | ✗ Falta | — | Lección nueva: «Etiquetar bien: acuerdo, supervisión débil y aprendizaje activo» |
| Series de tiempo y pronóstico | Google PMLE, Oferta de ML Jr, Géron | ✅ Cubierto | ML: ARIMA y SARIMA: identificar, ajustar, diagnosticar y predecir; ML: Validar un pronóstico: walk-forward, persistencia e intervalos; ML: Pronosticar con ML: rezagos, ventanas y XGBoost | — |
| Pronóstico probabilístico | Géron | ◐ A medias | ML: Pronóstico probabilístico: un rango, no un número (optativa) | Pasa a esencial: «Pronóstico probabilístico: un rango, no un número» |

## Recomendar y buscar

1 de 6 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Filtrado colaborativo y factorización | Oferta de ML Jr, Chang, Géron | ✅ Cubierto | ML: Sistemas de recomendación | — |
| Dos torres, candidatos y ranking | Aminian y Xu | ◐ A medias | ML: Sistemas de recomendación | Lección nueva: «Recomendar a escala: dos torres, candidatos y ranking» |
| Aprender a ordenar | Aminian y Xu | ✗ Falta | — | Lección nueva: «Aprender a ordenar: búsqueda, NDCG, MAP y MRR» |
| Métricas de orden: NDCG, MAP y MRR | Aminian y Xu | ✗ Falta | — | Lección nueva: «Aprender a ordenar: búsqueda, NDCG, MAP y MRR» |
| Predicción de clics y anuncios | Aminian y Xu | ✗ Falta | — | Lección nueva: «Predecir clics: anuncios, calibración y exploración» |
| Explorar o explotar: bandits | Huyen | ◐ A medias | DS: Explorar o explotar: bandits y Thompson sampling | Lección nueva: «Predecir clics: anuncios, calibración y exploración» |

## Evaluar y experimentar

9 de 12 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Métricas de clasificación y umbral | Géron, Chang | ✅ Cubierto | ML: Métricas y umbral de decisión; DS: Decidir con un modelo: costos, umbrales y valor esperado | — |
| Métricas de regresión y pronóstico | Géron | ✅ Cubierto | ML: Regresión lineal: predecir y explicar un número; ML: Validar un pronóstico: walk-forward, persistencia e intervalos | — |
| Clases desbalanceadas | AWS MLA-C02, Huyen | ✅ Cubierto | ML: Clases desbalanceadas | — |
| Calibración | Criterio propio | ✅ Cubierto | ML: Probabilidades en las que se puede confiar: calibración | — |
| Análisis de errores por grupo | Géron, Huyen | ✅ Cubierto | ML: Análisis de errores: dónde y por qué falla el modelo | — |
| Comparar modelos: semillas y significancia | NeurIPS | ✅ Cubierto | ML: Comparar modelos con estadística: semillas, ablaciones y significancia | — |
| A/B: potencia y tamaño de muestra | Google PMLE, Huyen | ✅ Cubierto | ML: Lanzar sin miedo: A/B, canary y volver atrás; DS: Experimentar en serio: potencia, tamaño de muestra y métricas guardianas | — |
| Explicar un modelo: SHAP | Google PMLE, AWS MLA-C02, Oferta de ML Jr | ✅ Cubierto | ML: Explicar un modelo: importancia de features y SHAP | — |
| Equidad y sesgo | Google PMLE, AWS MLA-C02 | ✅ Cubierto | ML: IA responsable en producción: sesgo, privacidad y seguridad | — |
| Robustez y ataques a un modelo | Google PMLE | ◐ A medias | ML: IA responsable en producción: sesgo, privacidad y seguridad | Se amplía: «IA responsable en producción: sesgo, privacidad y seguridad» |
| Ley de IA y ficha del modelo | Criterio propio | ◐ A medias | ML: IA responsable en producción: sesgo, privacidad y seguridad; DS: Ética de datos y privacidad | Se amplía: «IA responsable en producción: sesgo, privacidad y seguridad» |
| Evaluar modelos de lenguaje | AI Open Roles, AWS MLA-C02, Microsoft AI-300 | ◐ A medias | AI: Evaluar modelos de lenguaje; AI: Primeros evals: saber si funciona | Repaso: evaluar modelos de lenguaje |

## Deep learning

15 de 22 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| MLP y backpropagation | Géron, Chang, Clozo | ✅ Cubierto | ML: De la neurona a la red: perceptrón y MLP; ML: Backpropagation | — |
| SGD, momentum, Adam y AdamW | Géron, Prince | ✅ Cubierto | ML: Optimizadores: SGD, momentum y Adam | — |
| Inicialización y normalización | Géron, Prince | ✅ Cubierto | ML: Inicialización y normalización | — |
| Dropout, weight decay y augmentation | Géron, AWS MLA-C02 | ✅ Cubierto | ML: Regularizar una red: dropout, weight decay y augmentation | — |
| Learning rate, calendario e hiperparámetros | Géron, AWS MLA-C02, Microsoft AI-300 | ✅ Cubierto | ML: El learning rate y su calendario; ML: Buscar hiperparámetros con método | — |
| Diagnosticar un entrenamiento | AWS MLA-C02, Géron | ✅ Cubierto | ML: Diagnosticar un entrenamiento por sus curvas | — |
| PyTorch: entender el bucle completo | Jobpedia, AI Open Roles, 504 avisos, Clozo | ✅ Cubierto | ML: PyTorch y tensores, para dirigir al agente; ML: El ciclo de entrenamiento: épocas, lotes e iteraciones | — |
| TensorFlow y JAX: leerlos y traducirlos | Jobpedia | ◐ A medias | ML: PyTorch y tensores, para dirigir al agente | Se amplía: «PyTorch y tensores, para dirigir al agente» |
| Precisión mixta y checkpointing | Géron | ◐ A medias | ML: Entrenar más rápido y más barato: precisión mixta y más (optativa) | Pasa a esencial: «Entrenar más rápido y más barato: precisión mixta y más» |
| CNN y transfer learning | Géron, Oferta de ML Jr | ✅ Cubierto | ML: Redes convolucionales: de AlexNet a ResNet; ML: Transfer learning y fine-tuning | — |
| Detección, segmentación y pose | Géron, Oferta de ML Jr | ✅ Cubierto | ML: Computer vision: detección (YOLO, Detectron2), segmentación y pose | — |
| ViT y modelos multimodales | Géron | ✅ Cubierto | ML: Transformers de visión y modelos multimodales | — |
| RNN, LSTM y GRU | Géron | ✅ Cubierto | ML: Secuencias: RNN, LSTM y GRU | — |
| Embeddings de texto | Géron, AWS MLA-C02 | ✅ Cubierto | ML: Lenguaje: del texto a los embeddings, y textos parecidos | — |
| Atención y Transformer | Géron, Clozo, Stanford CS336 | ✅ Cubierto | ML: Atención y el Transformer, a fondo | — |
| Autoencoders y VAE | Géron, Prince | ◐ A medias | ML: Autoencoders y VAE (optativa) | Pasa a esencial: «Autoencoders y VAE» |
| GAN y difusión | Géron, Prince, CMU | ◐ A medias | ML: GANs y modelos de difusión (optativa) | Pasa a esencial: «GANs y modelos de difusión» |
| Autosupervisado y contrastivo | Stanford CS229 | ◐ A medias | ML: Transformers de visión y modelos multimodales | Lección nueva: «Aprender sin etiquetas: autosupervisado y contrastivo» |
| Redes en grafos | Prince | ✗ Falta | — | Lección nueva: «Redes en grafos: cuando los datos están conectados» |
| Audio y señales | AWS MLA-C02 | ◐ A medias | ML: Señales: filtrar y ver frecuencias con Fourier y wavelets; AI: Voz, imagen y video (optativa) | Se amplía: «Señales: filtrar y ver frecuencias con Fourier y wavelets» |
| Refuerzo: MDP y Q-learning | Stanford CS229, Géron, Chang | ✅ Cubierto | ML: Decidir paso a paso: procesos de decisión de Markov; ML: Aprendizaje por refuerzo desde la base: valor, política y Q-learning | — |
| Refuerzo profundo | CMU, Géron, 504 avisos | ✅ Cubierto | ML: Refuerzo profundo: policy gradients, métodos de valor y actor-critic | — |

## Modelos de lenguaje

5 de 12 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Tokenizar: BPE | Stanford CS336, Clozo | ✅ Cubierto | ML: Construir un tokenizador: BPE | — |
| Pre-entrenar y preparar los datos | Stanford CS336 | ✅ Cubierto | ML: Pre-entrenar un modelo de lenguaje desde cero; ML: Datos para pre-entrenar: filtrar, deduplicar y mezclar | — |
| Leyes de escala | Stanford CS336 | ✅ Cubierto | ML: Leyes de escala: datos, parámetros y cómputo | — |
| Mezcla de expertos y otras arquitecturas | Stanford CS336 | ◐ A medias | ML: Arquitectura a escala: mezcla de expertos y alternativas a la atención (optativa) | Pasa a esencial: «Arquitectura a escala: mezcla de expertos y alternativas a la atención» |
| Fine-tuning: SFT y LoRA | 504 avisos, Google PMLE, AWS MLA-C02 | ✅ Cubierto | ML: Repaso: SFT, DPO y LoRA; AI: De modelo base a asistente: SFT; AI: Fine-tuning eficiente: LoRA, y cuándo no | — |
| RLHF, DPO y recompensas verificables | 504 avisos, Stanford CS336 | ✅ Cubierto | ML: Refuerzo para modelos de lenguaje: de RLHF a recompensas verificables; AI: Preferencias: RLHF y DPO | — |
| Destilación | Stanford CS336 | ◐ A medias | ML: Destilación: un modelo grande le enseña a uno chico (optativa) | Pasa a esencial: «Destilación: un modelo grande le enseña a uno chico» |
| RAG y búsqueda vectorial | AWS MLA-C02, Microsoft AI-300 | ◐ A medias | ML: Operar IA generativa en producción, lo justo; AI: Embeddings y bases vectoriales | Repaso: RAG y bases vectoriales |
| Agentes, herramientas y contexto | AI Open Roles, AWS MLA-C02, Google PMLE | ◐ A medias | ML: Operar IA generativa en producción, lo justo; AI: Tool calling: el modelo pide y tu código ejecuta; AI: Context engineering | Repaso: agentes, herramientas y contexto |
| Seguridad: inyección y barandas | AWS MLA-C02 | ◐ A medias | ML: Operar IA generativa en producción, lo justo; AI: Seguridad del agente | Repaso: agentes, herramientas y contexto |
| Servir un LLM: KV cache y lotes | 504 avisos, Clozo | ◐ A medias | AI: Servir un LLM: prefill, decode y KV cache; AI: Muchos usuarios: batching y memoria GPU | Repaso: servir un LLM (KV cache, lotes y cuantización) |
| Interpretabilidad | Criterio propio | ◐ A medias | ML: Explicar un modelo: importancia de features y SHAP; AI: Interpretabilidad mecanicista (optativa) | Se amplía: «Explicar un modelo: importancia de features y SHAP» |

## Algoritmos y trabajar con IA

4 de 13 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Python: para qué sirve y qué le pides a la IA | Jobpedia, AI Open Roles, Oferta de ML Jr | ✅ Cubierto | ML: Las herramientas: Python, notebooks, scikit-learn, PyTorch, SQL y R; AI: Python como lenguaje técnico | — |
| Tensores, formas y cálculo sin bucles | Oferta de ML Jr, Clozo | ✅ Cubierto | ML: PyTorch y tensores, para dirigir al agente; DS: Pandas como operaciones | — |
| Arreglos, hash, punteros y ventanas | Oferta de ML Jr, Meta, Amazon, Chang | ◐ A medias | ML: La entrevista de código: estructuras de datos, algoritmos y SQL en pseudocódigo | Lección nueva: «Cómo piensa un algoritmo I: buscar, ordenar y recordar, con su costo» |
| Árboles, grafos, heaps y programación dinámica | Meta, Amazon | ◐ A medias | ML: La entrevista de código: estructuras de datos, algoritmos y SQL en pseudocódigo | Lección nueva: «Cómo piensa un algoritmo II: árboles, grafos y programación dinámica» |
| Seguir backprop y atención paso a paso | Clozo, Stanford CS336 | ✅ Cubierto | ML: Backpropagation; ML: Atención y el Transformer, a fondo | — |
| Cómo resuelve Claude un problema de ML | Meta | ◐ A medias | AI: El loop del agente: turnos, pasos y quién decide terminar; AI: Tu primer agente de código | Lección nueva: «Cómo resuelve Claude un problema de ML: plan, pasos y comprobación» |
| Por qué Claude decide lo que decide | Criterio propio | ◐ A medias | AI: Razonamiento: RLVR (optativa); AI: Interpretabilidad mecanicista (optativa) | Lección nueva: «Por qué Claude elige una respuesta, y cuándo no creerle su explicación» |
| Encontrar por qué un resultado está mal | Clozo, Meta | ◐ A medias | ML: Diagnosticar un entrenamiento por sus curvas; AI: Verificar y preparar tu repo para el agente | Lección nueva: «Auditar un resultado de Claude: de la cifra rara a la causa» |
| Terminal, Linux y entornos | Criterio propio | ◐ A medias | ML: Las herramientas: Python, notebooks, scikit-learn, PyTorch, SQL y R | Se amplía: «Las herramientas: Python, notebooks, scikit-learn, PyTorch, SQL y R» |
| Código modular: del notebook a un paquete | AWS MLA-C02, Oferta de ML Jr | ◐ A medias | ML: El ciclo de vida de un modelo en una empresa | Lección nueva: «Probar un sistema de ML: código, datos y modelo» |
| SQL avanzado | Jobpedia, Oferta de ML Jr, Chang | ✅ Cubierto | ML: Requisito: gestionar datos a escala (SQL avanzado, warehouse, ETL, Spark y la nube); DS: SQL avanzado: funciones de ventana, CTE y optimizar consultas | — |
| Git y revisión de código | Microsoft AI-300 | ◐ A medias | AI: Git y GitHub para dirigir al agente | Repaso: git, ramas y revisión de código |
| Pruebas de código, datos y modelo | Huyen, Google PMLE | ◐ A medias | ML: CI/CD/CT: probar, desplegar y reentrenar de forma automática; DS: Validar datos: tests de calidad y contratos que avisan antes de que algo se rompa | Lección nueva: «Probar un sistema de ML: código, datos y modelo» |

## Datos a escala

7 de 8 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| ETL, warehouse y lake | AWS MLA-C02, Oferta de ML Jr | ✅ Cubierto | ML: Requisito: gestionar datos a escala (SQL avanzado, warehouse, ETL, Spark y la nube); DS: ETL y ELT: mover y transformar datos con pipelines programados; DS: Data warehouse, data lake y lakehouse: dónde viven los datos de una empresa | — |
| Spark | 504 avisos, AWS MLA-C02, Oferta de ML Jr | ✅ Cubierto | ML: Requisito: gestionar datos a escala (SQL avanzado, warehouse, ETL, Spark y la nube); DS: Spark y PySpark: datos que no caben en un computador | — |
| Streaming y colas | AWS MLA-C02, Oferta de ML Jr | ✅ Cubierto | ML: Streaming y colas de mensajes: datos que llegan en tiempo real | — |
| Calidad y contratos de datos | AWS MLA-C02, Google PMLE | ✅ Cubierto | DS: Validar datos: tests de calidad y contratos que avisan antes de que algo se rompa; ML: Repaso: datos, limpieza y exploración | — |
| Feature store y desfase entre entrenar y servir | AWS MLA-C02, Google PMLE, Huyen | ✅ Cubierto | ML: Feature store, y el desfase entre entrenar y servir | — |
| Versiones y linaje de datos | Google PMLE, Microsoft AI-300 | ✅ Cubierto | ML: Seguir experimentos y versionar datos y modelos | — |
| Privacidad diferencial y federado | Criterio propio | ◐ A medias | DS: Privacidad diferencial: publicar datos sin exponer a nadie (optativa) | Se amplía: «Privacidad diferencial: publicar datos sin exponer a nadie» |
| Datos personales y anonimización | AWS MLA-C02, Google PMLE | ✅ Cubierto | ML: IA responsable en producción: sesgo, privacidad y seguridad; DS: Ética de datos y privacidad | — |

## Producción

10 de 18 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Ciclo de vida de un modelo | Microsoft AI-300, Huyen | ✅ Cubierto | ML: El ciclo de vida de un modelo en una empresa | — |
| Servir por lotes y en línea | Google PMLE, AWS MLA-C02, Huyen | ✅ Cubierto | ML: Empaquetar y servir: serializar, contenedores y API, por lotes o en línea | — |
| Docker y APIs | Jobpedia, Oferta de ML Jr, AWS MLA-C02 | ✅ Cubierto | ML: Repaso: Docker y CI/CD; ML: Empaquetar y servir: serializar, contenedores y API, por lotes o en línea | — |
| Kubernetes y autoescalado | Jobpedia, 504 avisos, AWS MLA-C02 | ◐ A medias | AI: Sistemas distribuidos, lo justo (optativa) | Lección nueva: «Kubernetes para ML, lo justo: réplicas, GPU y autoescalado» |
| Seguir experimentos y registrar modelos | Microsoft AI-300, Google PMLE, AWS MLA-C02 | ✅ Cubierto | ML: Seguir experimentos y versionar datos y modelos | — |
| Orquestar pipelines | Google PMLE, AWS MLA-C02, Oferta de ML Jr | ✅ Cubierto | ML: Pipelines de ML: orquestar datos, entrenamiento y despliegue | — |
| CI/CD y reentrenamiento automático | Google PMLE, AWS MLA-C02, Microsoft AI-300, Oferta de ML Jr | ✅ Cubierto | ML: CI/CD/CT: probar, desplegar y reentrenar de forma automática; ML: Cerrar el ciclo: recoger lo que pasa y reentrenar | — |
| Deriva y monitoreo | Google PMLE, AWS MLA-C02, Microsoft AI-300, Huyen | ✅ Cubierto | ML: Monitorear un modelo vivo: deriva de datos y de concepto | — |
| Shadow, canary y volver atrás | Google PMLE, AWS MLA-C02, Huyen | ✅ Cubierto | ML: Lanzar sin miedo: A/B, canary y volver atrás | — |
| Hacer más chico y rápido un modelo | 504 avisos, Google PMLE | ◐ A medias | AI: Cuantización a fondo: 8 y 4 bits, GGUF, y cómo medir lo que se pierde | Lección nueva: «Inferencia rápida: exportar, cuantizar, podar y llevar al dispositivo» |
| Modelos en el dispositivo | Google PMLE | ◐ A medias | ML: Contar repeticiones y corregir en vivo | Lección nueva: «Inferencia rápida: exportar, cuantizar, podar y llevar al dispositivo» |
| Entrenar en varias GPU | 504 avisos, AWS MLA-C02, Google PMLE, Stanford CS336 | ◐ A medias | ML: GPU y memoria: dónde se va el tiempo; ML: Entrenar en muchas GPUs: paralelismo (optativa) | Pasa a esencial: «Entrenar en muchas GPUs: paralelismo» |
| Elegir hardware y cuidar el costo | Google PMLE, AWS MLA-C02 | ◐ A medias | ML: GPU y memoria: dónde se va el tiempo; ML: Diseñar un sistema de ML: requisitos, costo, latencia y escala | Lección nueva: «Hardware y costo: CPU, GPU, TPU y la cuenta de la nube» |
| Infraestructura como código | AWS MLA-C02, Microsoft AI-300, Oferta de ML Jr | ◐ A medias | ML: Infraestructura como código, lo justo (optativa) | Pasa a esencial: «Infraestructura como código, lo justo» |
| Seguridad, permisos y confiabilidad | AWS MLA-C02, Oferta de ML Jr | ◐ A medias | ML: DevSecOps y SRE para ML, lo justo (optativa) | Pasa a esencial: «DevSecOps y SRE para ML, lo justo» |
| Operar IA generativa | Microsoft AI-300, AWS MLA-C02, Google PMLE | ✅ Cubierto | ML: Operar IA generativa en producción, lo justo | — |
| Entrenar y servir en GCP | Google PMLE, Oferta de ML Jr | ✅ Cubierto | ML: El mapa de GCP para ML: la plataforma de ML y cómo se conecta con los datos; ML: Entrenar, registrar, servir y monitorear en GCP | — |
| Entrenar y servir en AWS | Jobpedia, AWS MLA-C02 | ✗ Falta | — | Lección nueva: «El mapa de AWS, si ya sabes GCP» |

## Diseñar sistemas

3 de 8 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Método: objetivo, datos, modelo, servicio y monitoreo | Aminian y Xu, Huyen, Chang | ✅ Cubierto | ML: Diseñar un sistema de ML: requisitos, costo, latencia y escala | — |
| Estimar costo, latencia y escala | Huyen | ✅ Cubierto | ML: Diseñar un sistema de ML: requisitos, costo, latencia y escala | — |
| Caso: feed y recomendación | Aminian y Xu, Oferta de ML Jr | ◐ A medias | ML: Casos de industria: fallas, precios, personalización y combustible (optativa) | Lección nueva: «Casos de diseño I: feed, búsqueda y anuncios» |
| Caso: búsqueda y anuncios | Aminian y Xu | ✗ Falta | — | Lección nueva: «Casos de diseño I: feed, búsqueda y anuncios» |
| Caso: fraude y fallas | Oferta de ML Jr | ◐ A medias | ML: Detección de anomalías: encontrar lo raro antes de que falle; ML: Casos de industria: fallas, precios, personalización y combustible (optativa) | Lección nueva: «Casos de diseño II: fraude, moderación y un asistente con RAG» |
| Caso: moderar contenido | Aminian y Xu | ✗ Falta | — | Lección nueva: «Casos de diseño II: fraude, moderación y un asistente con RAG» |
| Caso: asistente con RAG | AWS MLA-C02, Microsoft AI-300 | ◐ A medias | AI: Por qué RAG: darle conocimiento al modelo sin cargarlo todo | Lección nueva: «Casos de diseño II: fraude, moderación y un asistente con RAG» |
| Caso: pronóstico en producción | Oferta de ML Jr, Google PMLE | ✅ Cubierto | ML: Pronosticar con ML: rezagos, ventanas y XGBoost; ML: Monitorear un modelo vivo: deriva de datos y de concepto | — |

## Investigar y trabajar

8 de 10 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Leer y reproducir un paper | CMU, Stanford CS336 | ✅ Cubierto | ML: Repaso: leer, reproducir y publicar papers; AI: Leer papers y armar tu mapa, verificando contra la fuente; AI: Reproducir un paper | — |
| Leer y escribir una demostración | CMU 36-705, Stanford CS229M | ✗ Falta | — | Lección nueva: «Del error que ves al que importa: riesgo, concentración y PAC» |
| Ablaciones y estudio reproducible | NeurIPS | ✅ Cubierto | ML: Comparar modelos con estadística: semillas, ablaciones y significancia; DS: Un estudio que otro puede repetir: pre-registro, datos y código abiertos | — |
| Escribir y publicar | NeurIPS | ✅ Cubierto | ML: Repaso: leer, reproducir y publicar papers; AI: Elegir un problema, escribir y publicar (optativa) | — |
| Proyecto propio en producción | Oferta de ML Jr, Huyen | ✅ Cubierto | ML: Entrenar, registrar, servir y monitorear en GCP; ML: Un proyecto de ML de punta a punta: del problema al modelo vivo | — |
| CV y portafolio | Chang | ✅ Cubierto | ML: Tu CV y tu portafolio de ML | — |
| Entrevista de fundamentos de ML | Amazon, Chang | ✅ Cubierto | ML: La entrevista técnica: algoritmos, entrenamiento y despliegue | — |
| Entrevista conductual con STAR | Meta, Amazon, Chang | ✅ Cubierto | ML: Comunicar a no técnicos y la entrevista conductual | — |
| Inglés técnico, leído y hablado | Oferta de ML Jr | ◐ A medias | ML: Repaso: leer, reproducir y publicar papers | Se amplía: «La entrevista técnica: algoritmos, entrenamiento y despliegue» |
| Explicar a quien no es técnico | Oferta de ML Jr | ✅ Cubierto | ML: Comunicar a no técnicos y la entrevista conductual; DS: Contar hallazgos y discutirlos con quienes deciden | — |

## Calendario 2027: la salida de Industria

Desde el 04-01-2027, a tres lecciones por semana. Se postula desde el 06-09-2027.

| Etapa | Lecciones esenciales | Semanas | Desde | Hasta | Terminas con |
|---|---|---|---|---|---|
| Bases | 21 | 7 | 2027-01-04 | 2027-02-21 | Explicas un paso de descenso y cómo lo resolvió Claude |
| ML clásico y recomendar | 30 | 10 | 2027-02-22 | 2027-05-02 | Comparas tu pronóstico solar con una regla simple |
| Deep learning | 23 | 8 | 2027-05-03 | 2027-06-27 | Diriges el entrenamiento de una red y explicas por qué aprende |
| Producción y diseño | 24 | 8 | 2027-06-28 | 2027-08-22 | Tu pronóstico corre solo cada día en la nube |
| Carrera y simulacros | 5 | 2 | 2027-08-23 | 2027-09-05 | Auditas un resultado de Claude y defiendes tus decisiones |

Son 103 lecciones en 35 semanas. Hoy falta publicar 92.

## Lecciones nuevas

| Módulo | Lección | Para qué |
|---|---|---|
| Algoritmos y cómo trabaja la IA | Cómo piensa un algoritmo I: buscar, ordenar y recordar, con su costo | Que te contraten |
| Algoritmos y cómo trabaja la IA | Cómo piensa un algoritmo II: árboles, grafos y programación dinámica | Que te contraten |
| Algoritmos y cómo trabaja la IA | Cómo resuelve Claude un problema de ML: plan, pasos y comprobación | Que te contraten |
| Algoritmos y cómo trabaja la IA | Por qué Claude elige una respuesta, y cuándo no creerle su explicación | Que te contraten |
| Algoritmos y cómo trabaja la IA | Auditar un resultado de Claude: de la cifra rara a la causa | Que te contraten |
| Buscar, recomendar y ordenar | Recomendar a escala: dos torres, candidatos y ranking | Que te contraten |
| Buscar, recomendar y ordenar | Aprender a ordenar: búsqueda, NDCG, MAP y MRR | Que te contraten |
| Buscar, recomendar y ordenar | Predecir clics: anuncios, calibración y exploración | Que te contraten |
| Producción a fondo | Probar un sistema de ML: código, datos y modelo | Que te contraten |
| Producción a fondo | Kubernetes para ML, lo justo: réplicas, GPU y autoescalado | Que te contraten |
| Producción a fondo | Inferencia rápida: exportar, cuantizar, podar y llevar al dispositivo | Que te contraten |
| Producción a fondo | Hardware y costo: CPU, GPU, TPU y la cuenta de la nube | Que te contraten |
| Producción a fondo | El mapa de AWS, si ya sabes GCP | Después |
| Casos de diseño | Casos de diseño I: feed, búsqueda y anuncios | Que te contraten |
| Casos de diseño | Casos de diseño II: fraude, moderación y un asistente con RAG | Que te contraten |
| Pocas etiquetas y estructura | Etiquetar bien: acuerdo, supervisión débil y aprendizaje activo | Que te contraten |
| Pocas etiquetas y estructura | Aprender sin etiquetas: autosupervisado y contrastivo | Doctorado |
| Pocas etiquetas y estructura | Redes en grafos: cuando los datos están conectados | Doctorado |
| Teoría del aprendizaje | Del error que ves al que importa: riesgo, concentración y PAC | Doctorado |
| Teoría del aprendizaje | Cuánto puede aprender un modelo: VC y Rademacher | Doctorado |
| Teoría del aprendizaje | Más parámetros que datos: doble descenso, sesgo implícito y NTK | Doctorado |
| Optimización | Convexidad, dualidad y condiciones KKT | Doctorado |
| Optimización | Qué tan rápido converge: tasas, aceleración y SGD | Doctorado |
| Optimización | Segundo orden y precisión: Newton, condicionamiento y punto flotante | Doctorado |
| Inferencia probabilística | Qué tan bien se puede estimar: Fisher, Cramér–Rao y asintótica | Doctorado |
| Inferencia probabilística | Modelos gráficos: qué depende de qué | Doctorado |
| Inferencia probabilística | EM, ELBO e inferencia variacional | Doctorado |
| Inferencia probabilística | MCMC y procesos gaussianos: incertidumbre de verdad | Doctorado |

## Fuentes

«Buscador» quiere decir que solo se leyó lo que devolvió la búsqueda: hay que abrir el original antes de citarlo en una lección.

- **Jobpedia.** Jobpedia.AI. Machine learning engineer skills and requirements at tech companies: 648 puestos, 90 días hasta el 25-12-2026. https://jobpedia.ai/roles/machine-learning-engineer (Leída en: buscador.)
- **AI Open Roles.** AI Open Roles. How to become a machine learning engineer (2026): 828 avisos, actualizado el 22-10-2026. https://aiopenroles.com/insights/how-to-become-a-machine-learning-engineer/ (Leída en: buscador.)
- **504 avisos.** Conteo propio de Academy: 504 avisos de modelos, 05-11-2026 (docs/roadmap/ml-dl/README.md). (Leída en: repositorio.)
- **Oferta de ML Jr.** Oferta de ML Engineer Jr de NeuralWorks, con su prueba de HackerRank (docs/roadmap/ml-dl/mapa-de-skills.md). (Leída en: repositorio.)
- **Google PMLE.** Google Cloud. Professional Machine Learning Engineer exam guide, vigente desde el 01-06-2026. https://services.google.com/fh/files/misc/professional_machine_learning_engineer_exam_guide_english_new.pdf (Leída en: repositorio y buscador.)
- **AWS MLA-C02.** Amazon Web Services. Machine Learning Engineer Associate (MLA-C02) exam guide, 2026. https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html (Leída en: buscador.)
- **Microsoft AI-300.** Microsoft Learn. Study guide for Exam AI-300: Operationalizing Machine Learning and Generative AI Solutions. https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-300 (Leída en: buscador.)
- **Meta.** Meta Careers. Hiring process y ML full loop interview. https://www.metacareers.com/hiring-process/ (Leída en: buscador.)
- **Amazon.** Amazon Jobs. Applied Scientist interview prep. https://amazon.jobs/content/en/how-we-hire/applied-scientist-interview-prep (Leída en: buscador.)
- **Clozo.** Clozo. PyTorch interview questions and the ML coding round: 284 preguntas reunidas, 24-10-2026. https://interview.clozo.ai/blog/ml-coding/ (Leída en: buscador.)
- **Aminian y Xu.** Aminian, A. y Xu, A. (2023). Machine Learning System Design Interview: 10 casos resueltos. https://opencourser.com/book/xop33f/machine-learning-system-design-interview (Leída en: buscador.)
- **Chang.** Chang, S. S. (2024). Machine Learning Interviews. O'Reilly (índice en docs/roadmap/ml-dl/mapa-de-skills.md). (Leída en: repositorio.)
- **CMU.** Carnegie Mellon University. PhD in Machine Learning: núcleo 10-715 y 36-705, y menú de cursos. https://ml.cmu.edu/prospective-students/ml-phd (Leída en: buscador.)
- **CMU 36-705.** Carnegie Mellon University. Syllabus: Intermediate Statistics, 36-705. https://www.stat.cmu.edu/~larry/=stat705/syllabus.pdf (Leída en: buscador.)
- **Stanford CS229.** Stanford University. CS229: Machine Learning. https://cs229.stanford.edu/ (Leída en: buscador.)
- **Stanford CS229M.** Stanford University. CS229M: Machine Learning Theory. https://bulletin.stanford.edu/course/cs-229m (Leída en: buscador.)
- **Stanford CS336.** Stanford University. CS336: Language Modeling from Scratch. https://github.com/stanford-cs336 (Leída en: buscador.)
- **NeurIPS.** NeurIPS 2026. Main Track Handbook: lista de control de reproducibilidad. https://neurips.cc/Conferences/2026/MainTrackHandbook (Leída en: buscador.)
- **Criterio propio.** Criterio propio: se pide en la práctica, pero ninguna de estas fuentes lo nombra. (Leída en: sin fuente.)
- **Géron.** Géron, A. (2025). Hands-On Machine Learning with Scikit-Learn and PyTorch. O'Reilly. (Leída en: repositorio.)
- **Huyen.** Huyen, C. (2022). Designing Machine Learning Systems. O'Reilly. https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/ (Leída en: buscador.)
- **Prince.** Prince, S. J. D. (2023). Understanding Deep Learning. MIT Press. https://github.com/udlbook/udlbook (Leída en: buscador.)
