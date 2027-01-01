# Cobertura: lo que necesita un AI engineer, y dónde lo enseña Academy

> Generado por `lab/nivel-doctorado/datos/cobertura_ai.py`. No se edita a mano.
>
> Juzga el **temario** y las fichas aprobadas en `docs/roadmap/propuesta-roadmap-final.md`: al 2027-01-01 hay 1 lección publicada. GraphRAG, agentes que usan el computador, modelos locales y protocolos entre agentes siguen optativos a propósito: ninguna fuente los pide con fuerza.

**79 temas:** 49 cubiertos, 26 a medias y 4 que faltan.

- **Cubierto:** una lección esencial lo nombra o lo contiene.
- **A medias:** es optativo, está de paso, o vive en otro curso sin un puente.
- **Falta:** ninguna lección lo nombra.

**El arreglo:** 10 lecciones nuevas (7 para que te contraten y 3 para el nivel de doctorado), 4 repasos con puente, 9 optativas que pasan a esenciales y 3 que se amplían.

## Software

7 de 8 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Python como lenguaje de trabajo | 465 avisos, InterviewStack, Guías de entrevista | ✅ Cubierto | AI: Python como lenguaje técnico | — |
| TypeScript: qué resuelve en una app de IA | 465 avisos | ◐ A medias | AI: Un proyecto de software por dentro | Lección nueva: «La interfaz de una app de IA: streaming, estado y errores» |
| HTTP, APIs y JSON | AWS AIP-C01 | ✅ Cubierto | AI: HTTP, APIs y JSON | — |
| Backend, permisos y webhooks | AWS AIP-C01 | ✅ Cubierto | AI: Backend, autenticación y webhooks | — |
| Bases de datos y SQL | 465 avisos | ✅ Cubierto | AI: Bases de datos y SQL | — |
| Git y revisión de código | Criterio propio | ✅ Cubierto | AI: Git y GitHub para dirigir al agente; AI: Verificar y preparar tu repo para el agente | — |
| Especificar antes de construir | Criterio propio | ✅ Cubierto | AI: De la idea a la spec: un diseño que el agente no degrade | — |
| Dirigir un agente de código | 465 avisos, 504 avisos | ✅ Cubierto | AI: Tu primer agente de código; AI: Tu flujo de agentic engineering | — |

## El modelo por dentro

4 de 5 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Tokens, contexto y muestreo | Guías de entrevista, Aminian y Sheng | ✅ Cubierto | AI: Cómo funciona un LLM | — |
| Atención y Transformer | Aminian y Sheng, Stanford CS336, CMU 15-779 | ✅ Cubierto | AI: Atención y el Transformer | — |
| Decisiones de arquitectura moderna | Stanford CS336, CMU 11-868, CMU 15-779 | ◐ A medias | AI: Decisiones de arquitectura moderna (optativa) | Pasa a esencial: «Decisiones de arquitectura moderna» |
| Elegir modelo: calidad, costo y demora | AWS AIP-C01, Microsoft AI-103, Guías de entrevista | ✅ Cubierto | AI: Elegir modelo y controlar el costo; AI: Benchmarks: qué mide cada uno y por qué pueden engañar | — |
| Modelos abiertos y Hugging Face | 504 avisos | ✅ Cubierto | AI: Hugging Face: el hub de los modelos abiertos; AI: Modelos abiertos y cerrados: pesos, licencias y dónde se corren | — |

## App con un LLM

6 de 7 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Prompting y versiones de un prompt | AWS AIP-C01, Microsoft AI-103, Guías de entrevista | ✅ Cubierto | AI: Prompting técnico | — |
| Contexto: qué ve el modelo | Guías de entrevista | ✅ Cubierto | AI: Context engineering | — |
| Streaming, reintentos y límites de uso | AWS AIP-C01, Guías de entrevista | ✅ Cubierto | AI: La llamada a la API por dentro | — |
| Salidas estructuradas | Criterio propio | ✅ Cubierto | AI: Salidas estructuradas y validación | — |
| Tool calling | 465 avisos, AWS AIP-C01, Microsoft AI-103 | ✅ Cubierto | AI: Tool calling: el modelo pide y tu código ejecuta | — |
| Caché, ruteo y respaldo entre modelos | AWS AIP-C01, Guías de entrevista | ✅ Cubierto | AI: Elegir modelo y controlar el costo; AI: La llamada a la API por dentro | — |
| Interfaz: esperar, desconfiar y corregir | Criterio propio | ◐ A medias | AI: De script a producto | Se amplía: «De script a producto» |

## RAG

6 de 8 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Cuándo usar RAG | 465 avisos, InterviewStack, AWS AIP-C01, Microsoft AI-103, Guías de entrevista, Aminian y Sheng, CMU 11-868 | ✅ Cubierto | AI: Por qué RAG: darle conocimiento al modelo sin cargarlo todo | — |
| Limpiar y cortar documentos | AWS AIP-C01 | ✅ Cubierto | AI: Primero, los datos: limpios, sin duplicados y ordenados; AI: Cortar en trozos: chunking y metadatos | — |
| PDF, tablas e imágenes | Microsoft AI-103 | ◐ A medias | AI: Voz, imagen y video (optativa) | Lección nueva: «Documentos de verdad: PDF, tablas e imágenes» |
| Embeddings y bases vectoriales | 465 avisos, InterviewStack, AWS AIP-C01, Microsoft AI-103 | ✅ Cubierto | AI: Embeddings y bases vectoriales | — |
| El índice vectorial por dentro: HNSW | CMU 11-868 | ◐ A medias | AI: Embeddings y bases vectoriales | Se amplía: «Embeddings y bases vectoriales» |
| Búsqueda híbrida y reordenar | Microsoft AI-103, AWS AIP-C01 | ✅ Cubierto | AI: Buscar: por palabras, por significado o las dos; AI: Cuando la búsqueda simple falla: reescribir, reordenar y Text-to-SQL | — |
| Responder con fuentes | Microsoft AI-103 | ✅ Cubierto | AI: Responder con fuentes, y saber decir «no lo sé» | — |
| Medir la búsqueda y la respuesta | AWS AIP-C01, Microsoft AI-103, Guías de entrevista | ✅ Cubierto | AI: Evaluar un RAG: ¿falló la búsqueda o la respuesta? | — |

## Agentes

7 de 7 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Workflow o agente | 465 avisos, AWS AIP-C01, Microsoft AI-103, NVIDIA NCP-AAI, Guías de entrevista | ✅ Cubierto | AI: Workflow o agente | — |
| El loop y el harness | NVIDIA NCP-AAI | ✅ Cubierto | AI: El loop del agente: turnos, pasos y quién decide terminar; AI: Anatomía de un harness: el sistema alrededor del modelo | — |
| MCP e integraciones | 465 avisos, AWS AIP-C01 | ✅ Cubierto | AI: MCP: herramientas para cualquier agente | — |
| Memoria del agente | Microsoft AI-103, NVIDIA NCP-AAI | ✅ Cubierto | AI: Memoria del agente | — |
| Sistemas multi-agente | 465 avisos, Microsoft AI-103, NVIDIA NCP-AAI, Berkeley Agentic AI | ✅ Cubierto | AI: ¿Hace falta multi-agente?; AI: Orquestar: quién tiene el plan | — |
| Frameworks: LangChain, LangGraph y SDK | 465 avisos, InterviewStack | ✅ Cubierto | AI: LangChain, LangGraph y LangSmith: los más pedidos; AI: Los SDK de agentes: Claude Agent SDK, OpenAI Agents SDK y Google ADK | — |
| Aprobación humana de acciones | Microsoft AI-103, NVIDIA NCP-AAI | ✅ Cubierto | AI: Diseñar herramientas y permisos | — |

## Evaluar

4 de 7 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Primeros evals con casos reales | 465 avisos, AWS AIP-C01, Microsoft AI-103, Guías de entrevista | ✅ Cubierto | AI: Primeros evals: saber si funciona | — |
| Cuántos casos y qué error tiene la nota | Miller | ✗ Falta | — | Lección nueva: «¿Cuántos casos necesita tu eval? Intervalos, jueces y acuerdo» |
| Juez automático y acuerdo con personas | AWS AIP-C01, Guías de entrevista | ◐ A medias | AI: Primeros evals: saber si funciona | Lección nueva: «¿Cuántos casos necesita tu eval? Intervalos, jueces y acuerdo» |
| Evaluar un agente completo | AWS AIP-C01, NVIDIA NCP-AAI, Berkeley Agentic AI | ✅ Cubierto | AI: Evaluar un agente | — |
| Evals como puerta antes de publicar | AWS AIP-C01 | ✅ Cubierto | AI: Desplegar: APIs, Docker, CI/CD y cloud | — |
| Feedback de usuarios y A/B | AWS AIP-C01 | ◐ A medias | AI: Sistemas que se mejoran solos (optativa) | Lección nueva: «Aprender del uso real: feedback, A/B y ciclo de datos» |
| Evaluar modelos de lenguaje | 504 avisos, Stanford CS336 | ✅ Cubierto | AI: Evaluar modelos de lenguaje | — |

## Seguridad y gobierno

4 de 5 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Inyección de prompt y fugas | AWS AIP-C01, OWASP, Berkeley Agentic AI | ✅ Cubierto | AI: Seguridad del agente | — |
| Filtros de entrada y salida | AWS AIP-C01, Microsoft AI-103, NVIDIA NCP-AAI | ✅ Cubierto | AI: Seguridad del agente; AI: Lo obligatorio va en código, no en el prompt | — |
| Sandbox y permisos mínimos | OWASP | ✅ Cubierto | AI: Sandbox y contención: lo que el agente alcanza; AI: Diseñar herramientas y permisos | — |
| Datos personales y sesgos | AWS AIP-C01, Microsoft AI-103 | ◐ A medias | AI: Privacidad y responsabilidad (optativa) | Pasa a esencial: «Privacidad y responsabilidad» |
| Ley, contratos e incidentes | AWS AIP-C01 | ✅ Cubierto | AI: Ley, contratos e incidentes | — |

## Producción

3 de 7 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Docker, CI/CD y volver atrás | 465 avisos, AWS AIP-C01 | ✅ Cubierto | AI: Desplegar: APIs, Docker, CI/CD y cloud | — |
| Plataformas de IA en la nube | 465 avisos, InterviewStack, AWS AIP-C01, Microsoft AI-103 | ◐ A medias | AI: Desplegar: APIs, Docker, CI/CD y cloud | Lección nueva: «IA en la nube de una empresa: Vertex AI, Bedrock y Foundry» |
| Kubernetes | 465 avisos, 504 avisos | ◐ A medias | AI: Desplegar: APIs, Docker, CI/CD y cloud; AI: Sistemas distribuidos, lo justo (optativa) | Repaso: Kubernetes, lo justo |
| Sistemas distribuidos y colas | 465 avisos | ◐ A medias | AI: Sistemas distribuidos, lo justo (optativa) | Pasa a esencial: «Sistemas distribuidos, lo justo» |
| Trazas, alertas y monitoreo | 465 avisos, 504 avisos, AWS AIP-C01, Microsoft AI-103 | ✅ Cubierto | AI: Observabilidad | — |
| Corridas largas y recuperación | Criterio propio | ✅ Cubierto | AI: Confiabilidad y corridas largas; AI: Dónde vive la verdad: estado, log y reanudar tras un crash | — |
| Trabajar con el cliente | 465 avisos, Guías de entrevista | ◐ A medias | AI: Cara al cliente: requisitos y despliegue (optativa); AI: Del problema al primer cliente | Pasa a esencial: «Cara al cliente: requisitos y despliegue» |

## Adaptar y servir modelos

5 de 9 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Fine-tuning: SFT y LoRA | 504 avisos, 465 avisos, CMU 15-779 | ✅ Cubierto | AI: De modelo base a asistente: SFT; AI: Fine-tuning eficiente: LoRA, y cuándo no | — |
| Preferencias: RLHF y DPO | Stanford CS336, CMU 15-779 | ✅ Cubierto | AI: Preferencias: RLHF y DPO | — |
| Armar un dataset propio | Criterio propio | ✅ Cubierto | AI: Tu dataset y tu evaluación de fine-tuning | — |
| KV cache, lotes y vLLM | 504 avisos, CMU 11-868, CMU 15-779 | ✅ Cubierto | AI: Servir un LLM: prefill, decode y KV cache; AI: Muchos usuarios: batching y memoria GPU | — |
| Cuantización | 504 avisos, CMU 11-868 | ✅ Cubierto | AI: Cuantización a fondo: 8 y 4 bits, GGUF, y cómo medir lo que se pierde | — |
| Speculative decoding | CMU 15-779 | ◐ A medias | AI: Speculative decoding y otros atajos para generar más rápido (optativa) | Pasa a esencial: «Speculative decoding y otros atajos para generar más rápido» |
| Separar prefill y decode | CMU 11-868 | ✗ Falta | — | Lección nueva: «Inferencia a escala: separar prefill y decode, y repartir pedidos» |
| Cómo calcula la GPU y qué hace un compilador | CMU 11-868, CMU 15-779 | ◐ A medias | ML: GPU y memoria: dónde se va el tiempo | Lección nueva: «Cómo calcula una GPU: núcleos, memoria y compiladores» |
| Entrenar en varias GPU | CMU 11-868, CMU 15-779, Stanford CS336 | ◐ A medias | ML: Entrenar en muchas GPUs: paralelismo (optativa) | Se amplía: «Entrenar en muchas GPUs: paralelismo» |

## Diseñar y entrevistarse

2 de 10 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Método para diseñar un sistema de IA | Guías de entrevista, Aminian y Sheng | ✅ Cubierto | AI: Entrevistas de AI engineering | — |
| Caso: asistente con RAG | Guías de entrevista, Aminian y Sheng | ◐ A medias | AI: Entrevistas de AI engineering | Lección nueva: «Casos de diseño I: asistente con RAG y agente de soporte» |
| Caso: agente de soporte | Guías de entrevista | ✗ Falta | — | Lección nueva: «Casos de diseño I: asistente con RAG y agente de soporte» |
| Caso: agente de código | Guías de entrevista | ✗ Falta | — | Lección nueva: «Casos de diseño II: agente de código, voz y contenido generado» |
| Caso: asistente de voz | Guías de entrevista | ◐ A medias | AI: Voz, imagen y video (optativa) | Lección nueva: «Casos de diseño II: agente de código, voz y contenido generado» |
| Caso: generar imagen o video | Aminian y Sheng | ◐ A medias | AI: Voz, imagen y video (optativa) | Lección nueva: «Casos de diseño II: agente de código, voz y contenido generado» |
| Algoritmos, explicados en voz alta | Guías de entrevista | ◐ A medias | AI: Entrevistas de AI engineering | Repaso: cómo piensa un algoritmo |
| Defender lo que hizo la IA | Guías de entrevista | ◐ A medias | AI: Verificar y preparar tu repo para el agente | Repaso: auditar un resultado de Claude |
| Entrevista conductual | Guías de entrevista | ◐ A medias | AI: Entrevistas de AI engineering | Repaso: la entrevista conductual |
| Portafolio con usuarios | Criterio propio | ✅ Cubierto | AI: Tu portafolio | — |

## Investigar

1 de 6 cubiertos.

| Tema | Quién lo pide | Estado | Dónde está | Arreglo |
|---|---|---|---|---|
| Leer y reproducir un paper | Stanford CS336, NeurIPS | ✅ Cubierto | AI: Leer papers y armar tu mapa, verificando contra la fuente; AI: Reproducir un paper | — |
| Razonamiento y recompensas verificables | Stanford CS336, Berkeley Agentic AI | ◐ A medias | AI: Razonamiento: RLVR (optativa); ML: Refuerzo para modelos de lenguaje: de RLHF a recompensas verificables | Pasa a esencial: «Razonamiento: RLVR» |
| Entrenar agentes | Berkeley Agentic AI | ◐ A medias | ML: Refuerzo para modelos de lenguaje: de RLHF a recompensas verificables | Lección nueva: «Entrenar un agente: entornos, recompensas y tareas verificables» |
| Interpretabilidad | Criterio propio | ◐ A medias | AI: Interpretabilidad mecanicista (optativa) | Pasa a esencial: «Interpretabilidad mecanicista» |
| Seguridad y alineación | Stanford CS336, Berkeley Agentic AI | ◐ A medias | AI: Seguridad y alineación (optativa) | Pasa a esencial: «Seguridad y alineación» |
| Escribir y publicar | 504 avisos, NeurIPS | ◐ A medias | AI: Elegir un problema, escribir y publicar (optativa) | Pasa a esencial: «Elegir un problema, escribir y publicar» |

## Lecciones nuevas

| Módulo | Lección | Para qué |
|---|---|---|
| App con un LLM | La interfaz de una app de IA: streaming, estado y errores | Que te contraten |
| RAG con evals | Documentos de verdad: PDF, tablas e imágenes | Que te contraten |
| Medir en serio | ¿Cuántos casos necesita tu eval? Intervalos, jueces y acuerdo | Que te contraten |
| Medir en serio | Aprender del uso real: feedback, A/B y ciclo de datos | Que te contraten |
| Producción | IA en la nube de una empresa: Vertex AI, Bedrock y Foundry | Que te contraten |
| Casos de diseño | Casos de diseño I: asistente con RAG y agente de soporte | Que te contraten |
| Casos de diseño | Casos de diseño II: agente de código, voz y contenido generado | Que te contraten |
| Sistemas de modelos | Cómo calcula una GPU: núcleos, memoria y compiladores | Doctorado |
| Sistemas de modelos | Inferencia a escala: separar prefill y decode, y repartir pedidos | Doctorado |
| Sistemas de modelos | Entrenar un agente: entornos, recompensas y tareas verificables | Doctorado |

## Fuentes

«Buscador» quiere decir que solo se leyó lo que devolvió la búsqueda: hay que abrir el original antes de citarlo en una lección.

- **465 avisos.** Conteo propio de Academy: 465 avisos de productos de IA, 05-11-2026 (docs/roadmap). (Leída en: repositorio.)
- **504 avisos.** Conteo propio de Academy: 504 avisos de modelos, 05-11-2026 (docs/roadmap). (Leída en: repositorio.)
- **InterviewStack.** InterviewStack. How AI is changing the AI engineer role: 4.155 avisos, junio de 2026. https://interviewstack.io/blog/how-ai-is-changing-ai-engineer-2026 (Leída en: buscador.)
- **AWS AIP-C01.** Amazon Web Services. Generative AI Developer Professional (AIP-C01) exam guide. https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html (Leída en: buscador.)
- **Microsoft AI-103.** Microsoft Learn. Study guide for Exam AI-103: Developing AI Apps and Agents on Azure, 16-04-2026. https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103 (Leída en: buscador.)
- **NVIDIA NCP-AAI.** NVIDIA. Certified Professional: Agentic AI. https://www.nvidia.com/en-us/learn/certification/agentic-ai-professional (Leída en: buscador.)
- **Guías de entrevista.** University of Pennsylvania, Career Services (2026). 45+ AI Engineer Interview Questions; se contrastó con TechInterview y Exponent. https://careerservices.upenn.edu/blog/2026/06/25/45-ai-engineer-interview-questions-answers-2026-guide/ (Leída en: buscador.)
- **Aminian y Sheng.** Aminian, A. y Sheng, H. (2024). Generative AI System Design Interview: 10 casos. https://bytebytego.com/courses/genai-system-design-interview (Leída en: buscador.)
- **CMU 11-868.** Carnegie Mellon University. 11-868: Large Language Model Systems, otoño de 2026. https://llmsystem.github.io/llmsystem2026fall/docs/Syllabus/ (Leída en: buscador.)
- **CMU 15-779.** Carnegie Mellon University. 15-779: Advanced Topics in ML Systems (LLM Edition), otoño de 2025. https://www.cs.cmu.edu/~zhihaoj2/15-779/schedule.html (Leída en: buscador.)
- **Berkeley Agentic AI.** University of California, Berkeley. CS294/194-196: Agentic AI, otoño de 2025. https://rdi.berkeley.edu/agentic-ai/f25 (Leída en: buscador.)
- **Stanford CS336.** Stanford University. CS336: Language Modeling from Scratch. https://github.com/stanford-cs336 (Leída en: buscador.)
- **Miller.** Miller, E. (2024). Adding Error Bars to Evals. arXiv:2411.00640. https://arxiv.org/abs/2411.00640 (Leída en: buscador.)
- **NeurIPS.** NeurIPS 2026. Main Track Handbook: lista de control de reproducibilidad. https://neurips.cc/Conferences/2026/MainTrackHandbook (Leída en: buscador.)
- **OWASP.** OWASP. Top 10 for Agentic Applications 2026. https://genai.owasp.org/ai-security-initiative/top-10-for-agentic-applications/ (Leída en: buscador.)
- **Criterio propio.** Criterio propio: se pide en la práctica, pero ninguna de estas fuentes lo nombra. (Leída en: sin fuente.)
