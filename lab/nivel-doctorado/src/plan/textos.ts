// Lo que dicen las tablas del plan. Los números de cobertura salen de datos/cobertura.json; los de «hoy» se contaron en la app
// publicada el 14-12-2026 y el 1-1-2027 (docs/nivel-doctorado/estudio.md explica cómo).

/** Qué cambia en cada lección: tema, hoy (medido), nuevo y dónde verlo. */
export const CAMBIOS: { que: string; hoy: string; nuevo: string; ver: [string, string] }[] = [
  { que: "Rigor", hoy: "Ninguna demostración en 15 lecciones; una derivación de una línea", nuevo: "Definición, teorema y demostración. Cada línea mueve la figura de al lado", ver: ["#teorema-1", "Teorema 1"] },
  { que: "Fórmulas", hoy: "Van escritas como texto", nuevo: "Fórmulas de libro. Tocas un símbolo y te dice qué es y cuánto vale", ver: ["#valle", "Idea 3"] },
  { que: "Gráficos", hoy: "En 13 de 14 lecciones de ML hay letras de menos de 10 px en el celular", nuevo: "Un solo gráfico para todo: ejes con unidad, letra pareja y una cruz para leer valores", ver: ["#figura-3", "Figura 3"] },
  { que: "Animación", hoy: "66 de 165 cambios de paso saltan y en 60 el dibujo queda quieto", nuevo: "Un mismo reloj: pausa, arrastra, avanza paso a paso o cambia la velocidad", ver: ["#figura-4", "Figura 4"] },
  { que: "Algoritmo", hoy: "1 bloque de código en 15 lecciones y ningún algoritmo paso a paso", nuevo: "El algoritmo en palabras: predices qué hará, lo corres y encuentras el paso malo. Sin sintaxis", ver: ["#laboratorio", "Laboratorio"] },
  { que: "Práctica", hoy: "Solo opción múltiple", nuevo: "Problemas con número, pistas y solución. El sistema reconoce tu error típico", ver: ["#problemas", "Problemas"] },
  { que: "Investigación", hoy: "1 artículo de arXiv citado", nuevo: "Un paper leído por dentro: qué midió, su figura rehecha y lo que no prueba", ver: ["#figura-5", "Figura 5"] },
  { que: "Presentación", hoy: "Todas se titulan «Academy» y en ML dicen «1 min de lectura»", nuevo: "Título propio, tiempo real, un resultado por pantalla y la teoría al centro", ver: ["#leccion", "La lección"] },
  { que: "Calidad", hoy: "Sin pruebas automáticas", nuevo: "Cada número se recalcula con NumPy. Si no coincide, la lección no sale", ver: ["", "En el repositorio"] },
];

/** La condición de Fran (1-1-2027): todo lo académico, pero visual, didáctico y con poco texto. */
export const REGLA: { que: string; como: string; prueba: string }[] = [
  { que: "Del problema al teorema", como: "Parte del problema formal. Un resultado por pantalla, con su ecuación al lado de su figura", prueba: "Cada ecuación tiene figura y dice para qué sirve" },
  { que: "Nada sin definir", como: "Cada símbolo se explica en la pantalla donde aparece", prueba: "Alguien que no conoce el tema lee la lección y marca lo que no entiende" },
  { que: "Primero se ve", como: "La ecuación y la figura están juntas. Mueves un valor y cambian las dos", prueba: "Ninguna idea empieza con texto largo" },
  { que: "Poco texto", como: "Puntos y frases cortas. Lo que sobra queda detrás de un toque", prueba: "Un programa marca todo texto visible de más de 30 palabras" },
  { que: "Demostrar es mover", como: "Cada línea de la demostración cambia la figura de al lado. Nunca un bloque de álgebra", prueba: "Una línea sin su cambio en la figura no pasa" },
  { que: "Tú haces algo", como: "Predices antes de ver, arrastras, buscas el paso malo", prueba: "Al menos un reto corto por idea" },
  { que: "Un problema real", como: "Cada lección usa un problema de ingeniería y datos reales", prueba: "El problema del inicio tiene respuesta al cierre" },
  { que: "En tramos cortos", como: "Una idea se estudia en unos 5 minutos y se puede dejar ahí", prueba: "Tú estudias una lección y dices dónde te aburriste" },
];

/** La app fuera de la lección. «Hoy» se midió en el sitio publicado el 1-1-2027, en un celular de 390 px. */
export const APP: { que: string; hoy: string; nuevo: string }[] = [
  { que: "Inicio", hoy: "Promete «visual» y no tiene ninguna figura", nuevo: "Abre con una figura viva y dice qué vas a saber hacer" },
  { que: "Página del curso", hoy: "Una lista de 121 lecciones, con 107 en «Pronto»: 16 pantallas de celular", nuevo: "Arriba, tu día. Debajo, el mapa de temas con lo que ya dominas" },
  { que: "Tu avance", hoy: "Marcas «hecha» a mano y queda solo en ese navegador", nuevo: "Cuenta lo que resolviste. Lo descargas y lo llevas a otro equipo, sin cuenta" },
  { que: "Repaso", hoy: "No hay", nuevo: "Tres preguntas al día, cada vez más espaciadas" },
  { que: "Buscar", hoy: "No hay", nuevo: "Buscas un concepto o un símbolo y llegas a la idea exacta" },
  { que: "Compartir y citar", hoy: "Las lecciones se titulan «Academy» y ninguna página tiene imagen al compartir", nuevo: "Título e imagen propios, versión, fecha y cómo citarla" },
  { que: "Accesibilidad", hoy: "Medí 3 lecciones: todas tienen enlaces que solo se distinguen por el color, y 2, texto con poco contraste", nuevo: "Cero fallas automáticas. Si aparece una, no se publica" },
  { que: "Portafolio", hoy: "No hay", nuevo: "Una página con tus proyectos, su código y sus métricas, para mandar a un reclutador" },
];

/** Las rondas de una entrevista de ML engineer: qué piden, qué hay hoy y qué suma el plan. */
export const RONDAS: { ronda: string; piden: string; hoy: string; plan: string }[] = [
  { ronda: "Algoritmos", piden: "Resolver problemas de arreglos, hash, árboles o grafos contra el reloj", hoy: "1 lección, en pseudocódigo", plan: "Cómo piensa un algoritmo I y II: explicas la idea y su costo. Escribirlos a mano queda fuera" },
  { ronda: "Código de ML", piden: "Escribir desde cero una logística, k-⁠medias o atención", hoy: "Se explican; no se escriben", plan: "Sigues cada algoritmo paso a paso. Escribirlo a mano queda fuera" },
  { ronda: "Encontrar el error", piden: "Arreglar un entrenamiento que no aprende", hoy: "Se diagnostica con gráficos", plan: "Auditar un resultado de Claude: del síntoma a la causa" },
  { ronda: "Ronda con asistente de IA", piden: "Usar el asistente y defender lo que entrega", hoy: "Solo en AI Engineering", plan: "Cómo resuelve Claude un problema y por qué elige una respuesta" },
  { ronda: "Fundamentos de ML", piden: "Explicar por qué funciona y cuándo falla, en voz alta", hoy: "Es lo más fuerte del temario", plan: "Preguntas orales con rúbrica al cerrar cada módulo" },
  { ronda: "Diseño de sistemas", piden: "Diseñar en 45 minutos un feed, un buscador o un detector de fraude", hoy: "1 lección esencial y 1 optativa", plan: "Casos de diseño I y II, más recomendar y ordenar" },
  { ronda: "Conductual y charla técnica", piden: "Contar decisiones tuyas y defender un proyecto", hoy: "1 lección", plan: "Historias sacadas de tu proyecto y una defensa con rúbrica" },
];

type Ronda = { ronda: string; piden: string; hoy: string; plan: string };
/** Las rondas que describen las guías de AI engineer y de data scientist. Son de terceros: orientan, no son la regla de una empresa. */
export const RONDAS_AI: Ronda[] = [
  { ronda: "Código práctico", piden: "Programar una función o una app chica, a veces sin IA", hoy: "Pseudocódigo", plan: "Repasos: cómo piensa un algoritmo y auditar a Claude. Escribir a mano queda fuera" },
  { ronda: "Diseño con IA generativa", piden: "Un asistente con RAG o un agente, con su costo, demora y fallas", hoy: "El método y 3 simulacros", plan: "Casos de diseño I y II, resueltos" },
  { ronda: "Evals", piden: "Cómo sabes que funciona y que no empeoró", hoy: "3 lecciones, sin estadística", plan: "Cuántos casos necesita tu eval, y aprender del uso real" },
  { ronda: "Conversación con un cliente", piden: "Sacar requisitos y decir que no a tiempo", hoy: "1 lección optativa", plan: "Pasa a esencial" },
];
export const RONDAS_DS: Ronda[] = [
  { ronda: "SQL en vivo", piden: "Ventanas, CTE y cohortes contra el reloj", hoy: "2 lecciones, sin reloj", plan: "Pensar una consulta paso a paso. Escribirla contra el reloj queda fuera" },
  { ronda: "Caso de producto", piden: "Una métrica cayó: por qué, y qué harías", hoy: "De paso, en la lección de entrevistas", plan: "El caso de producto" },
  { ronda: "Estadística y experimentos", piden: "Diseñar un A/B y notar cuándo engaña", hoy: "Diseño, potencia y p-valor", plan: "Cuando un A/B engaña, y más señal con los mismos usuarios" },
  { ronda: "Causa sin experimento", piden: "Medir un efecto cuando no se puede sortear", hoy: "Diferencias en diferencias, variables instrumentales y discontinuidad", plan: "Propensión, doble robustez y control sintético" },
];

/** El núcleo y el menú del doctorado en ML de Carnegie Mellon, contra el temario. */
export const DOCTORADO: { curso: string; exige: string; hoy: string; plan: string }[] = [
  { curso: "10-715 · Introducción avanzada a ML", exige: "Kernels, boosting, VC, aprendizaje en línea", hoy: "Kernels y boosting", plan: "Riesgo y PAC; VC y Rademacher; exploración" },
  { curso: "36-705 · Estadística intermedia", exige: "Concentración, asintótica, minimax, Bayes, bootstrap", hoy: "Verosimilitud, Bayes y bootstrap", plan: "Concentración; Fisher, Cramér–Rao y asintótica" },
  { curso: "10-725 · Optimización", exige: "Convexidad, dualidad, tasas, segundo orden", hoy: "Descenso de gradiente, sin tasas", plan: "Un módulo de 3 lecciones. La muestra es la primera pieza" },
  { curso: "10-708 · Modelos gráficos", exige: "Modelos gráficos, EM, variacional, MCMC", hoy: "Mezclas gaussianas", plan: "Un módulo de 4 lecciones" },
  { curso: "10-716 · ML avanzado", exige: "Sobreparametrización, sesgo implícito", hoy: "Doble descenso, de paso", plan: "Más parámetros que datos" },
  { curso: "10-707 y 10-723 · Deep learning e IA generativa", exige: "VAE, difusión, autosupervisado", hoy: "VAE y difusión, optativas", plan: "Pasan a esenciales, más autosupervisado" },
  { curso: "10-703 · Refuerzo profundo", exige: "MDP, gradiente de política, actor-crítico", hoy: "Cubierto en Research", plan: "Igual" },
  { curso: "Investigación propia", exige: "Una tesis original, con jurado", hoy: "Tu primer estudio (R0 a R5)", plan: "Igual, más réplicas de papers. La tesis no la reemplaza un curso" },
];

export const FASES: { t: string; que: string; listo: string }[] = [
  { t: "Mejorar por completo lo que ya existe", que: "Las 15 lecciones publicadas: errores, animaciones, gráficos y profundidad académica, siempre más visual y con menos texto. Parte por Descenso de gradiente, que estrena las piezas nuevas.", listo: "las 15 cumplen su ficha y cada número pasa por NumPy." },
  { t: "Aprender de los errores", que: "Cada lección deja anotado qué estaba mal, qué aburría y qué lo habría evitado.", listo: "cada error repetido tiene una regla o una prueba que lo detiene." },
  { t: "Fijar el estándar", que: "La guía de lecciones, las piezas comunes y las pruebas se reescriben con lo aprendido, no antes.", listo: "apruebas el estándar y una lección nueva lo cumple de principio a fin." },
  { t: "Crear el resto, módulo por módulo", que: "Las lecciones que faltan nacen con ese estándar. Primero todo lo de la salida de Industria.", listo: "el mapa de arriba se ve completo en «Ya publicado»." },
  { t: "Proyecto, réplicas y simulacros", que: "En su sección propia: tu pronóstico solar en producción, papers replicados y entrevistas con rúbrica.", listo: "tienes un sistema vivo durante meses, que otra persona puede revisar." },
];

/** Lo que Fran ya decidió el 1-1-2027. */
export const DECIDIDO: { t: string; que: string }[] = [
  { t: "Sin código literal", que: "No se estudia Python ni se escribe código. Se entienden los algoritmos y cómo Claude trabaja, decide y llega a un resultado." },
  { t: "Primero, lo que ya existe", que: "Se mejoran por completo las 15 lecciones. De ahí sale el estándar para crear el resto." },
  { t: "Académica y teórica, sí o sí", que: "El lector es ingeniero y apunta a senior o a investigación. La matemática va al centro, no escondida." },
  { t: "Visual y entretenido", que: "Mucha teoría y matemática avanzada, pero con gráficos, animaciones y puntos. Nada de párrafos grandes." },
  { t: "Nada va aparte", que: "El nivel académico entra en las lecciones actuales. No hay una sección de doctorado." },
  { t: "Los problemas van en Proyectos", que: "Las lecciones del curso son la teoría necesaria." },
];

export const DECISIONES: { t: string; r: string; porque: string }[] = [
  { t: "¿Sumo las 28 lecciones nuevas de ML?", r: "sí, primero las 15 del trabajo", porque: "Se escriben después de mejorar lo que existe. Las 12 de doctorado siguen, y la de AWS queda al final, como decidiste: GCP primero. En los otros dos cursos la regla es la misma." },
];

export const EVIDENCIA: { dice: string; cambia: string; fuente: string; url: string; leido: string }[] = [
  { dice: "52 ingenieros aprendieron una librería. Con IA sacaron 50\u00a0% en la prueba; a mano, 67\u00a0%", cambia: "Primero predices qué hará el algoritmo; después ves qué hizo la IA", fuente: "Shen y Tamkin (2026), de Anthropic, que hace Claude", url: "https://www.anthropic.com/research/AI-assistance-coding-skills", leido: "original" },
  { dice: "Casi 1.000 estudiantes: con un chat libre practicaron mejor, pero sin él rindieron 17\u00a0% menos", cambia: "Pistas por pasos, nunca la respuesta de entrada", fuente: "Bastani et al. (2025), PNAS", url: "https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html", leido: "resumen" },
  { dice: "Animar ayuda poco en promedio (g\u00a0=\u00a00,23)", cambia: "Solo se anima cuando el cambio es la idea", fuente: "Berney y Bétrancourt (2016)", url: "https://archive-ouverte.unige.ch/unige:92234", leido: "resumen" },
  { dice: "Pasar de un gráfico a otro con una transición ayuda a seguir qué cambió", cambia: "Nada salta", fuente: "Heer y Robertson (2007)", url: "https://par.nsf.gov/servlets/purl/10172013", leido: "resumen" },
  { dice: "Practicar con preguntas y repartir el repaso rinde más que releer", cambia: "Problemas en cada lección y repaso espaciado", fuente: "Dunlosky et al. (2013)", url: "https://www.aft.org/ae/fall2013/dunlosky", leido: "resumen" },
  { dice: "Explicarse a uno mismo mejora el aprendizaje (g\u00a0=\u00a00,55)", cambia: "Ordenar y justificar demostraciones", fuente: "Bisra et al. (2018)", url: "https://doi.org/10.1007/s10648-018-9434-x", leido: "resumen" },
  { dice: "Ver la definición de un símbolo al tocarlo acorta la lectura de un paper", cambia: "Cada símbolo tiene su ficha", fuente: "Head et al. (2021), ScholarPhi", url: "https://arxiv.org/abs/2009.14237", leido: "resumen" },
];

export const EMPLEO: { dice: string; fuente: string; url: string }[] = [
  { dice: "Qué pide el examen de IA generativa de AWS, con el peso de cada parte", fuente: "AWS, AIP-C01", url: "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html" },
  { dice: "Qué pide el de apps y agentes de Microsoft", fuente: "Microsoft, AI-103", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103" },
  { dice: "Cómo se entrevista a un AI engineer", fuente: "University of Pennsylvania, 25-06-2026", url: "https://careerservices.upenn.edu/blog/2026/06/25/45-ai-engineer-interview-questions-answers-2026-guide/" },
  { dice: "Qué nombran 7.693 avisos de data scientist", fuente: "InterviewStack, junio de 2026", url: "https://interviewstack.io/blog/data-scientist-skills-companies-want-2026" },
  { dice: "Cómo se entrevista a un data scientist en Google", fuente: "Exponent, guía de terceros", url: "https://www.tryexponent.com/guides/google-data-scientist-interview" },
  { dice: "Qué nombran 648 avisos de ML engineer, y los años que piden", fuente: "Jobpedia, 90 días hasta el 25-12-2026", url: "https://jobpedia.ai/roles/machine-learning-engineer" },
  { dice: "El 6\u00a0% de 2.698 avisos de IA y ML en Estados Unidos es de entrada", fuente: "SimpleApply, 30 días hasta el 15-10-2026", url: "https://simpleapply.ai/blog/ai-ml-engineer-job-market-2026" },
  { dice: "En todos los oficios de Estados Unidos, los avisos de entrada bajaron 7,5\u00a0% en un año y los de nivel alto subieron 14,7\u00a0%", fuente: "Indeed Hiring Lab, 23-07-2026", url: "https://www.hiringlab.org/2026/07/23/the-labor-market-is-tilting-toward-seniority/" },
  { dice: "284 preguntas de la ronda de código de ML", fuente: "Clozo, 24-10-2026", url: "https://interview.clozo.ai/blog/ml-coding/" },
  { dice: "Cómo son las entrevistas de Meta", fuente: "Meta Careers", url: "https://www.metacareers.com/hiring-process/" },
  { dice: "Cómo son las de Amazon para Applied Scientist", fuente: "Amazon Jobs", url: "https://amazon.jobs/content/en/how-we-hire/applied-scientist-interview-prep" },
  { dice: "El plan de estudios del doctorado en ML", fuente: "Carnegie Mellon University", url: "https://ml.cmu.edu/prospective-students/ml-phd" },
];
