---
name: rag-cuaderno
description: Indexa y consulta documentos locales de docs/cuaderno para responder preguntas técnicas con citas de origen.
---

# Skill: RAG sobre el Cuaderno

Cuando trabajes en el módulo RAG del portafolio:
1. Lee los archivos locales dentro de `docs/cuaderno/` (incluyendo `.html`, `.md` y `.txt`).
2. Limpia etiquetas HTML, scripts y estilos antes de partir el texto en fragmentos (`chunks`) de tamaño manejable con solapamiento.
3. Guarda en cada fragmento el nombre del archivo y el encabezado o sección de origen.
4. Al responder una consulta, devuelve los fragmentos más relevantes con su fuente exacta; si el tema no aparece en `docs/cuaderno/`, indícalo claramente sin inventar datos.