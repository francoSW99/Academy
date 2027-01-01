# Data Science medido igual que ML: qué necesita saber un data scientist, quién lo pide y dónde lo enseña Academy.
#   python3 datos/cobertura_ds.py   → datos/cobertura-ds.json y docs/nivel-doctorado/cobertura-ds.md (después de cobertura.py)
from cobertura_comun import medir

FUENTES = {
    "is": ("InterviewStack", "T", "InterviewStack. Data scientist skills companies want: 7.693 avisos, junio de 2026", "https://interviewstack.io/blog/data-scientist-skills-companies-want-2026", "buscador"),
    "nw": ("Oferta de DS", "T", "Oferta de data scientist de NeuralWorks (docs/roadmap/ds/mapa-neuralworks-ds.md)", "", "repositorio"),
    "me": ("Meta", "E", "Exponent. Meta data scientist interview (guía de terceros)", "https://www.tryexponent.com/guides/meta-data-scientist-interview", "buscador"),
    "go": ("Google", "E", "Exponent. Google data scientist interview (guía de terceros)", "https://www.tryexponent.com/guides/google-data-scientist-interview", "buscador"),
    "s3": ("Stanford Estadística", "D", "Stanford University. PhD in Statistics: 300A–C, 305A–C y 310A–C", "https://bulletin.stanford.edu/programs/STATS-PHD", "buscador"),
    "bs": ("Berkeley Estadística", "D", "University of California, Berkeley. PhD in Statistics: 205, 210 y 215", "https://statistics.berkeley.edu/node/1795", "buscador"),
    "s1": ("Stanford STATS 361", "D", "Stanford University. STATS 361: Causal Inference", "https://bulletin.stanford.edu/course/stats-361", "buscador"),
    "s2": ("Stanford STATS 209", "D", "Stanford University. STATS 209: Introduction to Causal Inference", "https://bulletin.stanford.edu/course/stats-209", "buscador"),
    "ko": ("Kohavi", "L", "Kohavi, R., Tang, D. y Xu, Y. (2020). Trustworthy Online Controlled Experiments. Cambridge University Press", "https://www.cambridge.org/core/books/trustworthy-online-controlled-experiments/D97B26382EB0EB2DC2019A7A7B518F59", "buscador"),
    "cu": ("Deng", "L", "Deng, A. y otros (2013). Improving the Sensitivity of Online Controlled Experiments (CUPED). WSDM", "https://exp-platform.com/cuped/", "buscador"),
    "b2": ("Berkeley Data 102", "L", "University of California, Berkeley. Data 102, otoño de 2026 (docs/roadmap/ds/README.md)", "", "repositorio"),
    "ha": ("Harvard CS 1090A", "L", "Harvard University. CS 1090A (docs/roadmap/ds/README.md)", "", "repositorio"),
    "yo": ("Criterio propio", "L", "Criterio propio: se pide en la práctica, pero ninguna de estas fuentes lo nombra", "", "sin fuente"),
}
NUEVAS = {
    "Experimentos de verdad": {
        "ab-que-engana": ("Cuando un A/B engaña: mirar antes de tiempo, grupos desparejos y pruebas A/A", 1),
        "mas-senal": ("Más señal con los mismos usuarios: CUPED e interferencia", 1),
    },
    "Causa sin experimento": {
        "parear-y-ponderar": ("Comparar sin experimento: DAG, propensión y doble robustez", 1),
        "control-sintetico": ("Control sintético y experimentos por región", 1),
    },
    "Métricas y producto": {
        "supervivencia-y-valor": ("Cuánto dura y cuánto vale un cliente: supervivencia, abandono y LTV", 1),
    },
    "Tu carrera": {
        "caso-de-producto": ("El caso de producto: una métrica cayó, ¿por qué?", 1),
        "pensar-una-consulta": ("Pensar una consulta: ventanas y cohortes, paso a paso", 1),
    },
    "Estadística de doctorado": {
        "modelo-lineal-como-inferencia": ("El modelo lineal como inferencia: contrastes, ANOVA y errores robustos", 2),
        "probabilidad-con-rigor": ("Probabilidad con rigor: medida, convergencia y martingalas", 2),
    },
}
PUENTES = {
    "repaso-estimar": ("Repaso: qué tan bien se puede estimar", "ml+/estimar-al-limite"),
    "repaso-mcmc": ("Repaso: MCMC para modelos bayesianos", "ml+/mcmc-y-procesos-gaussianos"),
    "repaso-algoritmos": ("Repaso: cómo piensa un algoritmo", "ml+/como-piensa-un-algoritmo-1"),
}
AREAS = [
("Plantear y decidir", [
    ("De la pregunta a la decisión", "nw", "ds/de-la-pregunta-a-la-decision ds/hipotesis-y-plan", "c", ""),
    ("Elegir el problema que importa", "nw", "ds/elegir-el-problema", "c", ""),
    ("Decidir con costos y valor esperado", "nw", "ds/decidir-con-predicciones", "c", ""),
    ("Optimizar con restricciones", "nw bs", "ds/optimizacion", "c", ""),
]),
("Datos", [
    ("Python y pandas", "is nw", "ds/pandas-como-operaciones ds/repaso-python", "c", ""),
    ("SQL: unir, agrupar y ventanas", "is nw me go", "ds/sql-como-operaciones ds/sql-avanzado", "c", ""),
    ("Conseguir datos de muchas fuentes", "nw", "ds/obtener-datos", "c", ""),
    ("Limpiar y validar", "nw", "ds/limpieza-y-calidad ds/validar-datos", "c", ""),
    ("Por qué faltan los datos, e imputar", "yo", "ds/limpieza-y-calidad", "m", ">ds/limpieza-y-calidad"),
    ("Warehouse, ETL, Spark y nube", "nw", "ds/warehouse-y-lake ds/etl-y-elt ds/spark-y-pyspark ds/datos-en-la-nube", "c", ""),
]),
("Explorar y comunicar", [
    ("Análisis exploratorio", "ha nw", "ds/eda-y-correlaciones ds/patrones-y-tendencias", "c", ""),
    ("Visualizar", "ha", "ds/visualizacion", "c", ""),
    ("Contar un hallazgo a quien decide", "nw ha", "ds/storytelling", "c", ""),
    ("Dashboards", "yo", "ds/bi-lo-justo", "c", ""),
    ("Analizar con un LLM y verificar", "nw", "ds/analizar-con-un-llm", "c", ""),
]),
("Probabilidad e inferencia", [
    ("Probabilidad y distribuciones", "is me go", "ds/probabilidad-y-distribuciones", "c", ""),
    ("Muestreo y estimadores", "is go", "ds/muestreo-y-estimacion", "c", ""),
    ("Intervalos, tests y p-valor", "is me go", "ds/intervalos-y-tests", "c", ""),
    ("Bootstrap y simulación", "nw", "ds/bootstrap ds/simulacion-monte-carlo", "c", ""),
    ("Muchas pruebas a la vez", "b2", "ds/muchas-pruebas", "c", ""),
    ("Inferencia bayesiana", "b2", "ds/inferencia-bayesiana", "c", ""),
    ("Modelos jerárquicos", "b2", "ds/modelos-jerarquicos", "m", "!ds/modelos-jerarquicos"),
    ("MCMC", "yo", "ds/simulacion-monte-carlo", "m", "↺repaso-mcmc"),
    ("Teoría de la estimación", "s3 bs", "", "f", "↺repaso-estimar"),
    ("ANOVA, contrastes y errores robustos", "s3 bs", "ds/req-modelo-lineal", "m", "+modelo-lineal-como-inferencia"),
    ("Probabilidad con teoría de la medida", "s3 bs", "", "f", "+probabilidad-con-rigor"),
]),
("Experimentos", [
    ("Diseñar un A/B", "is me go", "ds/experimentos-ab", "c", ""),
    ("Potencia y tamaño de muestra", "me go ko", "ds/experimentar-en-serio", "c", ""),
    ("Mirar antes de tiempo", "yo", "ds/experimentar-en-serio", "m", "+ab-que-engana"),
    ("Pruebas A/A y grupos desparejos", "ko", "", "f", "+ab-que-engana"),
    ("Interferencia entre usuarios", "ko s1", "", "f", "+mas-senal"),
    ("Reducir la varianza: CUPED", "cu", "", "f", "+mas-senal"),
    ("Bandits", "b2", "ds/bandits", "c", ""),
]),
("Causalidad", [
    ("Confusores y experimentos", "go s1 s2", "ds/correlacion-y-causalidad", "c", ""),
    ("Paradoja de Simpson", "yo", "ds/correlacion-y-causalidad", "m", ">ds/correlacion-y-causalidad"),
    ("Modelos gráficos causales", "s1", "ds/correlacion-y-causalidad", "m", "+parear-y-ponderar"),
    ("Propensión, pareo y doble robustez", "go s1 s2", "", "f", "+parear-y-ponderar"),
    ("Diferencias en diferencias", "go", "ds/diferencias-en-diferencias", "c", ""),
    ("Variables instrumentales y discontinuidad", "go s1 s2", "ds/variables-instrumentales-y-rd", "c", ""),
    ("Control sintético y pruebas por región", "go s2", "", "f", "+control-sintetico"),
    ("Efectos distintos por persona", "s2", "ds/causalidad-con-ml ds/personalizacion", "m", "!ds/causalidad-con-ml"),
    ("Datos de panel", "nw", "ds/efectos-fijos-y-paneles", "c", ""),
]),
("Modelos", [
    ("Regresión", "me is", "ds/req-modelo-lineal", "c", ""),
    ("ML clásico y evaluación", "is go nw", "ds/req-ml-clasico", "c", ""),
    ("Explicar un modelo", "nw", "ds/repaso-explicar", "c", ""),
    ("Series de tiempo", "nw", "ds/repaso-series", "c", ""),
]),
("Producto y negocio", [
    ("Definir métricas", "me go", "ds/metricas-de-negocio", "c", ""),
    ("Embudos, cohortes y retención", "me", "ds/embudos-y-cohortes", "c", ""),
    ("Supervivencia, abandono y LTV", "yo", "ds/embudos-y-cohortes", "m", "+supervivencia-y-valor"),
    ("Precios y personalización", "nw", "ds/pricing ds/personalizacion", "c", ""),
]),
("Trabajar e investigar", [
    ("Caso de producto en vivo", "me go", "ds/entrevista-de-data-scientist", "m", "+caso-de-producto"),
    ("Pensar una consulta sin escribirla", "me go", "ds/entrevista-de-data-scientist", "m", "+pensar-una-consulta"),
    ("Algoritmos, explicados en voz alta", "yo", "ds/repaso-python", "m", "↺repaso-algoritmos"),
    ("Entrevista conductual", "me", "ds/repaso-carrera", "c", ""),
    ("Estudio reproducible", "yo", "ds/estudio-reproducible ds/reportes-reproducibles", "c", ""),
    ("Ética y privacidad", "yo", "ds/etica-de-datos", "c", ""),
]),
]
medir("ds", "DS", "data scientist", "cobertura-ds", FUENTES, NUEVAS, PUENTES, AREAS, set(),
      "Juzga el **temario** por sus títulos y sus notas de origen: al 2027-01-01 Data Science no tiene lecciones publicadas.")
