# La matriz de cobertura: qué necesita saber un ML engineer de nivel mundial, quién lo pide y dónde lo enseña Academy.
#
# Cada tema apunta a lecciones reales del temario (temario/estructura*.py). El programa falla si una lección no existe,
# si un tema sin cubrir no tiene arreglo o si una lección nueva no cierra ningún tema. Así, «no saltarse nada» se comprueba.
#
# Se juzga el TEMARIO (títulos y notas de origen), no las lecciones ya escritas: al 2027-01-01 hay 14 de ML publicadas.
#
#   python3 datos/cobertura.py            → escribe datos/cobertura.json y docs/nivel-doctorado/cobertura.md
import datetime, json, os, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, "..", "..", ".."))
sys.path.insert(0, os.path.join(RAIZ, "temario"))
sys.dont_write_bytecode = True
from estructura import ML, DS  # noqa: E402
from estructura_ai import AI  # noqa: E402

# Las 14 lecciones de ML que ya están en la app (módulos 1 a 3), vistas en producción el 14-12-2026. No están en main, así que
# temario/publicadas.py todavía no las lista.
PUBLICADAS = {l[0] for m in [m for b in ML for m in b[1]][:3] for l in m[2] if l[0] != "→"}
assert len(PUBLICADAS) == 14, sorted(PUBLICADAS)

# ───────────── Fuentes ─────────────
# clave: (nombre corto, para qué cuenta, nombre completo, enlace, cómo se leyó)
FUENTES = {
    "jp": ("Jobpedia", "T", "Jobpedia.AI. Machine learning engineer skills and requirements at tech companies: 648 puestos, 90 días hasta el 25-12-2026",
           "https://jobpedia.ai/roles/machine-learning-engineer", "buscador"),
    "ao": ("AI Open Roles", "T", "AI Open Roles. How to become a machine learning engineer (2026): 828 avisos, actualizado el 22-10-2026",
           "https://aiopenroles.com/insights/how-to-become-a-machine-learning-engineer/", "buscador"),
    "av": ("504 avisos", "T", "Conteo propio de Academy: 504 avisos de modelos, 05-11-2026 (docs/roadmap/ml-dl/README.md)", "", "repositorio"),
    "nw": ("Oferta de ML Jr", "T", "Oferta de ML Engineer Jr de NeuralWorks, con su prueba de HackerRank (docs/roadmap/ml-dl/mapa-de-skills.md)", "", "repositorio"),
    "go": ("Google PMLE", "T", "Google Cloud. Professional Machine Learning Engineer exam guide, vigente desde el 01-06-2026",
           "https://services.google.com/fh/files/misc/professional_machine_learning_engineer_exam_guide_english_new.pdf", "repositorio y buscador"),
    "aw": ("AWS MLA-C02", "T", "Amazon Web Services. Machine Learning Engineer Associate (MLA-C02) exam guide, 2026",
           "https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html", "buscador"),
    "ms": ("Microsoft AI-300", "T", "Microsoft Learn. Study guide for Exam AI-300: Operationalizing Machine Learning and Generative AI Solutions",
           "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-300", "buscador"),
    "me": ("Meta", "E", "Meta Careers. Hiring process y ML full loop interview",
           "https://www.metacareers.com/hiring-process/", "buscador"),
    "am": ("Amazon", "E", "Amazon Jobs. Applied Scientist interview prep",
           "https://amazon.jobs/content/en/how-we-hire/applied-scientist-interview-prep", "buscador"),
    "cz": ("Clozo", "E", "Clozo. PyTorch interview questions and the ML coding round: 284 preguntas reunidas, 24-10-2026",
           "https://interview.clozo.ai/blog/ml-coding/", "buscador"),
    "ax": ("Aminian y Xu", "E", "Aminian, A. y Xu, A. (2023). Machine Learning System Design Interview: 10 casos resueltos",
           "https://opencourser.com/book/xop33f/machine-learning-system-design-interview", "buscador"),
    "ch": ("Chang", "E", "Chang, S. S. (2024). Machine Learning Interviews. O'Reilly (índice en docs/roadmap/ml-dl/mapa-de-skills.md)", "", "repositorio"),
    "cm": ("CMU", "D", "Carnegie Mellon University. PhD in Machine Learning: núcleo 10-715 y 36-705, y menú de cursos",
           "https://ml.cmu.edu/prospective-students/ml-phd", "buscador"),
    "c7": ("CMU 36-705", "D", "Carnegie Mellon University. Syllabus: Intermediate Statistics, 36-705",
           "https://www.stat.cmu.edu/~larry/=stat705/syllabus.pdf", "buscador"),
    "st": ("Stanford CS229", "D", "Stanford University. CS229: Machine Learning", "https://cs229.stanford.edu/", "buscador"),
    "sm": ("Stanford CS229M", "D", "Stanford University. CS229M: Machine Learning Theory", "https://bulletin.stanford.edu/course/cs-229m", "buscador"),
    "s6": ("Stanford CS336", "D", "Stanford University. CS336: Language Modeling from Scratch", "https://github.com/stanford-cs336", "buscador"),
    "ne": ("NeurIPS", "D", "NeurIPS 2026. Main Track Handbook: lista de control de reproducibilidad", "https://neurips.cc/Conferences/2026/MainTrackHandbook", "buscador"),
    "yo": ("Criterio propio", "L", "Criterio propio: se pide en la práctica, pero ninguna de estas fuentes lo nombra", "", "sin fuente"),
    "ge": ("Géron", "L", "Géron, A. (2025). Hands-On Machine Learning with Scikit-Learn and PyTorch. O'Reilly", "", "repositorio"),
    "hu": ("Huyen", "L", "Huyen, C. (2022). Designing Machine Learning Systems. O'Reilly",
           "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/", "buscador"),
    "pr": ("Prince", "L", "Prince, S. J. D. (2023). Understanding Deep Learning. MIT Press", "https://github.com/udlbook/udlbook", "buscador"),
}

# ───────────── Lecciones nuevas ─────────────
# id: (título, prioridad). 1 = para que te contraten · 2 = para el nivel de doctorado · 3 = después
NUEVAS = {
    # Sin código literal (decisión de Fran, 2027-01-01): los algoritmos se siguen con figuras y palabras, no con sintaxis.
    "Algoritmos y cómo trabaja la IA": {
        "como-piensa-un-algoritmo-1": ("Cómo piensa un algoritmo I: buscar, ordenar y recordar, con su costo", 1),
        "como-piensa-un-algoritmo-2": ("Cómo piensa un algoritmo II: árboles, grafos y programación dinámica", 1),
        "como-resuelve-claude": ("Cómo resuelve Claude un problema de ML: plan, pasos y comprobación", 1),
        "como-decide-claude": ("Por qué Claude elige una respuesta, y cuándo no creerle su explicación", 1),
        "auditar-a-claude": ("Auditar un resultado de Claude: de la cifra rara a la causa", 1),
    },
    "Buscar, recomendar y ordenar": {
        "recomendar-a-escala": ("Recomendar a escala: dos torres, candidatos y ranking", 1),
        "aprender-a-ordenar": ("Aprender a ordenar: búsqueda, NDCG, MAP y MRR", 1),
        "clics-y-exploracion": ("Predecir clics: anuncios, calibración y exploración", 1),
    },
    "Producción a fondo": {
        "probar-un-sistema-de-ml": ("Probar un sistema de ML: código, datos y modelo", 1),
        "kubernetes-para-ml": ("Kubernetes para ML, lo justo: réplicas, GPU y autoescalado", 1),
        "inferencia-rapida": ("Inferencia rápida: exportar, cuantizar, podar y llevar al dispositivo", 1),
        "hardware-y-costo": ("Hardware y costo: CPU, GPU, TPU y la cuenta de la nube", 1),
        "mapa-de-aws": ("El mapa de AWS, si ya sabes GCP", 3),
    },
    "Casos de diseño": {
        "casos-de-diseno-1": ("Casos de diseño I: feed, búsqueda y anuncios", 1),
        "casos-de-diseno-2": ("Casos de diseño II: fraude, moderación y un asistente con RAG", 1),
    },
    "Pocas etiquetas y estructura": {
        "etiquetar-bien": ("Etiquetar bien: acuerdo, supervisión débil y aprendizaje activo", 1),
        "autosupervisado": ("Aprender sin etiquetas: autosupervisado y contrastivo", 2),
        "redes-en-grafos": ("Redes en grafos: cuando los datos están conectados", 2),
    },
    "Teoría del aprendizaje": {
        "riesgo-y-pac": ("Del error que ves al que importa: riesgo, concentración y PAC", 2),
        "capacidad": ("Cuánto puede aprender un modelo: VC y Rademacher", 2),
        "sobreparametrizar": ("Más parámetros que datos: doble descenso, sesgo implícito y NTK", 2),
    },
    "Optimización": {
        "convexidad-y-kkt": ("Convexidad, dualidad y condiciones KKT", 2),
        "tasas-de-convergencia": ("Qué tan rápido converge: tasas, aceleración y SGD", 2),
        "segundo-orden-y-precision": ("Segundo orden y precisión: Newton, condicionamiento y punto flotante", 2),
    },
    "Inferencia probabilística": {
        "estimar-al-limite": ("Qué tan bien se puede estimar: Fisher, Cramér–Rao y asintótica", 2),
        "modelos-graficos": ("Modelos gráficos: qué depende de qué", 2),
        "em-y-variacional": ("EM, ELBO e inferencia variacional", 2),
        "mcmc-y-procesos-gaussianos": ("MCMC y procesos gaussianos: incertidumbre de verdad", 2),
    },
}
NUEVA = {i: (t, p, m) for m, ls in NUEVAS.items() for i, (t, p) in ls.items()}

# Repasos nuevos: una lección corta en ML con el enlace a la lección de otro curso donde el tema vive a fondo.
PUENTES = {
    "repaso-rag": ("Repaso: RAG y bases vectoriales", "ai/embeddings-y-bases-vectoriales"),
    "repaso-servir-llm": ("Repaso: servir un LLM (KV cache, lotes y cuantización)", "ai/m-servir"),
    "repaso-evaluar-llm": ("Repaso: evaluar modelos de lenguaje", "ai/m-evaluar-llms"),
    "repaso-agentes": ("Repaso: agentes, herramientas y contexto", "ai/workflow-o-agente"),
    "repaso-git": ("Repaso: git, ramas y revisión de código", "ai/git-y-github"),
}

# ───────────── Temas ─────────────
# (tema, quién lo pide, lecciones con la principal primero, estado, arreglo)
# estado: c = cubierto (una lección esencial lo nombra o lo contiene) · m = a medias (optativo, de paso o sin puente) · f = falta
# arreglo: "+id" lección nueva · "↺id" repaso nuevo · "!id" optativa que pasa a esencial · ">id" ampliar una lección que ya está
AREAS = [
("Matemática y estadística", [
    ("Álgebra lineal, valores propios y SVD", "cm st ge", "ml/algebra-lineal", "c", ""),
    ("Gradiente y regla de la cadena", "ge st cz", "ml/derivadas-y-gradientes", "c", ""),
    ("Jacobiano y hessiano", "cm pr", "ml/derivadas-y-gradientes", "m", ">ml/derivadas-y-gradientes"),
    ("Descenso de gradiente", "ge ch", "ml/descenso-de-gradiente", "c", ""),
    ("Tasas de convergencia y aceleración", "cm", "ml/descenso-de-gradiente ml/optimizadores", "m", "+tasas-de-convergencia"),
    ("Convexidad, dualidad y KKT", "cm", "", "f", "+convexidad-y-kkt"),
    ("Segundo orden: Newton y cuasi-Newton", "cm", "", "f", "+segundo-orden-y-precision"),
    ("Estabilidad numérica y punto flotante", "cz", "ml/entropia-y-perdidas", "m", "+segundo-orden-y-precision"),
    ("Probabilidad y distribuciones", "nw c7", "ml/probabilidad-para-ml ds/probabilidad-y-distribuciones", "c", ""),
    ("Grandes números y teorema central del límite", "c7", "ds/muestreo-y-estimacion", "c", ""),
    ("Concentración: Hoeffding y Bernstein", "c7 sm", "", "f", "+riesgo-y-pac"),
    ("Máxima verosimilitud y MAP", "st c7", "ml/maxima-verosimilitud ml/bayes-y-modelos-generativos", "c", ""),
    ("Información de Fisher, Cramér–Rao y asintótica", "c7", "", "f", "+estimar-al-limite"),
    ("Intervalos, tests y p-valor", "nw c7", "ml/repaso-inferencia ds/intervalos-y-tests", "c", ""),
    ("Bootstrap y pruebas múltiples", "c7", "ds/bootstrap ds/muchas-pruebas", "c", ""),
    ("Entropía, entropía cruzada y KL", "ge pr", "ml/entropia-y-perdidas", "c", ""),
]),
("Teoría e inferencia", [
    ("Riesgo empírico y aprendizaje PAC", "cm sm", "", "f", "+riesgo-y-pac"),
    ("Dimensión VC y complejidad de Rademacher", "c7 sm", "", "f", "+capacidad"),
    ("Sesgo, varianza y curvas de aprendizaje", "st ge", "ml/sesgo-varianza", "c", ""),
    ("Doble descenso", "pr", "ml/sesgo-varianza", "m", "+sobreparametrizar"),
    ("Sesgo implícito y NTK", "sm pr", "", "f", "+sobreparametrizar"),
    ("Aprendizaje en línea y arrepentimiento", "cm", "ds/bandits", "m", "+clics-y-exploracion"),
    ("Inferencia bayesiana", "c7", "ds/inferencia-bayesiana", "c", ""),
    ("Modelos gráficos probabilísticos", "cm", "", "f", "+modelos-graficos"),
    ("EM, ELBO e inferencia variacional", "st cm", "ml/clustering ml/autoencoders-y-vae", "m", "+em-y-variacional"),
    ("Monte Carlo y MCMC", "cm", "ds/simulacion-monte-carlo", "m", "+mcmc-y-procesos-gaussianos"),
    ("Procesos gaussianos", "cm", "", "f", "+mcmc-y-procesos-gaussianos"),
    ("Causalidad, confusores y uplift", "nw", "ml/repaso-causal ds/correlacion-y-causalidad ds/personalizacion", "c", ""),
]),
("ML clásico", [
    ("Regresión lineal, supuestos y diagnóstico", "nw ge", "ml/regresion ml/mco-por-dentro ml/diagnostico-de-residuos", "c", ""),
    ("Ridge, LASSO y elegir variables", "ge st", "ml/ridge-lasso-pcr-pls ml/colinealidad-y-seleccion", "c", ""),
    ("Modelos lineales generalizados", "st", "ml/regresion-polinomial-y-glm", "c", ""),
    ("Regresión logística", "ge ch", "ml/clasificacion", "c", ""),
    ("kNN y Naive Bayes", "st", "ml/knn-y-naive-bayes", "c", ""),
    ("SVM y kernels", "cm st", "ml/svm-y-kernels", "c", ""),
    ("Árboles, random forest y boosting", "ge ch cm", "ml/arboles-de-decision ml/ensambles", "c", ""),
    ("Clustering y mezclas gaussianas", "ge st", "ml/clustering", "c", ""),
    ("PCA, t-SNE y UMAP", "ge st", "ml/reduccion-de-dimensiones", "c", ""),
    ("Detección de anomalías", "nw", "ml/anomalias", "c", ""),
    ("Crear, codificar y escalar features", "aw ge ch", "ml/features-para-modelar", "c", ""),
    ("Validación cruzada, fuga y baseline", "ge hu", "ml/regularizacion-y-validacion-cruzada ml/fuga-de-datos-y-baseline", "c", ""),
    ("Datos faltantes, duplicados y outliers", "aw nw", "ml/repaso-datos ds/limpieza-y-calidad", "c", ""),
    ("Etiquetar: calidad, supervisión débil y aprendizaje activo", "aw hu", "", "f", "+etiquetar-bien"),
    ("Series de tiempo y pronóstico", "go nw ge", "ml/arima-y-sarima ml/validar-un-pronostico ml/pronostico-con-ml", "c", ""),
    ("Pronóstico probabilístico", "ge", "ml/pronostico-probabilistico", "m", "!ml/pronostico-probabilistico"),
]),
("Recomendar y buscar", [
    ("Filtrado colaborativo y factorización", "nw ch ge", "ml/recomendacion", "c", ""),
    ("Dos torres, candidatos y ranking", "ax", "ml/recomendacion", "m", "+recomendar-a-escala"),
    ("Aprender a ordenar", "ax", "", "f", "+aprender-a-ordenar"),
    ("Métricas de orden: NDCG, MAP y MRR", "ax", "", "f", "+aprender-a-ordenar"),
    ("Predicción de clics y anuncios", "ax", "", "f", "+clics-y-exploracion"),
    ("Explorar o explotar: bandits", "hu", "ds/bandits", "m", "+clics-y-exploracion"),
]),
("Evaluar y experimentar", [
    ("Métricas de clasificación y umbral", "ge ch", "ml/evaluar-e-interpretar ds/decidir-con-predicciones", "c", ""),
    ("Métricas de regresión y pronóstico", "ge", "ml/regresion ml/validar-un-pronostico", "c", ""),
    ("Clases desbalanceadas", "aw hu", "ml/desbalance", "c", ""),
    ("Calibración", "yo", "ml/calibracion", "c", ""),
    ("Análisis de errores por grupo", "ge hu", "ml/analisis-de-errores", "c", ""),
    ("Comparar modelos: semillas y significancia", "ne", "ml/experimentos-y-significancia", "c", ""),
    ("A/B: potencia y tamaño de muestra", "go hu", "ml/lanzar-con-cuidado ds/experimentar-en-serio", "c", ""),
    ("Explicar un modelo: SHAP", "go aw nw", "ml/interpretar-un-modelo", "c", ""),
    ("Equidad y sesgo", "go aw", "ml/ia-responsable", "c", ""),
    ("Robustez y ataques a un modelo", "go", "ml/ia-responsable", "m", ">ml/ia-responsable"),
    ("Ley de IA y ficha del modelo", "yo", "ml/ia-responsable ds/etica-de-datos", "m", ">ml/ia-responsable"),
    ("Evaluar modelos de lenguaje", "ao aw ms", "ai/m-evaluar-llms ai/primeros-evals", "m", "↺repaso-evaluar-llm"),
]),
("Deep learning", [
    ("MLP y backpropagation", "ge ch cz", "ml/perceptron-y-mlp ml/backprop", "c", ""),
    ("SGD, momentum, Adam y AdamW", "ge pr", "ml/optimizadores", "c", ""),
    ("Inicialización y normalización", "ge pr", "ml/inicializacion-y-normalizacion", "c", ""),
    ("Dropout, weight decay y augmentation", "ge aw", "ml/regularizar-una-red", "c", ""),
    ("Learning rate, calendario e hiperparámetros", "ge aw ms", "ml/learning-rate ml/hiperparametros", "c", ""),
    ("Diagnosticar un entrenamiento", "aw ge", "ml/diagnosticar-entrenamiento", "c", ""),
    ("PyTorch: entender el bucle completo", "jp ao av cz", "ml/pytorch-y-tensores ml/ciclo-de-entrenamiento", "c", ""),
    ("TensorFlow y JAX: leerlos y traducirlos", "jp", "ml/pytorch-y-tensores", "m", ">ml/pytorch-y-tensores"),
    ("Precisión mixta y checkpointing", "ge", "ml/rendimiento-de-entrenamiento", "m", "!ml/rendimiento-de-entrenamiento"),
    ("CNN y transfer learning", "ge nw", "ml/cnn ml/transfer-learning", "c", ""),
    ("Detección, segmentación y pose", "ge nw", "ml/computer-vision", "c", ""),
    ("ViT y modelos multimodales", "ge", "ml/vit-y-multimodales", "c", ""),
    ("RNN, LSTM y GRU", "ge", "ml/rnn-y-lstm", "c", ""),
    ("Embeddings de texto", "ge aw", "ml/nlp", "c", ""),
    ("Atención y Transformer", "ge cz s6", "ml/atencion-y-transformers", "c", ""),
    ("Autoencoders y VAE", "ge pr", "ml/autoencoders-y-vae", "m", "!ml/autoencoders-y-vae"),
    ("GAN y difusión", "ge pr cm", "ml/gans-y-difusion", "m", "!ml/gans-y-difusion"),
    ("Autosupervisado y contrastivo", "st", "ml/vit-y-multimodales", "m", "+autosupervisado"),
    ("Redes en grafos", "pr", "", "f", "+redes-en-grafos"),
    ("Audio y señales", "aw", "ml/senales-y-frecuencias ai/voz-imagen-y-video", "m", ">ml/senales-y-frecuencias"),
    ("Refuerzo: MDP y Q-learning", "st ge ch", "ml/procesos-de-decision-de-markov ml/refuerzo-desde-la-base", "c", ""),
    ("Refuerzo profundo", "cm ge av", "ml/refuerzo-profundo", "c", ""),
]),
("Modelos de lenguaje", [
    ("Tokenizar: BPE", "s6 cz", "ml/tokenizador", "c", ""),
    ("Pre-entrenar y preparar los datos", "s6", "ml/pre-entrenar ml/datos-pre-entrenamiento", "c", ""),
    ("Leyes de escala", "s6", "ml/leyes-de-escala", "c", ""),
    ("Mezcla de expertos y otras arquitecturas", "s6", "ml/arquitectura-a-escala", "m", "!ml/arquitectura-a-escala"),
    ("Fine-tuning: SFT y LoRA", "av go aw", "ml/repaso-post-entrenamiento ai/m-sft ai/m-lora", "c", ""),
    ("RLHF, DPO y recompensas verificables", "av s6", "ml/rl-para-llms ai/m-rlhf-dpo", "c", ""),
    ("Destilación", "s6", "ml/destilacion", "m", "!ml/destilacion"),
    ("RAG y búsqueda vectorial", "aw ms", "ml/operar-ia-generativa ai/embeddings-y-bases-vectoriales", "m", "↺repaso-rag"),
    ("Agentes, herramientas y contexto", "ao aw go", "ml/operar-ia-generativa ai/tool-calling ai/context-engineering", "m", "↺repaso-agentes"),
    ("Seguridad: inyección y barandas", "aw", "ml/operar-ia-generativa ai/seguridad-del-agente", "m", "↺repaso-agentes"),
    ("Servir un LLM: KV cache y lotes", "av cz", "ai/m-servir ai/m-muchos-usuarios", "m", "↺repaso-servir-llm"),
    ("Interpretabilidad", "yo", "ml/interpretar-un-modelo ai/m-interpretabilidad", "m", ">ml/interpretar-un-modelo"),
]),
("Algoritmos y trabajar con IA", [
    ("Python: para qué sirve y qué le pides a la IA", "jp ao nw", "ml/herramientas-del-ml ai/python-lenguaje-tecnico", "c", ""),
    ("Tensores, formas y cálculo sin bucles", "nw cz", "ml/pytorch-y-tensores ds/pandas-como-operaciones", "c", ""),
    ("Arreglos, hash, punteros y ventanas", "nw me am ch", "ml/entrevista-de-codigo", "m", "+como-piensa-un-algoritmo-1"),
    ("Árboles, grafos, heaps y programación dinámica", "me am", "ml/entrevista-de-codigo", "m", "+como-piensa-un-algoritmo-2"),
    ("Seguir backprop y atención paso a paso", "cz s6", "ml/backprop ml/atencion-y-transformers", "c", ""),
    ("Cómo resuelve Claude un problema de ML", "me", "ai/loop-del-agente ai/primer-agente-de-codigo", "m", "+como-resuelve-claude"),
    ("Por qué Claude decide lo que decide", "yo", "ai/m-razonamiento ai/m-interpretabilidad", "m", "+como-decide-claude"),
    ("Encontrar por qué un resultado está mal", "cz me", "ml/diagnosticar-entrenamiento ai/verificar-y-preparar-repo", "m", "+auditar-a-claude"),
    ("Terminal, Linux y entornos", "yo", "ml/herramientas-del-ml", "m", ">ml/herramientas-del-ml"),
    ("Código modular: del notebook a un paquete", "aw nw", "ml/del-notebook-a-produccion", "m", "+probar-un-sistema-de-ml"),
    ("SQL avanzado", "jp nw ch", "ml/req-datos-a-escala ds/sql-avanzado", "c", ""),
    ("Git y revisión de código", "ms", "ai/git-y-github", "m", "↺repaso-git"),
    ("Pruebas de código, datos y modelo", "hu go", "ml/ci-cd-ct ds/validar-datos", "m", "+probar-un-sistema-de-ml"),
]),
("Datos a escala", [
    ("ETL, warehouse y lake", "aw nw", "ml/req-datos-a-escala ds/etl-y-elt ds/warehouse-y-lake", "c", ""),
    ("Spark", "av aw nw", "ml/req-datos-a-escala ds/spark-y-pyspark", "c", ""),
    ("Streaming y colas", "aw nw", "ml/pipelines-de-datos-y-colas", "c", ""),
    ("Calidad y contratos de datos", "aw go", "ds/validar-datos ml/repaso-datos", "c", ""),
    ("Feature store y desfase entre entrenar y servir", "aw go hu", "ml/feature-store-y-skew", "c", ""),
    ("Versiones y linaje de datos", "go ms", "ml/experimentos-y-versiones", "c", ""),
    ("Privacidad diferencial y federado", "yo", "ds/privacidad-diferencial", "m", ">ds/privacidad-diferencial"),
    ("Datos personales y anonimización", "aw go", "ml/ia-responsable ds/etica-de-datos", "c", ""),
]),
("Producción", [
    ("Ciclo de vida de un modelo", "ms hu", "ml/del-notebook-a-produccion", "c", ""),
    ("Servir por lotes y en línea", "go aw hu", "ml/empaquetar-y-servir", "c", ""),
    ("Docker y APIs", "jp nw aw", "ml/repaso-docker-y-ci ml/empaquetar-y-servir", "c", ""),
    ("Kubernetes y autoescalado", "jp av aw", "ai/sistemas-distribuidos", "m", "+kubernetes-para-ml"),
    ("Seguir experimentos y registrar modelos", "ms go aw", "ml/experimentos-y-versiones", "c", ""),
    ("Orquestar pipelines", "go aw nw", "ml/pipelines-de-ml", "c", ""),
    ("CI/CD y reentrenamiento automático", "go aw ms nw", "ml/ci-cd-ct ml/reentrenar-con-la-realidad", "c", ""),
    ("Deriva y monitoreo", "go aw ms hu", "ml/operar-modelos", "c", ""),
    ("Shadow, canary y volver atrás", "go aw hu", "ml/lanzar-con-cuidado", "c", ""),
    ("Hacer más chico y rápido un modelo", "av go", "ai/cuantizacion-a-fondo", "m", "+inferencia-rapida"),
    ("Modelos en el dispositivo", "go", "ml/repeticiones-y-feedback", "m", "+inferencia-rapida"),
    ("Entrenar en varias GPU", "av aw go s6", "ml/gpu-y-memoria ml/entrenamiento-distribuido", "m", "!ml/entrenamiento-distribuido"),
    ("Elegir hardware y cuidar el costo", "go aw", "ml/gpu-y-memoria ml/disenar-un-sistema-de-ml", "m", "+hardware-y-costo"),
    ("Infraestructura como código", "aw ms nw", "ml/infraestructura-como-codigo", "m", "!ml/infraestructura-como-codigo"),
    ("Seguridad, permisos y confiabilidad", "aw nw", "ml/devsecops-y-sre", "m", "!ml/devsecops-y-sre"),
    ("Operar IA generativa", "ms aw go", "ml/operar-ia-generativa", "c", ""),
    ("Entrenar y servir en GCP", "go nw", "ml/mapa-de-gcp ml/entrenar-y-servir-en-gcp", "c", ""),
    ("Entrenar y servir en AWS", "jp aw", "", "f", "+mapa-de-aws"),
]),
("Diseñar sistemas", [
    ("Método: objetivo, datos, modelo, servicio y monitoreo", "ax hu ch", "ml/disenar-un-sistema-de-ml", "c", ""),
    ("Estimar costo, latencia y escala", "hu", "ml/disenar-un-sistema-de-ml", "c", ""),
    ("Caso: feed y recomendación", "ax nw", "ml/casos-de-industria", "m", "+casos-de-diseno-1"),
    ("Caso: búsqueda y anuncios", "ax", "", "f", "+casos-de-diseno-1"),
    ("Caso: fraude y fallas", "nw", "ml/anomalias ml/casos-de-industria", "m", "+casos-de-diseno-2"),
    ("Caso: moderar contenido", "ax", "", "f", "+casos-de-diseno-2"),
    ("Caso: asistente con RAG", "aw ms", "ai/por-que-rag", "m", "+casos-de-diseno-2"),
    ("Caso: pronóstico en producción", "nw go", "ml/pronostico-con-ml ml/operar-modelos", "c", ""),
]),
("Investigar y trabajar", [
    ("Leer y reproducir un paper", "cm s6", "ml/repaso-oficio-investigador ai/m-leer-papers ai/m-reproducir", "c", ""),
    ("Leer y escribir una demostración", "c7 sm", "", "f", "+riesgo-y-pac"),
    ("Ablaciones y estudio reproducible", "ne", "ml/experimentos-y-significancia ds/estudio-reproducible", "c", ""),
    ("Escribir y publicar", "ne", "ml/repaso-oficio-investigador ai/m-publicar", "c", ""),
    ("Proyecto propio en producción", "nw hu", "ml/entrenar-y-servir-en-gcp ml/proyecto-de-punta-a-punta", "c", ""),
    ("CV y portafolio", "ch", "ml/cv-y-portafolio-ml", "c", ""),
    ("Entrevista de fundamentos de ML", "am ch", "ml/entrevista-de-ml", "c", ""),
    ("Entrevista conductual con STAR", "me am ch", "ml/entrevista-conductual", "c", ""),
    ("Inglés técnico, leído y hablado", "nw", "ml/repaso-oficio-investigador", "m", ">ml/entrevista-de-ml"),
    ("Explicar a quien no es técnico", "nw", "ml/entrevista-conductual ds/storytelling", "c", ""),
]),
]

# ───────────── Comprobaciones ─────────────
def indice(bloques):
    out = {}
    for b in bloques:
        for m in b[1]:
            for l in m[2]:
                if l[0] != "→":
                    out[l[0]] = (l[1], l[2], m[0], l[4] if len(l) > 4 else "")
    return out

TEMARIO = {"ml": indice(ML), "ds": indice(DS), "ai": indice(AI)}

def leccion(ref):
    curso, i = ref.split("/")
    assert i in TEMARIO[curso], f"la lección no existe: {ref}"
    return TEMARIO[curso][i]

usadas, temas = set(), []
for area, filas in AREAS:
    for tema, quien, donde, estado, arreglo in filas:
        for q in quien.split():
            assert q in FUENTES, f"{tema}: fuente {q}"
        refs = donde.split()
        for x in refs:
            leccion(x)
        assert estado in "cmf", tema
        assert (estado == "c") == (arreglo == ""), f"{tema}: un tema cubierto no lleva arreglo, y uno sin cubrir sí"
        assert estado != "f" or not refs, f"{tema}: si falta, no tiene lección"
        if estado == "c":
            assert any(x.startswith("ml/") and TEMARIO["ml"][x[3:]][1] for x in refs) or all(leccion(x)[1] for x in refs), f"{tema}: cubierto solo por optativas"
        if arreglo:
            tipo, i = arreglo[0], arreglo[1:]
            if tipo == "+":
                assert i in NUEVA, f"{tema}: lección nueva {i}"
                usadas.add(i)
            elif tipo == "↺":
                assert i in PUENTES, f"{tema}: repaso {i}"
                leccion(PUENTES[i][1])
                usadas.add(i)
            elif tipo == "!":
                assert leccion(i)[1] == 0, f"{tema}: {i} ya es esencial"
            else:
                assert tipo == ">" and leccion(i), f"{tema}: {arreglo}"
        temas.append((area, tema, quien.split(), refs, estado, arreglo))
sin_uso = (set(NUEVA) | set(PUENTES)) - usadas
assert not sin_uso, f"lecciones nuevas que no cierran ningún tema: {sin_uso}"
assert len({t[1] for t in temas}) == len(temas), "temas repetidos"

# ───────────── Cuentas ─────────────
cuenta = {e: sum(t[4] == e for t in temas) for e in "cmf"}
propias = [l for l in TEMARIO["ml"].values() if not l[3]]
repasos = [l for l in TEMARIO["ml"].values() if l[3] == "repaso"]
modulos = [m[0] for b in ML for m in b[1]]
research = set(modulos[21:26])  # módulos 22 a 26: la salida de Research
industria = [l for l in propias if l[2] not in research]
suben = sorted({t[5][1:] for t in temas if t[5][:1] == "!"})
amplian = sorted({t[5][1:] for t in temas if t[5][:1] == ">"})
prioridad = {p: sum(v[1] == p for v in NUEVA.values()) for p in (1, 2, 3)}
suben_trabajo = [s for s in suben if leccion(s)[2] not in research and s in ("ml/rendimiento-de-entrenamiento", "ml/infraestructura-como-codigo", "ml/devsecops-y-sre")]

def publicada(t):  # la lección principal del tema ya se puede estudiar en la app
    return bool(t[3]) and t[3][0][:3] == "ml/" and t[3][0][3:] in PUBLICADAS

def pide(q):  # T = trabajo, E = entrevista, D = doctorado; los libros no cuentan como alguien que lo pide
    return "".join(k for k in "TED" if any(FUENTES[x][1] == k for x in q))

numeros = {
    "temas": len(temas), **cuenta,
    "nuevas": len(NUEVA), "nuevasTrabajo": prioridad[1], "nuevasDoctorado": prioridad[2], "nuevasDespues": prioridad[3],
    "puentes": len(PUENTES), "suben": len(suben), "amplian": len(amplian),
    "listos": sum(t[4] == "c" and publicada(t) for t in temas), "empezados": sum(t[4] == "m" and publicada(t) for t in temas),
    "mlHoy": len(propias) + len(repasos), "mlPublicadas": len(PUBLICADAS),
    "mlPlan": len(propias) + len(repasos) + len(NUEVA) + len(PUENTES),
    "rutaHoy": sum(l[1] for l in industria), "rutaPlan": sum(l[1] for l in industria) + prioridad[1] + len(suben_trabajo),
}

# ───────────── El calendario 2027 ─────────────
# La salida de Industria completa, en el orden del temario y desde el lunes 4 de enero de 2027. Cada etapa: módulos del temario,
# lecciones nuevas que se suman ahí y semanas. El programa falla si una lección esencial queda fuera o aparece dos veces.
INICIO = datetime.date(2027, 1, 4)
ETAPAS = [
    ("Bases", range(1, 5), ["como-piensa-un-algoritmo-1", "como-resuelve-claude"], [], 7,
     "Explicas un paso de descenso y cómo lo resolvió Claude"),
    ("ML clásico y recomendar", range(5, 11), ["etiquetar-bien", "recomendar-a-escala", "aprender-a-ordenar", "clics-y-exploracion", "como-piensa-un-algoritmo-2"], [], 10,
     "Comparas tu pronóstico solar con una regla simple"),
    ("Deep learning", range(11, 17), ["como-decide-claude"], ["ml/rendimiento-de-entrenamiento"], 8,
     "Diriges el entrenamiento de una red y explicas por qué aprende"),
    ("Producción y diseño", range(17, 22), ["probar-un-sistema-de-ml", "kubernetes-para-ml", "inferencia-rapida", "hardware-y-costo", "casos-de-diseno-1", "casos-de-diseno-2"],
     ["ml/infraestructura-como-codigo", "ml/devsecops-y-sre"], 8, "Tu pronóstico corre solo cada día en la nube"),
    ("Carrera y simulacros", range(27, 28), ["auditar-a-claude"], [], 2, "Auditas un resultado de Claude y defiendes tus decisiones"),
]
calendario, dia, puestas = [], INICIO, []
for t, mods, mas, sube, semanas, con in ETAPAS:
    suyas = [i for k in mods for i, l in TEMARIO["ml"].items() if l[2] == modulos[k - 1] and l[1] and not l[3]] + mas + [x[3:] for x in sube]
    puestas += suyas
    fin = dia + datetime.timedelta(weeks=semanas)
    calendario.append({"t": t, "n": len(suyas), "h": sum(i in PUBLICADAS for i in suyas), "s": semanas, "a": dia.isoformat(), "b": (fin - datetime.timedelta(days=1)).isoformat(), "con": con})
    dia = fin
esperadas = {i for i, l in TEMARIO["ml"].items() if l in industria and l[1]} | {i for i, v in NUEVA.items() if v[1] == 1} | {x[3:] for x in suben_trabajo}
assert len(puestas) == len(set(puestas)) == numeros["rutaPlan"] and set(puestas) == esperadas, set(puestas) ^ esperadas
assert all(2.5 <= e["n"] / e["s"] <= 3.2 for e in calendario), "una etapa va a otro ritmo"
numeros["semanas"] = sum(e["s"] for e in calendario)
numeros["faltaPublicar"] = numeros["rutaPlan"] - sum(i in PUBLICADAS for i in puestas)

salida = {
    "numeros": numeros,
    "calendario": calendario,
    "postular": dia.isoformat(),
    # El pronóstico queda sirviendo solo (etapa I5 del proyecto) tras seis semanas de «Producción y diseño»: ahí ya pasaron los
    # módulos «Del notebook a producción», «Operar modelos» y «ML en GCP».
    "vivo": (datetime.date.fromisoformat(calendario[3]["a"]) + datetime.timedelta(weeks=6)).isoformat(),
    "areas": [{"t": a, "temas": [
        {"t": t[1], "e": t[4], "h": int(publicada(t)), "p": pide(t[2]), "q": [FUENTES[q][0] for q in t[2]],
         "d": [f"{r.split('/')[0]}|{leccion(r)[0]}|{0 if leccion(r)[1] else 1}" for r in t[3]],
         "a": t[5]} for t in temas if t[0] == a]} for a, _ in AREAS],
    "nuevas": [{"m": m, "l": [{"i": i, "t": t, "p": p, "n": sum(x[5] == "+" + i for x in temas)} for i, (t, p) in ls.items()]} for m, ls in NUEVAS.items()],
    "puentes": {i: {"t": t, "d": leccion(r)[0]} for i, (t, r) in PUENTES.items()},
    "suben": {s: leccion(s)[0] for s in suben},
    "amplian": {s: leccion(s)[0] for s in amplian},
}
json.dump(salida, open(os.path.join(AQUI, "cobertura.json"), "w"), ensure_ascii=False, separators=(",", ":"))

# ───────────── El documento ─────────────
ESTADO = {"c": "✅ Cubierto", "m": "◐ A medias", "f": "✗ Falta"}
def nombre(r):
    t, es, _, _ = leccion(r)
    return f"{r.split('/')[0].upper()}: {t}" + ("" if es else " (optativa)")
def arreglo_es(a):
    if not a: return ""
    i = a[1:]
    return {"+": lambda: f"Lección nueva: «{NUEVA[i][0]}»", "↺": lambda: f"{PUENTES[i][0]}",
            "!": lambda: f"Pasa a esencial: «{leccion(i)[0]}»", ">": lambda: f"Se amplía: «{leccion(i)[0]}»"}[a[0]]()

L = ["# Cobertura: lo que necesita un ML engineer, y dónde lo enseña Academy", "",
     "> Generado por `lab/nivel-doctorado/datos/cobertura.py`. No se edita a mano.", ">",
     "> Juzga el **temario** por sus títulos y sus notas de origen, no las lecciones escritas: al 2027-01-01 hay 14 de ML publicadas.", "",
     f"**{len(temas)} temas:** {cuenta['c']} cubiertos, {cuenta['m']} a medias y {cuenta['f']} que faltan.", "",
     "- **Cubierto:** una lección esencial lo nombra o lo contiene.",
     "- **A medias:** es optativo, está de paso, o vive en otro curso sin un puente desde ML.",
     "- **Falta:** ninguna lección lo nombra.", "",
     f"**Lo que ya se puede estudiar** (14 lecciones de ML publicadas): {numeros['listos']} temas completos y {numeros['empezados']} a medias.", "",
     "**Sin código literal.** Fran decidió el 2027-01-01 que el curso no enseña a escribir código: se entiende el algoritmo y cómo trabaja la IA que lo escribe. "
     "Por eso escribir a mano, que piden algunas entrevistas, queda fuera de esta lista. La medición anterior daba 84 cubiertos: la diferencia es el criterio, no lecciones nuevas.", "",
     "**Cómo leer «quién lo pide».** Sale de índices, temarios, guías de examen y resúmenes del buscador. Falta abrir cada original antes de citarlo en una lección.", "",
     f"**El arreglo:** {len(NUEVA)} lecciones nuevas ({prioridad[1]} para que te contraten, {prioridad[2]} para el nivel de doctorado y {prioridad[3]} para después), "
     f"{len(PUENTES)} repasos con puente, {len(suben)} optativas que pasan a esenciales y {len(amplian)} lecciones que se amplían.", ""]
for a, _ in AREAS:
    fs = [t for t in temas if t[0] == a]
    L += [f"## {a}", "", f"{sum(t[4]=='c' for t in fs)} de {len(fs)} cubiertos.", "", "| Tema | Quién lo pide | Estado | Dónde está | Arreglo |", "|---|---|---|---|---|"]
    L += [f"| {t[1]} | {', '.join(FUENTES[q][0] for q in t[2])} | {ESTADO[t[4]]} | {'; '.join(nombre(r) for r in t[3]) or '—'} | {arreglo_es(t[5]) or '—'} |" for t in fs]
    L += [""]
L += ["## Calendario 2027: la salida de Industria", "", f"Desde el {INICIO:%d-%m-%Y}, a tres lecciones por semana. Se postula desde el {dia:%d-%m-%Y}.", "",
      "| Etapa | Lecciones esenciales | Semanas | Desde | Hasta | Terminas con |", "|---|---|---|---|---|---|"]
L += [f"| {e['t']} | {e['n']} | {e['s']} | {e['a']} | {e['b']} | {e['con']} |" for e in calendario]
L += ["", f"Son {numeros['rutaPlan']} lecciones en {numeros['semanas']} semanas. Hoy falta publicar {numeros['faltaPublicar']}.", ""]
L += ["## Lecciones nuevas", "", "| Módulo | Lección | Para qué |", "|---|---|---|"]
L += [f"| {m} | {t} | {['', 'Que te contraten', 'Doctorado', 'Después'][p]} |" for m, ls in NUEVAS.items() for t, p in ls.values()]
L += ["", "## Fuentes", "",
      "«Buscador» quiere decir que solo se leyó lo que devolvió la búsqueda: hay que abrir el original antes de citarlo en una lección.", ""]
L += [f"- **{n}.** {c}. {u + ' ' if u else ''}(Leída en: {como}.)" for n, _, c, u, como in FUENTES.values()]
DOC = os.path.join(RAIZ, "docs", "nivel-doctorado")
os.makedirs(DOC, exist_ok=True)
open(os.path.join(DOC, "cobertura.md"), "w").write("\n".join(L) + "\n")

print(numeros)
for a, _ in AREAS:
    fs = [t for t in temas if t[0] == a]
    print(f"{a:26} {len(fs):3}  c {sum(t[4]=='c' for t in fs):2}  m {sum(t[4]=='m' for t in fs):2}  f {sum(t[4]=='f' for t in fs):2}")
for k, v in {"T": "trabajo", "E": "entrevista", "D": "doctorado"}.items():
    fs = [t for t in temas if k in pide(t[2])]
    print(v, len(fs), {e: sum(t[4] == e for t in fs) for e in "cmf"})
