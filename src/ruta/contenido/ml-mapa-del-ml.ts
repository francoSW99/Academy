import type { ContenidoLeccion, Fuente } from "../tipos";

// ML y DL · Lección 1 · El mapa del ML: problemas, tipos de aprendizaje y datos.
// Formato escaneable (ML-3): cada idea es una frase clave, una escena guiada y trozos cortos (listas, tarjetas, tablas).
// Fuentes leídas para escribirla: Géron (2025), cap. 1, en el PDF de BrainFran (página del libro = página del PDF − 30);
// Grus (2019) y Provost y Fawcett (2013), también de BrainFran; las notas de MIT 6.390 y el curso de Google, en la web el 2026-11-11.

const fuentes: Fuente[] = [
  {
    id: "geron",
    corta: "Géron (2025)",
    cita: "Géron, A. (2025). Hands-On Machine Learning with Scikit-Learn and PyTorch: Concepts, Tools, and Techniques to Build Intelligent Systems. O’Reilly Media. ISBN 979-8-341-60798-9. Capítulo 1, «The Machine Learning Landscape», pp. 3–39.",
    tipo: "libro",
  },
  {
    id: "mit",
    corta: "MIT 6.390 (2026)",
    cita: "Massachusetts Institute of Technology. (2026). 6.390 Introduction to Machine Learning: lecture notes, chapter 1, «Introduction». MIT EECS. Consultado el 11 de noviembre de 2026.",
    url: "https://introml.mit.edu/notes/",
    tipo: "web",
  },
  {
    id: "google",
    corta: "Google (2026)",
    cita: "Google. (2026). Introduction to Machine Learning: «What is Machine Learning?» y «Supervised Learning». Google for Developers, Machine Learning Education. Actualizado el 27 de enero de 2026.",
    url: "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml",
    tipo: "web",
  },
  {
    id: "grus",
    corta: "Grus (2019)",
    cita: "Grus, J. (2019). Data Science from Scratch: First Principles with Python (2.ª ed.). O’Reilly Media. ISBN 978-1-492-04113-9. Capítulo 11, «Machine Learning».",
    tipo: "libro",
  },
  {
    id: "provost",
    corta: "Provost y Fawcett (2013)",
    cita: "Provost, F., y Fawcett, T. (2013). Data Science for Business: What You Need to Know About Data Mining and Data-Analytic Thinking. O’Reilly Media. Capítulo 2, «Business Problems and Data Science Solutions».",
    tipo: "libro",
  },
  {
    id: "lifesat",
    corta: "datos de Géron (2025)",
    cita: "Géron, A. (2025). lifesat.csv y lifesat_full.csv [Conjuntos de datos del capítulo 1: índice Better Life de la OCDE y PIB per cápita del Banco Mundial]. GitHub.",
    url: "https://github.com/ageron/data/tree/main/lifesat",
    tipo: "web",
  },
];

export const mapaDelMl: ContenidoLeccion = {
  n: "01",
  revisada: "2026-11-11",
  resumen: "El mapa completo en 5 ideas: qué es ML, cómo se describe un problema, qué tipos de problema y de aprendizaje existen, y por qué mandan los datos. Cada idea se aprende mirando y tocando.",

  ideas: [
    {
      titulo: "ML aprende de ejemplos, no de reglas escritas",
      clave: "Machine learning es entrenar un programa, el **modelo**, para que prediga a partir de datos, en vez de escribirle las reglas a mano.",
      texto: [
        "El mismo problema, resuelto de dos formas: ¿esta foto es de un gato o de un perro?",
        { figura: "reglasOEjemplos" },
        {
          lista: [
            "**Con reglas:** tú descubres los patrones y los escribes. Cada cambio pide una regla nueva.",
            "**Con ML:** el modelo descubre los patrones en los ejemplos. Si el mundo cambia, se reentrena con datos nuevos.",
            "**Guardar datos no es aprender:** descargar toda Wikipedia no hace a tu computador mejor en ninguna tarea.",
          ],
        },
        "**¿Cuándo conviene usar ML?** En cuatro situaciones:",
        {
          tabla: {
            columnas: ["Situación", "Ejemplo"],
            filas: [
              ["La solución pide una lista larga de reglas", "El filtro de spam"],
              ["El problema es muy complejo para programarlo", "Reconocer voz"],
              ["El entorno cambia seguido", "El spam que cambia de palabras"],
              ["Quieres descubrir patrones en muchos datos", "Ver qué palabras predicen el spam"],
            ],
          },
        },
      ],
      cita: { texto: "ML is the process of training a piece of software, called a model, to make useful predictions or generate content (like text, images, audio, or video) from data.", fuente: "google" },
      fuentes: [{ fuente: "geron", donde: "pp. 4–7" }, { fuente: "google", donde: "«What is Machine Learning?»" }, { fuente: "grus", donde: "p. 148" }],
    },
    {
      titulo: "De la tabla a la predicción",
      clave: "Un modelo aprende la relación entre lo que sabes de cada caso (**features**) y lo que quieres predecir (**target**). Entrenar es buscar los números que dejan el error lo más chico posible.",
      texto: [
        "Un caso real del libro de Géron: ¿el dinero hace más feliz a un país?",
        "**Toca cada concepto, en orden.** Se enciende en el gráfico:",
        { escena: "recta" },
        {
          lista: [
            "**La meta es generalizar:** acertar en casos que el modelo nunca vio, no en los datos de entrenamiento.",
            "**El modelo es un medio:** en ML se ajustan modelos para predecir o decidir bien, no para quedarse con el modelo.",
          ],
        },
      ],
      cita: { texto: "Having a good performance measure on the training data is good, but insufficient; the true goal is to perform well on new instances.", fuente: "geron", donde: "p. 21" },
      fuentes: [{ fuente: "geron", donde: "pp. 21–26" }, { fuente: "lifesat" }, { fuente: "mit", donde: "cap. 1 y 1.3" }, { fuente: "google", donde: "«Supervised Learning»" }],
    },
    {
      titulo: "Cuatro problemas típicos",
      clave: "Lo primero es ponerle nombre al problema. El nombre sale de **lo que entrega el modelo**: una clase, un número, grupos o una alerta.",
      texto: [
        { escena: "tareas" },
        "**Casos reales y cómo se llaman:**",
        {
          tabla: {
            columnas: ["Caso real", "Qué entrega", "Se llama"],
            filas: [
              ["¿Este correo es spam?", "Una clase", "Clasificación"],
              ["El precio de una casa", "Un número", "Regresión"],
              ["Los minutos que va a tardar un viaje", "Un número", "Regresión"],
              ["Segmentar clientes por sus compras", "Grupos", "Clustering"],
              ["Fraude con tarjetas de crédito", "Una alerta", "Detección de anomalías"],
              ["Recomendar un producto", "La próxima compra más probable", "Sistema de recomendación"],
            ],
          },
        },
        {
          comprueba: {
            pregunta: "Quieres predecir el consumo de energía de un edificio comercial. ¿Qué tipo de modelo usas?",
            opciones: [
              { texto: "Clasificación", correcta: false, porque: "La clasificación dice si algo pertenece o no a una categoría. El consumo se mide en kilowatts-hora, que es un número: es regresión." },
              { texto: "Regresión", correcta: true, porque: "El consumo se mide en kilowatts-hora, que es un número." },
            ],
          },
        },
        { lista: ["**Los datos también cuentan:** tablas, imágenes, texto y audio piden técnicas distintas. Las verás a lo largo del curso."] },
      ],
      cita: {
        texto: "We divide up supervised learning based on whether the outputs are drawn from a small finite set (classification) or a large finite ordered set or continuous set (regression).",
        fuente: "mit",
        donde: "1.1.1",
      },
      fuentes: [{ fuente: "geron", donde: "pp. 8–13" }, { fuente: "google", donde: "«What is Machine Learning?»" }, { fuente: "mit", donde: "1.1" }],
    },
    {
      titulo: "Cinco formas de aprender",
      clave: "Los tipos de aprendizaje se distinguen por **lo que recibe el modelo para aprender**: respuestas correctas, solo datos, o recompensas.",
      texto: [
        { escena: "supervision" },
        "**Los cinco, de un vistazo:**",
        {
          tabla: {
            columnas: ["Tipo", "Qué recibe", "Caso real"],
            filas: [
              ["Supervisado", "Ejemplos con la respuesta correcta", "Filtro de spam"],
              ["No supervisado", "Ejemplos sin respuesta", "Segmentar clientes"],
              ["Semi-supervisado", "Pocas respuestas y muchos ejemplos sin ellas", "Google Photos"],
              ["Auto-supervisado", "Datos sin etiquetar: tapa una parte y la predice", "Los LLM"],
              ["Por refuerzo", "Recompensas o castigos por sus acciones", "AlphaGo"],
            ],
          },
        },
        {
          lista: [
            "**Etiquetar cuesta tiempo y dinero.** Por eso existen el semi-supervisado y el auto-supervisado.",
            "**Para que sea supervisado, el target tiene que estar en tus datos**, no solo existir en principio.",
            "**Transfer learning:** un modelo ya entrenado se ajusta a tu tarea. Es una de las técnicas más importantes del ML de hoy.",
          ],
        },
      ],
      cita: { texto: "Metaphorically, a teacher “supervises” the learner by carefully providing target information along with a set of examples.", fuente: "provost", donde: "p. 24" },
      fuentes: [{ fuente: "geron", donde: "pp. 10–17" }, { fuente: "provost", donde: "p. 24" }, { fuente: "google", donde: "«What is Machine Learning?»" }, { fuente: "mit", donde: "1.1" }, { fuente: "grus", donde: "p. 148" }],
    },
    {
      titulo: "El modelo vale lo que valen sus datos",
      clave: "Un modelo solo aprende lo que está en sus datos. Si son pocos, sesgados, sucios o irrelevantes, falla aunque el algoritmo sea bueno.",
      texto: [
        { escena: "representativos" },
        "**Los datos fallan de 4 formas:**",
        {
          lista: [
            "**Pocos datos:** un problema simple suele pedir miles de ejemplos. Imágenes o voz, millones.",
            "**No representativos:** no se parecen a los casos en que vas a usar el modelo. Es lo que acabas de ver.",
            "**Mala calidad:** errores, outliers y ruido esconden el patrón. Por eso los datos se limpian.",
            "**Features irrelevantes:** basura entra, basura sale. Elegir y crear buenas features se llama feature engineering.",
          ],
        },
        "**Grande no significa representativo.** El caso más famoso:",
        { figura: "encuesta" },
        {
          lista: [
            "Las direcciones salieron de guías de teléfono y listas de suscriptores: gente con más dinero.",
            "Respondió menos del 25 % de los encuestados.",
            "Se llama **sesgo de muestreo**.",
            "**Un buen dataset es grande y diverso.** Cien años de datos, pero solo de julio, predicen mal la lluvia de enero.",
          ],
        },
      ],
      cita: { texto: "It is crucial to use a training set that is representative of the cases you want to generalize to.", fuente: "geron", donde: "p. 29" },
      fuentes: [{ fuente: "geron", donde: "pp. 27–31" }, { fuente: "lifesat" }, { fuente: "google", donde: "«Supervised Learning»" }],
    },
  ],

  consejos: [
    {
      titulo: "Decide primero si el problema es de ML",
      texto: "ML conviene cuando se da al menos una de estas 4 situaciones:",
      puntos: [
        "**Muchas reglas:** la solución actual pide una lista larga de reglas que hay que mantener.",
        "**Demasiado complejo:** nadie sabe escribir el programa, como al reconocer voz.",
        "**Cambia seguido:** el entorno se mueve y hay que reentrenar con datos nuevos.",
        "**Patrones escondidos:** quieres descubrir algo en una gran cantidad de datos.",
        "**El encuadre es tuyo:** tú defines el problema, los datos y cómo se valida la solución.",
      ],
      fuentes: [{ fuente: "geron", donde: "p. 7" }, { fuente: "mit", donde: "cap. 1" }],
    },
    {
      titulo: "Pide el resultado en casos nuevos",
      texto: "Lo que importa es cómo rinde el modelo fuera de sus datos de entrenamiento.",
      puntos: [
        "**No alcanza** un buen número en los datos con que se entrenó.",
        "**Pregúntale a tu agente:** ¿con qué datos mediste? ¿El modelo los vio al entrenar?",
      ],
      fuentes: [{ fuente: "geron", donde: "p. 21" }],
    },
    {
      titulo: "Nombra la tarea antes de pedir un modelo",
      texto: "Del nombre salen las técnicas que sirven. Dile a tu agente tres cosas:",
      puntos: [
        "**Qué tarea es:** clasificación, regresión, clustering o detección de anomalías.",
        "**Qué entrega:** una clase, un número, grupos o una alerta.",
        "**Con qué datos:** una tabla, imágenes, texto o audio.",
      ],
      fuentes: [{ fuente: "geron", donde: "pp. 8–9" }],
    },
    {
      titulo: "Revisa si tienes las respuestas en tus datos",
      texto: "Sin etiquetas no hay aprendizaje supervisado.",
      puntos: [
        "**Mira si el target está guardado** en tus datos. No basta con que exista en principio.",
        "**Conseguir etiquetas es una inversión:** toma tiempo y dinero.",
        "**Si tienes pocas:** parte de un modelo ya entrenado y ajústalo, antes de etiquetar todo a mano.",
      ],
      fuentes: [{ fuente: "provost", donde: "p. 24" }, { fuente: "geron", donde: "pp. 14–16" }],
    },
    {
      titulo: "Revisa los datos antes que el modelo",
      texto: "Una pregunta por cada falla de los datos:",
      puntos: [
        "**¿Son suficientes?** Un problema simple suele pedir miles de ejemplos.",
        "**¿Representan los casos reales?** Mira de dónde salió la muestra y qué casos no cubre.",
        "**¿Están limpios?** Busca errores, outliers y valores que faltan.",
        "**¿Las features sirven?** Que haya suficientes relevantes y pocas irrelevantes.",
      ],
      fuentes: [{ fuente: "geron", donde: "pp. 27–31" }],
    },
  ],

  practica: "Toma un problema de tu trabajo, o una oferta de ML engineer que te interese, y llena esta ficha sin código:",
  practicaPuntos: [
    "**Los datos:** qué es una instancia, cuáles son sus features y cuál es el target.",
    "**La tarea:** cuál de las 4 es y qué entrega el modelo.",
    "**El aprendizaje:** cuál de los 5 tipos usarías.",
    "**El riesgo:** cuál de las 4 fallas de datos te preocupa más.",
    "**Después:** pídele un plan a tu agente con esa ficha, y revisa que respete cada punto.",
  ],

  preguntas: [
    "Tengo este problema: [descríbelo]. Antes de proponer un modelo, dime qué tipo de tarea de ML es, qué sería una instancia, qué features y qué target usarías, y con qué medida sabríamos si funciona.",
    "Explícame la diferencia entre aprendizaje supervisado, no supervisado, semi-supervisado, auto-supervisado y por refuerzo, con un ejemplo de [tu industria] para cada uno.",
    "¿Cómo reviso si mis datos de entrenamiento representan los casos en que voy a usar el modelo? Dame una lista de comprobaciones.",
  ],

  fuentes,
};
