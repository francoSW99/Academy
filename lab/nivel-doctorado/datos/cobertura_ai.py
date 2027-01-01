# AI Engineering medido igual que ML: qué necesita saber un AI engineer, quién lo pide y dónde lo enseña Academy.
#   python3 datos/cobertura_ai.py   → datos/cobertura-ai.json y docs/nivel-doctorado/cobertura-ai.md (después de cobertura.py)
from cobertura_comun import medir

FUENTES = {
    "av": ("465 avisos", "T", "Conteo propio de Academy: 465 avisos de productos de IA, 05-11-2026 (docs/roadmap)", "", "repositorio"),
    "am": ("504 avisos", "T", "Conteo propio de Academy: 504 avisos de modelos, 05-11-2026 (docs/roadmap)", "", "repositorio"),
    "is": ("InterviewStack", "T", "InterviewStack. How AI is changing the AI engineer role: 4.155 avisos, junio de 2026", "https://interviewstack.io/blog/how-ai-is-changing-ai-engineer-2026", "buscador"),
    "aw": ("AWS AIP-C01", "T", "Amazon Web Services. Generative AI Developer Professional (AIP-C01) exam guide", "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html", "buscador"),
    "ms": ("Microsoft AI-103", "T", "Microsoft Learn. Study guide for Exam AI-103: Developing AI Apps and Agents on Azure, 16-04-2026", "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103", "buscador"),
    "nv": ("NVIDIA NCP-AAI", "T", "NVIDIA. Certified Professional: Agentic AI", "https://www.nvidia.com/en-us/learn/certification/agentic-ai-professional", "buscador"),
    "en": ("Guías de entrevista", "E", "University of Pennsylvania, Career Services (2026). 45+ AI Engineer Interview Questions; se contrastó con TechInterview y Exponent", "https://careerservices.upenn.edu/blog/2026/06/25/45-ai-engineer-interview-questions-answers-2026-guide/", "buscador"),
    "as": ("Aminian y Sheng", "E", "Aminian, A. y Sheng, H. (2024). Generative AI System Design Interview: 10 casos", "https://bytebytego.com/courses/genai-system-design-interview", "buscador"),
    "c8": ("CMU 11-868", "D", "Carnegie Mellon University. 11-868: Large Language Model Systems, otoño de 2026", "https://llmsystem.github.io/llmsystem2026fall/docs/Syllabus/", "buscador"),
    "c9": ("CMU 15-779", "D", "Carnegie Mellon University. 15-779: Advanced Topics in ML Systems (LLM Edition), otoño de 2025", "https://www.cs.cmu.edu/~zhihaoj2/15-779/schedule.html", "buscador"),
    "be": ("Berkeley Agentic AI", "D", "University of California, Berkeley. CS294/194-196: Agentic AI, otoño de 2025", "https://rdi.berkeley.edu/agentic-ai/f25", "buscador"),
    "s6": ("Stanford CS336", "D", "Stanford University. CS336: Language Modeling from Scratch", "https://github.com/stanford-cs336", "buscador"),
    "mi": ("Miller", "D", "Miller, E. (2024). Adding Error Bars to Evals. arXiv:2411.00640", "https://arxiv.org/abs/2411.00640", "buscador"),
    "ne": ("NeurIPS", "D", "NeurIPS 2026. Main Track Handbook: lista de control de reproducibilidad", "https://neurips.cc/Conferences/2026/MainTrackHandbook", "buscador"),
    "ow": ("OWASP", "L", "OWASP. Top 10 for Agentic Applications 2026", "https://genai.owasp.org/ai-security-initiative/top-10-for-agentic-applications/", "buscador"),
    "yo": ("Criterio propio", "L", "Criterio propio: se pide en la práctica, pero ninguna de estas fuentes lo nombra", "", "sin fuente"),
}
NUEVAS = {
    "App con un LLM": {
        "interfaz-de-una-app-de-ia": ("La interfaz de una app de IA: streaming, estado y errores", 1),
    },
    "RAG con evals": {
        "documentos-e-imagenes": ("Documentos de verdad: PDF, tablas e imágenes", 1),
    },
    "Medir en serio": {
        "cuantos-casos": ("¿Cuántos casos necesita tu eval? Intervalos, jueces y acuerdo", 1),
        "aprender-del-uso": ("Aprender del uso real: feedback, A/B y ciclo de datos", 1),
    },
    "Producción": {
        "ia-en-la-nube": ("IA en la nube de una empresa: Vertex AI, Bedrock y Foundry", 1),
    },
    "Casos de diseño": {
        "casos-ia-1": ("Casos de diseño I: asistente con RAG y agente de soporte", 1),
        "casos-ia-2": ("Casos de diseño II: agente de código, voz y contenido generado", 1),
    },
    "Sistemas de modelos": {
        "como-calcula-la-gpu": ("Cómo calcula una GPU: núcleos, memoria y compiladores", 2),
        "inferencia-a-escala": ("Inferencia a escala: separar prefill y decode, y repartir pedidos", 2),
        "entrenar-agentes": ("Entrenar un agente: entornos, recompensas y tareas verificables", 2),
    },
}
PUENTES = {
    "repaso-algoritmos": ("Repaso: cómo piensa un algoritmo", "ml+/como-piensa-un-algoritmo-1"),
    "repaso-auditar": ("Repaso: auditar un resultado de Claude", "ml+/auditar-a-claude"),
    "repaso-kubernetes": ("Repaso: Kubernetes, lo justo", "ml+/kubernetes-para-ml"),
    "repaso-conductual": ("Repaso: la entrevista conductual", "ml/entrevista-conductual"),
}
AREAS = [
("Software", [
    ("Python como lenguaje de trabajo", "av is en", "ai/python-lenguaje-tecnico", "c", ""),
    ("TypeScript: qué resuelve en una app de IA", "av", "ai/proyecto-por-dentro", "m", "+interfaz-de-una-app-de-ia"),
    ("HTTP, APIs y JSON", "aw", "ai/http-apis-json", "c", ""),
    ("Backend, permisos y webhooks", "aw", "ai/backend-y-autenticacion", "c", ""),
    ("Bases de datos y SQL", "av", "ai/bases-de-datos-y-sql", "c", ""),
    ("Git y revisión de código", "yo", "ai/git-y-github ai/verificar-y-preparar-repo", "c", ""),
    ("Especificar antes de construir", "yo", "ai/spec-y-diseno", "c", ""),
    ("Dirigir un agente de código", "av am", "ai/primer-agente-de-codigo ai/tu-flujo-agentic", "c", ""),
]),
("El modelo por dentro", [
    ("Tokens, contexto y muestreo", "en as", "ai/como-funciona-un-llm", "c", ""),
    ("Atención y Transformer", "as s6 c9", "ai/atencion-y-transformers", "c", ""),
    ("Decisiones de arquitectura moderna", "s6 c8 c9", "ai/m-arquitectura-moderna", "m", "!ai/m-arquitectura-moderna"),
    ("Elegir modelo: calidad, costo y demora", "aw ms en", "ai/elegir-modelo-y-costo ai/benchmarks", "c", ""),
    ("Modelos abiertos y Hugging Face", "am", "ai/hugging-face-el-hub ai/abiertos-o-cerrados", "c", ""),
]),
("App con un LLM", [
    ("Prompting y versiones de un prompt", "aw ms en", "ai/prompting-tecnico", "c", ""),
    ("Contexto: qué ve el modelo", "en", "ai/context-engineering", "c", ""),
    ("Streaming, reintentos y límites de uso", "aw en", "ai/llamada-a-la-api", "c", ""),
    ("Salidas estructuradas", "yo", "ai/salidas-estructuradas", "c", ""),
    ("Tool calling", "av aw ms", "ai/tool-calling", "c", ""),
    ("Caché, ruteo y respaldo entre modelos", "aw en", "ai/elegir-modelo-y-costo ai/llamada-a-la-api", "c", ""),
    ("Interfaz: esperar, desconfiar y corregir", "yo", "ai/de-script-a-producto", "m", ">ai/de-script-a-producto"),
]),
("RAG", [
    ("Cuándo usar RAG", "av is aw ms en as c8", "ai/por-que-rag", "c", ""),
    ("Limpiar y cortar documentos", "aw", "ai/primero-los-datos ai/cortar-en-trozos", "c", ""),
    ("PDF, tablas e imágenes", "ms", "ai/voz-imagen-y-video", "m", "+documentos-e-imagenes"),
    ("Embeddings y bases vectoriales", "av is aw ms", "ai/embeddings-y-bases-vectoriales", "c", ""),
    ("El índice vectorial por dentro: HNSW", "c8", "ai/embeddings-y-bases-vectoriales", "m", ">ai/embeddings-y-bases-vectoriales"),
    ("Búsqueda híbrida y reordenar", "ms aw", "ai/buscar-palabras-o-significado ai/cuando-la-busqueda-falla", "c", ""),
    ("Responder con fuentes", "ms", "ai/responder-con-fuentes", "c", ""),
    ("Medir la búsqueda y la respuesta", "aw ms en", "ai/evaluar-un-rag", "c", ""),
]),
("Agentes", [
    ("Workflow o agente", "av aw ms nv en", "ai/workflow-o-agente", "c", ""),
    ("El loop y el harness", "nv", "ai/loop-del-agente ai/anatomia-de-un-harness", "c", ""),
    ("MCP e integraciones", "av aw", "ai/mcp", "c", ""),
    ("Memoria del agente", "ms nv", "ai/memoria-del-agente", "c", ""),
    ("Sistemas multi-agente", "av ms nv be", "ai/multi-agente-o-no ai/quien-tiene-el-plan", "c", ""),
    ("Frameworks: LangChain, LangGraph y SDK", "av is", "ai/langchain-y-langgraph ai/sdks-de-agentes", "c", ""),
    ("Aprobación humana de acciones", "ms nv", "ai/herramientas-y-permisos", "c", ""),
]),
("Evaluar", [
    ("Primeros evals con casos reales", "av aw ms en", "ai/primeros-evals", "c", ""),
    ("Cuántos casos y qué error tiene la nota", "mi", "", "f", "+cuantos-casos"),
    ("Juez automático y acuerdo con personas", "aw en", "ai/primeros-evals", "m", "+cuantos-casos"),
    ("Evaluar un agente completo", "aw nv be", "ai/evaluar-un-agente", "c", ""),
    ("Evals como puerta antes de publicar", "aw", "ai/desplegar", "c", ""),
    ("Feedback de usuarios y A/B", "aw", "ai/sistemas-que-se-mejoran-solos", "m", "+aprender-del-uso"),
    ("Evaluar modelos de lenguaje", "am s6", "ai/m-evaluar-llms", "c", ""),
]),
("Seguridad y gobierno", [
    ("Inyección de prompt y fugas", "aw ow be", "ai/seguridad-del-agente", "c", ""),
    ("Filtros de entrada y salida", "aw ms nv", "ai/seguridad-del-agente ai/lo-obligatorio-en-codigo", "c", ""),
    ("Sandbox y permisos mínimos", "ow", "ai/sandbox-y-contencion ai/herramientas-y-permisos", "c", ""),
    ("Datos personales y sesgos", "aw ms", "ai/privacidad-y-responsabilidad", "m", "!ai/privacidad-y-responsabilidad"),
    ("Ley, contratos e incidentes", "aw", "ai/ley-contratos-incidentes", "c", ""),
]),
("Producción", [
    ("Docker, CI/CD y volver atrás", "av aw", "ai/desplegar", "c", ""),
    ("Plataformas de IA en la nube", "av is aw ms", "ai/desplegar", "m", "+ia-en-la-nube"),
    ("Kubernetes", "av am", "ai/desplegar ai/sistemas-distribuidos", "m", "↺repaso-kubernetes"),
    ("Sistemas distribuidos y colas", "av", "ai/sistemas-distribuidos", "m", "!ai/sistemas-distribuidos"),
    ("Trazas, alertas y monitoreo", "av am aw ms", "ai/observabilidad", "c", ""),
    ("Corridas largas y recuperación", "yo", "ai/confiabilidad ai/estado-y-crash", "c", ""),
    ("Trabajar con el cliente", "av en", "ai/cara-al-cliente ai/primer-cliente", "m", "!ai/cara-al-cliente"),
]),
("Adaptar y servir modelos", [
    ("Fine-tuning: SFT y LoRA", "am av c9", "ai/m-sft ai/m-lora", "c", ""),
    ("Preferencias: RLHF y DPO", "s6 c9", "ai/m-rlhf-dpo", "c", ""),
    ("Armar un dataset propio", "yo", "ai/m-dataset-propio", "c", ""),
    ("KV cache, lotes y vLLM", "am c8 c9", "ai/m-servir ai/m-muchos-usuarios", "c", ""),
    ("Cuantización", "am c8", "ai/cuantizacion-a-fondo", "c", ""),
    ("Speculative decoding", "c9", "ai/speculative-decoding", "m", "!ai/speculative-decoding"),
    ("Separar prefill y decode", "c8", "", "f", "+inferencia-a-escala"),
    ("Cómo calcula la GPU y qué hace un compilador", "c8 c9", "ml/gpu-y-memoria", "m", "+como-calcula-la-gpu"),
    ("Entrenar en varias GPU", "c8 c9 s6", "ml/entrenamiento-distribuido", "m", ">ml/entrenamiento-distribuido"),
]),
("Diseñar y entrevistarse", [
    ("Método para diseñar un sistema de IA", "en as", "ai/entrevistas", "c", ""),
    ("Caso: asistente con RAG", "en as", "ai/entrevistas", "m", "+casos-ia-1"),
    ("Caso: agente de soporte", "en", "", "f", "+casos-ia-1"),
    ("Caso: agente de código", "en", "", "f", "+casos-ia-2"),
    ("Caso: asistente de voz", "en", "ai/voz-imagen-y-video", "m", "+casos-ia-2"),
    ("Caso: generar imagen o video", "as", "ai/voz-imagen-y-video", "m", "+casos-ia-2"),
    ("Algoritmos, explicados en voz alta", "en", "ai/entrevistas", "m", "↺repaso-algoritmos"),
    ("Defender lo que hizo la IA", "en", "ai/verificar-y-preparar-repo", "m", "↺repaso-auditar"),
    ("Entrevista conductual", "en", "ai/entrevistas", "m", "↺repaso-conductual"),
    ("Portafolio con usuarios", "yo", "ai/portafolio", "c", ""),
]),
("Investigar", [
    ("Leer y reproducir un paper", "s6 ne", "ai/m-leer-papers ai/m-reproducir", "c", ""),
    ("Razonamiento y recompensas verificables", "s6 be", "ai/m-razonamiento ml/rl-para-llms", "m", "!ai/m-razonamiento"),
    ("Entrenar agentes", "be", "ml/rl-para-llms", "m", "+entrenar-agentes"),
    ("Interpretabilidad", "yo", "ai/m-interpretabilidad", "m", "!ai/m-interpretabilidad"),
    ("Seguridad y alineación", "s6 be", "ai/m-seguridad-alineacion", "m", "!ai/m-seguridad-alineacion"),
    ("Escribir y publicar", "am ne", "ai/m-publicar", "m", "!ai/m-publicar"),
]),
]
medir("ai", "AI", "AI engineer", "cobertura-ai", FUENTES, NUEVAS, PUENTES, AREAS, {"ai/como-funciona-un-llm"},
      "Juzga el **temario** y las fichas aprobadas en `docs/roadmap/propuesta-roadmap-final.md`: al 2027-01-01 hay 1 lección publicada. "
      "GraphRAG, agentes que usan el computador, modelos locales y protocolos entre agentes siguen optativos a propósito: ninguna fuente los pide con fuerza.")
