export type DomainKey = "react" | "nextjs" | "nestjs" | "devops" | "mobile";

export interface IslandNodeData {
  id: DomainKey;
  badge: string;
  title: string;
  summary: string;
  tags: string[];
  points: string[];
  sourceNote: string;
}

export interface TimelineModule {
  code: string;
  label: string;
}

export interface TimelineStage {
  badge: string;
  title: string;
  desc: string;
  modules: TimelineModule[];
}

export interface ProjectItem {
  id: string;
  category: DomainKey;
  domainLabel: string;
  title: string;
  desc: string;
  stack: string[];
  flow: string[];
  archPoints: string[];
}

export interface ProgressBadgeItem {
  id: string;
  area: string;
  completed: number;
  total: number;
  unit: string;
  detail: string;
}

export const ISLAND_DATA: Record<DomainKey, IslandNodeData> = {
  react: {
    id: "react",
    badge: "FRONTEND & INTERFACES",
    title: "React y TypeScript (Vite + CSS Modules)",
    summary: "Desarrollo de interfaces de usuario declarativas basadas en componentes funcionales reutilizables, Virtual DOM y tipado estático con TypeScript.",
    tags: ["React", "TypeScript", "Vite", "useState", "useEffect", "CSS Modules", "Fetch API"],
    points: [
      "Estructura de proyecto Vite con componentes reutilizables y tipado con TypeScript.",
      "Actualizaciones inmutables en useState y consumo asíncrono con Fetch API.",
      "Estilos aislados con módulos CSS.",
    ],
    sourceNote: "21 lecciones TS/React + TodoApp CRUD",
  },
  nextjs: {
    id: "nextjs",
    badge: "FULL-STACK & RENDERIZADO",
    title: "Next.js 14+ Full-Stack & E-Commerce",
    summary: "Renderizado híbrido SSR, CSR e ISR, Server Actions, estado global con Redux, autenticación y flujos de tienda en línea.",
    tags: ["Next.js 14+", "SSR & ISR", "Server Actions", "Redux", "Auth.js", "API Routes"],
    points: [
      "Renderizado híbrido y mutaciones con Server Actions.",
      "Manejo de sesión, cookies y protección de rutas.",
      "Arquitectura de catálogo, carrito y órdenes.",
    ],
    sourceNote: "26 módulos verificados de Next.js",
  },
  nestjs: {
    id: "nestjs",
    badge: "BACKEND & PERSISTENCIA",
    title: "NestJS, TypeScript y Bases de Datos",
    summary: "APIs modulares en servidor con DTOs, persistencia en MongoDB y PostgreSQL con TypeORM, documentación OpenAPI y WebSockets.",
    tags: ["NestJS", "TypeScript", "DTOs", "PostgreSQL", "TypeORM", "MongoDB", "OpenAPI", "WebSockets"],
    points: [
      "Validación de entrada con DTOs y módulos organizados.",
      "Persistencia relacional y documental con seed y paginación.",
      "Autenticación, carga de archivos y empaquetado con Docker.",
    ],
    sourceNote: "17 módulos verificados de NestJS",
  },
  devops: {
    id: "devops",
    badge: "CONTENEDORES & CI/CD",
    title: "Docker, GitHub Actions y Kubernetes",
    summary: "Imágenes optimizadas con Multi-Stage Build, volúmenes, redes, Docker Compose, Nginx, GitHub Actions y fundamentos de Kubernetes.",
    tags: ["Docker", "Docker Compose", "Multi-Stage Build", "Volúmenes & Redes", "GitHub Actions", "Nginx", "Kubernetes"],
    points: [
      "Volúmenes persistentes y redes aisladas entre servicios.",
      "Builds multi-etapa y composición multi-contenedor.",
      "Automatización CI/CD e introducción a clústeres Kubernetes.",
    ],
    sourceNote: "11 módulos verificados de Docker & K8s",
  },
  mobile: {
    id: "mobile",
    badge: "MÓVIL MULTIPLATAFORMA",
    title: "React Native & Expo (iOS y Android)",
    summary: "Aplicaciones móviles multiplataforma con navegación, consultas cacheadas, mapas, cámara, notificaciones push y publicación.",
    tags: ["React Native", "Expo", "Tabs & Drawer", "TanStack Query", "MapsApp", "Cámara", "Push Notifications"],
    points: [
      "Navegación nativa, temas dinámicos y listas con paginación.",
      "Permisos de dispositivo, mapas, cámara y notificaciones push.",
      "Integración con backend autenticado y preparación para tiendas.",
    ],
    sourceNote: "21 módulos verificados de React Native & Expo",
  },
};

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    badge: "ETAPA 01 · FRONTEND & TYPESCRIPT",
    title: "React desde cero, TypeScript y Proyecto CRUD",
    desc: "Componentes funcionales, JSX, hooks esenciales, CSS Modules y operaciones CRUD tipadas.",
    modules: [
      { code: "L01–L08", label: "Entorno Vite, interfaces TypeScript y componentes" },
      { code: "L09–L21", label: "Props, useState, useEffect, CSS Modules y Fetch API" },
      { code: "CRUD", label: "Operaciones GET, POST, PATCH y DELETE" },
    ],
  },
  {
    badge: "ETAPA 02 · BACKEND CON NESTJS",
    title: "APIs Modulares, DTOs, Bases de Datos y WebSockets",
    desc: "Arquitectura modular en servidor con DTOs, MongoDB, PostgreSQL + TypeORM, OpenAPI y eventos en tiempo real.",
    modules: [
      { code: "01–06", label: "Nest CLI, DTOs, validación y build de producción" },
      { code: "07–11", label: "MongoDB, seed, paginación y TypeORM con PostgreSQL" },
      { code: "12–16", label: "Archivos, autenticación, WebSockets y Docker" },
    ],
  },
  {
    badge: "ETAPA 03 · NEXT.JS 14+ FULL-STACK",
    title: "Renderizado Híbrido y E-Commerce",
    desc: "Estrategias SSR, CSR e ISR, Server Actions, Redux, cookies y autenticación.",
    modules: [
      { code: "01–11", label: "SSR, ISR, Redux, API Routes y Server Actions" },
      { code: "12–25", label: "Cookies, autenticación, catálogo, carrito y despliegue" },
    ],
  },
  {
    badge: "ETAPA 04 · DEVOPS & CONTENEDORES",
    title: "Docker, Multi-Stage Build, GitHub Actions y K8s",
    desc: "Contenedores reproducibles, volúmenes, redes, Compose, Nginx, CI/CD y Kubernetes.",
    modules: [
      { code: "01–06", label: "Volúmenes, redes, Compose y Multi-Stage Build" },
      { code: "07–10", label: "GitHub Actions, Nginx e introducción a Kubernetes" },
    ],
  },
  {
    badge: "ETAPA 05 · MÓVIL CON REACT NATIVE & EXPO",
    title: "Aplicaciones Nativas iOS/Android con Hardware",
    desc: "Navegación móvil, consultas asíncronas, mapas, cámara, notificaciones push y tiendas.",
    modules: [
      { code: "01–12", label: "Expo, navegación, paginación y componentes UI" },
      { code: "13–20", label: "Push notifications, mapas, cámara y publicación" },
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "proj-todo",
    category: "react",
    domainLabel: "React · Vite · CSS Modules",
    title: "TodoApp CRUD con Estado Inmutable",
    desc: "Gestión de tareas con operaciones CRUD, edición y estilos aislados mediante CSS Modules.",
    stack: ["React", "Vite", "TypeScript", "CSS Modules", "Fetch API"],
    flow: ["Componente Raíz", "Lista & Formulario", "Peticiones HTTP", "Estado Actualizado"],
    archPoints: [
      "Estado inmutable en arreglos y objetos.",
      "Aislamiento de estilos por componente.",
    ],
  },
  {
    id: "proj-teslo",
    category: "nextjs",
    domainLabel: "Next.js 14+ · Full-Stack",
    title: "Plataforma E-Commerce Full-Stack",
    desc: "Catálogo, paginación, carrito, órdenes y rutas protegidas con renderizado híbrido.",
    stack: ["Next.js 14+", "Server Actions", "Auth.js", "Redux"],
    flow: ["App Router", "Server Actions", "Base de Datos", "Sesión & Carrito"],
    archPoints: [
      "Combinación de renderizado en servidor y cliente.",
      "Mutaciones limpias y control de acceso.",
    ],
  },
  {
    id: "proj-nest-api",
    category: "nestjs",
    domainLabel: "NestJS · TypeScript · DB",
    title: "API Modular con DTOs, ORM y WebSockets",
    desc: "Servicios estructurados por módulos con validación DTO, bases de datos y eventos en vivo.",
    stack: ["NestJS", "TypeScript", "DTOs", "PostgreSQL", "TypeORM", "MongoDB"],
    flow: ["DTO", "Controlador", "Servicio", "Base de Datos"],
    archPoints: [
      "Separación clara entre capas de transporte, negocio y datos.",
      "Documentación y soporte para tiempo real.",
    ],
  },
  {
    id: "proj-devops-k8s",
    category: "devops",
    domainLabel: "Docker · CI/CD · Kubernetes",
    title: "Entorno Contenerizado y Pipeline CI/CD",
    desc: "Orquestación con Compose, imágenes ligeras multi-etapa, proxy inverso y automatización.",
    stack: ["Docker", "Docker Compose", "Multi-Stage Build", "Nginx", "GitHub Actions"],
    flow: ["Dockerfile", "Imagen Ligera", "Compose & Red", "Pipeline CI/CD"],
    archPoints: [
      "Persistencia separada del ciclo de vida del contenedor.",
      "Automatización de compilación y entrega.",
    ],
  },
];

export const PROGRESS_BADGES: ProgressBadgeItem[] = [
  { id: "prog-react", area: "React & TypeScript", completed: 21, total: 21, unit: "lecciones", detail: "Componentes, hooks, CSS Modules y CRUD." },
  { id: "prog-nextjs", area: "Next.js 14+ Full-Stack", completed: 26, total: 26, unit: "módulos", detail: "SSR/ISR, Server Actions y arquitectura full-stack." },
  { id: "prog-nestjs", area: "NestJS Backend", completed: 17, total: 17, unit: "módulos", detail: "DTOs, bases de datos, OpenAPI y WebSockets." },
  { id: "prog-devops", area: "Docker, Actions & K8s", completed: 11, total: 11, unit: "módulos", detail: "Contenedores, Compose, Nginx y Kubernetes." },
  { id: "prog-mobile", area: "React Native & Expo", completed: 21, total: 21, unit: "módulos", detail: "Navegación móvil, mapas, cámara y notificaciones." },
];