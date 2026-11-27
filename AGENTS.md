# Portafolio Full-Stack — Reglas para OpenCode

## Contexto y stack del cuaderno
- Portafolio técnico para mostrar proyectos y demos prácticas con las tecnologías del cuaderno:
  - React + TypeScript (componentes .tsx, interfaces/enums, useState, fetch/async-await)
  - Next.js (App Router, Server Components, Server Actions, Route Handlers) + Neon (PostgreSQL) + Prisma + Auth.js
  - NestJS (módulos, inyección de dependencias, providers, DTOs, npm run build)
  - Docker (Dockerfile, .dockerignore, volúmenes nombrados, bind mounts y :ro, Compose)
  - React Native + Expo Router (_layout.tsx, Stack/Tabs, fuentes/splash, EAS Build)
- Pipeline RAG local sobre los archivos de `docs/cuaderno/`.

## Estilo visual y convenciones
- Diseño limpio y minimalista con paleta clara en tonos pastel y rosa suave y buena tipografía; evitar temas oscuros recargados o pantallas saturadas.
- TypeScript estricto.
- Si alguna demo gestiona registros, usar borrado lógico (inactivar) y dejar el borrado físico solo para duplicados o basura.
- Nunca exponer secretos ni subir archivos `.env` con credenciales.