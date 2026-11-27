"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  ArrowRight,
  Search,
  Mail,
  Code2,
  Layers,
  Home,
  Briefcase,
  User,
  Calendar,
  MapPin,
  Globe,
  Terminal,
  FolderKanban,
  Award,
  GraduationCap,
} from "lucide-react";
import { AtomPinkMeshCanvas } from "../atoms/AtomPinkMeshCanvas";

interface RagHit {
  id: string;
  section: string;
  sourceFile: string;
  content: string;
  score?: number;
}

interface TechCardItem {
  name: string;
  short: string;
  iconSrc: string;
  accent: string;
  iconScale?: number;
}

interface EcosystemNode {
  id: string;
  pillLabel: string;
  tag: string;
  title: string;
  description: string;
  chips: string[];
  bullets: string[];
  nodeSymbol: string;
  iconSrc?: string;
  nodeColor: string;
  angleDeg: number;
}

const TECH_STACK: TechCardItem[] = [
  { name: "Python", short: "PY", iconSrc: "/images/tech-python.png", accent: "from-[#3b82f6]/20 to-[#facc15]/20", iconScale: 1 },
  { name: "Django", short: "DJ", iconSrc: "/images/tech-django.png", accent: "from-[#10b981]/20 to-[#065f46]/20", iconScale: 1 },
  { name: "MongoDB", short: "MDB", iconSrc: "/images/tech-mongodb.png", accent: "from-[#22c55e]/20 to-[#15803d]/20", iconScale: 1 },
  { name: "JavaScript", short: "JS", iconSrc: "/images/tech-javascript.png", accent: "from-[#facc15]/25 to-[#f59e0b]/20", iconScale: 1 },
  { name: "Node.js", short: "NODE", iconSrc: "/images/tech-nodejs.png", accent: "from-[#4ade80]/20 to-[#16a34a]/20", iconScale: 1 },
  { name: "Express", short: "EX", iconSrc: "/images/tech-express.png", accent: "from-[#94a3b8]/20 to-[#475569]/20", iconScale: 1 },
  { name: "React", short: "REACT", iconSrc: "/images/tech-react.png", accent: "from-[#38bdf8]/20 to-[#6366f1]/20", iconScale: 1 },
  { name: "Next.js", short: "NEXT", iconSrc: "/images/tech-nextjs.png", accent: "from-[#a855f7]/20 to-[#3b82f6]/20", iconScale: 1 },
  { name: "NestJS", short: "NEST", iconSrc: "/images/tech-nestjs.png", accent: "from-[#f43f5e]/20 to-[#ec4899]/20", iconScale: 1 },
  { name: "TypeScript", short: "TS", iconSrc: "/images/tech-typescript.png", accent: "from-[#2563eb]/20 to-[#38bdf8]/20", iconScale: 1 },
  { name: "MySQL", short: "SQL", iconSrc: "/images/tech-mysql.png", accent: "from-[#0284c7]/20 to-[#f97316]/20", iconScale: 1 },
  { name: "Docker", short: "DCK", iconSrc: "/images/tech-docker.png", accent: "from-[#0ea5e9]/25 to-[#6366f1]/20", iconScale: 1 },
  { name: "Git & GitHub", short: "GIT", iconSrc: "/images/tech-git.png", accent: "from-[#f97316]/20 to-[#7c3aed]/20", iconScale: 1.38 },
  { name: "React Native", short: "EXPO", iconSrc: "/images/tech-expo.png", accent: "from-[#8b5cf6]/20 to-[#ec4899]/20", iconScale: 1.42 },
];

const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: "docker-core",
    pillLabel: "Docker & Compose",
    tag: "CONTENEDORES · CURSO DOCKER & K8S",
    title: "Docker, Imágenes, Volúmenes & Compose",
    description:
      "Fundamentos y práctica de mi cuaderno Curso Completo de Docker y Kubernetes: ciclo de vida de contenedores, construcción de imágenes, redes, volúmenes nombrados, bind mounts y orquestación con Compose.",
    chips: ["Docker", "Docker Compose", "Volúmenes & Bind Mounts", "Redes Docker", "Dockerfile", "Linux / Bash"],
    bullets: [
      "Contenedores e imágenes: aislamiento de procesos, capas de imagen y ejecución reproducible.",
      "Persistencia y almacenamiento: volúmenes nombrados y bind mounts para datos y código.",
      "Redes y Compose: comunicación entre servicios, variables de entorno y stacks multi-contenedor.",
      "Consulta técnica RAG: conceptos indexados directamente desde mi cuaderno de Docker y Kubernetes.",
    ],
    nodeSymbol: "🐳",
    iconSrc: "/images/tech-docker.png",
    nodeColor: "from-[#38bdf8] to-[#6366f1]",
    angleDeg: -144,
  },
  {
    id: "kubernetes-k8s",
    pillLabel: "Kubernetes (K8s)",
    tag: "ORQUESTACIÓN · CURSO DOCKER & K8S",
    title: "Kubernetes: Pods, Deployments & Services",
    description:
      "Arquitectura de clústeres y cargas de trabajo de mi cuaderno de Kubernetes: Pods, ReplicaSets, Deployments, Services, ConfigMaps/Secrets y escalabilidad de aplicaciones.",
    chips: ["Kubernetes", "Pods & Deployments", "Services & Ingress", "ConfigMaps", "Escalado", "YAML Manifiestos"],
    bullets: [
      "Unidades de ejecución: gestión de Pods y controladores de despliegue para alta disponibilidad.",
      "Exposición y red interna: descubrimiento de servicios y balanceo entre réplicas.",
      "Configuración declarativa: manifiestos YAML, etiquetas y rollouts controlados.",
      "Conexión full-stack: preparación de servicios web y APIs para entornos orquestados.",
    ],
    nodeSymbol: "☸",
    iconSrc: "/images/tech-nestjs.png",
    nodeColor: "from-[#a855f7] to-[#ec4899]",
    angleDeg: -72,
  },
  {
    id: "fullstack-spadeseo",
    pillLabel: "Python, Django & Node",
    tag: "FULL-STACK · PROYECTO SPADESEO",
    title: "Python, Django, Node.js & MongoDB",
    description:
      "Desarrollo full-stack aplicado en SpaDeseo (agenda de citas para spa de uñas, perfiles, manicuristas y catálogo), integrando Django y Node.js/Express con MongoDB, MySQL y documentación PL-IMP-02.",
    chips: ["Python", "Django", "Node.js", "Express", "MongoDB & Mongoose", "MySQL"],
    bullets: [
      "Proyecto SpaDeseo: gestión de citas, clientes, manicuristas y catálogo de servicios.",
      "Doble arquitectura: implementaciones en Django y en Node.js/Express con pruebas.",
      "Bases de datos: modelado documental con MongoDB/Mongoose y relacional en MySQL.",
      "Etapa práctica: desarrollo y buenas prácticas en ADSO (SENA) y TecnoParque.",
    ],
    nodeSymbol: "</>",
    iconSrc: "/images/tech-python.png",
    nodeColor: "from-[#ec4899] to-[#f43f5e]",
    angleDeg: 0,
  },
  {
    id: "react-nextjs-ui",
    pillLabel: "React & Next.js",
    tag: "INTERFACES 3D · PORTAFOLIO NEXT.JS",
    title: "React, Next.js & TypeScript",
    description:
      "Diseño y desarrollo de interfaces modulares y tipadas como este portafolio en Next.js, combinando estética pastel/lila, efectos glass, animaciones y consumo de APIs.",
    chips: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Glassmorphism"],
    bullets: [
      "Componentes modulares: estructura clara, tipado con TypeScript y estados interactivos.",
      "Estética pastel & 3D: gradientes suaves, tarjetas con relieve y animaciones fluidas.",
      "Buscador RAG integrado: consulta interactiva de notas técnicas desde la interfaz.",
      "Control de versiones: flujo organizado con Git y GitHub.",
    ],
    nodeSymbol: "⚛",
    iconSrc: "/images/tech-react.png",
    nodeColor: "from-[#8b5cf6] to-[#ec4899]",
    angleDeg: 72,
  },
  {
    id: "mobile-expo",
    pillLabel: "React Native & Expo",
    tag: "MÓVIL · MULTIPLATAFORMA",
    title: "React Native & Expo (iOS y Android)",
    description:
      "Creación de aplicaciones móviles compartiendo lógica de React y TypeScript, con navegación fluida, consumo de APIs y adaptación a pantallas y sensores móviles.",
    chips: ["React Native", "Expo", "TypeScript", "Navegación", "APIs Móviles", "UI Responsiva"],
    bullets: [
      "Pantallas móviles ágiles: interfaz adaptable y navegación fluida con React Native y Expo.",
      "Tipado y lógica compartida: reutilización de patrones de React y TypeScript.",
      "Conexión backend: integración con servicios web y datos dinámicos.",
      "Evolución continua: expansión de capacidades full-stack hacia móvil.",
    ],
    nodeSymbol: "📱",
    iconSrc: "/images/tech-expo.png",
    nodeColor: "from-[#c084fc] to-[#ec4899]",
    angleDeg: 144,
  },
];

function assetUrl(p: string): string {
  if (!p.startsWith("/")) return p;
  const prefix = process.env.NODE_ENV === "production" ? "/PortaolioAre" : "";
  if (p.startsWith("/PortaolioAre/")) return p;
  return `${prefix}${p}`;
}

export function OrganismPortfolioShowcase() {
  const [typedGreeting, setTypedGreeting] = useState("");
  const [typedName, setTypedName] = useState("");
  const [aboutInView, setAboutInView] = useState(false);
  const [typedAboutTitle, setTypedAboutTitle] = useState("");
  const [typedSkillsTitle, setTypedSkillsTitle] = useState("");
  const [missingIcons, setMissingIcons] = useState<Record<string, boolean>>({});
  const [selectedEcoId, setSelectedEcoId] = useState<string>("docker-core");
  const [islandYaw, setIslandYaw] = useState<number>(0);
  const [isDraggingIsland, setIsDraggingIsland] = useState<boolean>(false);
  const [autoOrbitActive, setAutoOrbitActive] = useState<boolean>(true);
  const dragStartXRef = useRef<number | null>(null);
  const dragStartYawRef = useRef<number>(0);
  const yawRef = useRef<number>(0);
  const [ragQuery, setRagQuery] = useState("volumenes nombrados y bind mounts en Docker");
  const [ragResults, setRagResults] = useState<RagHit[]>([]);
  const [ragLoading, setRagLoading] = useState(false);
  const [ragError, setRagError] = useState<string | null>(null);
  const [selectedProjectFilter, setSelectedProjectFilter] = useState<string>("Todos");
  const [openArchitectureId, setOpenArchitectureId] = useState<string | null>("spadeseo-agenda");
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [contactSent, setContactSent] = useState(false);
  const aboutSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const greetingFull = "Hola, soy";
    const nameFull = "Areanna Boquillon";
    let gIdx = 0;
    let nIdx = 0;
    let nameTimer: number | undefined;

    const greetTimer = window.setInterval(() => {
      gIdx += 1;
      setTypedGreeting(greetingFull.slice(0, gIdx));
      if (gIdx >= greetingFull.length) {
        window.clearInterval(greetTimer);
        nameTimer = window.setInterval(() => {
          nIdx += 1;
          setTypedName(nameFull.slice(0, nIdx));
          if (nIdx >= nameFull.length && nameTimer) {
            window.clearInterval(nameTimer);
          }
        }, 55);
      }
    }, 55);

    return () => {
      window.clearInterval(greetTimer);
      if (nameTimer) window.clearInterval(nameTimer);
    };
  }, []);

  useEffect(() => {
    const target = aboutSectionRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setAboutInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!aboutInView) return;

    const aboutFull = "¡Conóceme mejor!";
    const skillsFull = "Tecnologías con las que trabajo";
    let aIdx = 0;
    let sIdx = 0;
    let skillsTimer: number | undefined;

    const aboutTimer = window.setInterval(() => {
      aIdx += 1;
      setTypedAboutTitle(aboutFull.slice(0, aIdx));
      if (aIdx >= aboutFull.length) {
        window.clearInterval(aboutTimer);
        skillsTimer = window.setInterval(() => {
          sIdx += 1;
          setTypedSkillsTitle(skillsFull.slice(0, sIdx));
          if (sIdx >= skillsFull.length && skillsTimer) {
            window.clearInterval(skillsTimer);
          }
        }, 42);
      }
    }, 52);

    return () => {
      window.clearInterval(aboutTimer);
      if (skillsTimer) window.clearInterval(skillsTimer);
    };
  }, [aboutInView]);

  useEffect(() => {
    yawRef.current = islandYaw;
  }, [islandYaw]);

  useEffect(() => {
    if (!autoOrbitActive || isDraggingIsland) return;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const nextYaw = Number(((yawRef.current + dt * 14) % 360).toFixed(1));
      yawRef.current = nextYaw;
      setIslandYaw(nextYaw);
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoOrbitActive, isDraggingIsland]);

  function markIconMissing(key: string) {
    setMissingIcons((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  }

  const activeEcosystem =
    ECOSYSTEM_NODES.find((node) => node.id === selectedEcoId) ?? ECOSYSTEM_NODES[0];

  function handleSelectEcosystem(nodeId: string) {
    setSelectedEcoId(nodeId);
  }

  function handleIslandPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest("button")) return;
    setIsDraggingIsland(true);
    dragStartXRef.current = e.clientX;
    dragStartYawRef.current = yawRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handleIslandPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDraggingIsland || dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > 4) {
      setAutoOrbitActive(false);
    }
    const nextYaw = Number((dragStartYawRef.current + deltaX * 0.45).toFixed(1));
    yawRef.current = nextYaw;
    setIslandYaw(nextYaw);
  }

  function handleIslandPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDraggingIsland) return;
    setIsDraggingIsland(false);
    dragStartXRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }

  function handleResetIslandView() {
    yawRef.current = 0;
    setIslandYaw(0);
    setSelectedEcoId("docker-core");
    setAutoOrbitActive(true);
  }

  async function handleRagSearch(e: React.FormEvent) {
    e.preventDefault();
    setRagLoading(true);
    setRagError(null);
    try {
      const res = await fetch(`/api/rag?q=${encodeURIComponent(ragQuery)}`);
      const data = await res.json();
      if (!res.ok) {
        setRagError(data.error ?? "No se pudo consultar el índice RAG.");
        setRagResults([]);
      } else {
        setRagResults(data.results ?? []);
      }
    } catch {
      setRagError("Error al consultar /api/rag.");
    } finally {
      setRagLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#17203a] text-white">
      <div className="relative overflow-hidden bg-[#3730a3]">
        <div aria-hidden="true" className="mid-grad-layer-a pointer-events-none absolute inset-0 z-0" />
        <div aria-hidden="true" className="mid-grad-layer-b pointer-events-none absolute inset-0 z-0" />
        <div aria-hidden="true" className="mid-grad-layer-c pointer-events-none absolute inset-0 z-0" />
        <AtomPinkMeshCanvas />

        <header className="relative z-10 mx-auto max-w-6xl px-6 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/20 bg-[#1e1b4b]/65 px-5 py-3 shadow-lg backdrop-blur-md">
            <a href="#" style={{ color: "#ffffff" }} className="flex items-center gap-3 text-base font-bold tracking-tight text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#7c3aed] text-white shadow-sm">
                <Code2 size={18} style={{ color: "#ffffff" }} />
              </span>
              <span style={{ color: "#ffffff" }}>Areanna Boquillon</span>
            </a>

            <nav aria-label="Navegación principal" className="flex items-center gap-5 text-sm font-medium text-white">
              <a href="#inicio" style={{ color: "#ffffff" }} className="inline-flex items-center gap-1.5 rounded-xl bg-[#4f46e5]/90 px-3.5 py-1.5 text-white transition hover:bg-[#4338ca]">
                <Home size={14} style={{ color: "#ffffff" }} />
                <span style={{ color: "#ffffff" }}>Inicio</span>
              </a>
              <a href="#sobre-mi" style={{ color: "#ffffff" }} className="inline-flex items-center gap-1.5 text-white transition hover:opacity-85">
                <User size={14} style={{ color: "#ffffff" }} />
                <span style={{ color: "#ffffff" }}>Sobre mí</span>
              </a>
              <a href="#ecosistema-3d" style={{ color: "#ffffff" }} className="inline-flex items-center gap-1.5 text-white transition hover:opacity-85">
                <Sparkles size={14} style={{ color: "#ffffff" }} />
                <span style={{ color: "#ffffff" }}>Isla 3D</span>
              </a>
              <a href="#programas-educacion" style={{ color: "#ffffff" }} className="inline-flex items-center gap-1.5 text-white transition hover:opacity-85">
                <Award size={14} style={{ color: "#ffffff" }} />
                <span style={{ color: "#ffffff" }}>Insignias</span>
              </a>
              <a href="#contacto" style={{ color: "#ffffff" }} className="inline-flex items-center gap-1.5 text-white transition hover:opacity-85">
                <Mail size={14} style={{ color: "#ffffff" }} />
                <span style={{ color: "#ffffff" }}>Contacto</span>
              </a>
            </nav>

            <div className="hidden items-center gap-2 rounded-full border border-emerald-300/35 bg-[#17203a]/55 px-3.5 py-1 text-xs font-medium text-emerald-300 sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Disponible para proyectos</span>
            </div>
          </div>
        </header>

        <section id="inicio" className="relative z-10">
          <div className="mx-auto max-w-6xl px-6 pt-12 pb-24 md:pt-16 md:pb-28">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div style={{ color: "#ffffff" }} className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                  <Sparkles size={14} style={{ color: "#ffffff" }} />
                  <span style={{ color: "#ffffff" }}>Desarrolladora Full-Stack · Python, Django, React, Node.js &amp; Docker</span>
                </div>

                <div className="space-y-1.5">
                  <p style={{ color: "#ffffff" }} className="min-h-[2.5rem] text-4xl font-bold tracking-tight text-white sm:text-5xl">
                    <span style={{ color: "#ffffff" }}>{typedGreeting}</span>
                  </p>
                  <h1 style={{ color: "#ffffff" }} className="min-h-[6rem] text-5xl font-extrabold leading-[1.06] tracking-tight text-white sm:min-h-[7.8rem] sm:text-6xl">
                    <span style={{ color: "#ffffff" }}>{typedName}</span>
                    <span className="type-caret" aria-hidden="true" />
                  </h1>
                </div>

                <p style={{ color: "#ffffff" }} className="max-w-xl text-base leading-relaxed text-white sm:text-lg">
                  Construyo aplicaciones web y móviles limpias, modulares y escalables con Python, Django,
                  JavaScript, Node.js, MongoDB, React, Next.js y Docker, transformando ideas en soluciones reales.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a href="#sobre-mi" style={{ color: "#ffffff" }} className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-gradient-to-r from-[#4f46e5] via-[#6366f1] to-[#3b82f6] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-950/40 transition hover:opacity-95">
                    <Briefcase size={17} style={{ color: "#ffffff" }} />
                    <span style={{ color: "#ffffff" }}>Explorar Mi Trabajo</span>
                    <ArrowRight size={17} style={{ color: "#ffffff" }} />
                  </a>

                  <a href="#contacto" style={{ color: "#ffffff" }} className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-white/35 bg-white/15 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/25">
                    <Mail size={17} style={{ color: "#ffffff" }} />
                    <span style={{ color: "#ffffff" }}>Contáctame</span>
                  </a>
                </div>
              </div>

              <div className="relative lg:col-span-6">
                <div className="relative mx-auto flex h-[500px] w-full max-w-[620px] items-center justify-center sm:h-[540px]">
                  <div aria-hidden="true" className="pointer-events-none absolute h-[310px] w-[310px] rounded-full border-2 border-white/45 shadow-[0_0_52px_rgba(99,102,241,0.5)] sm:h-[360px] sm:w-[360px]" />
                  <img src={assetUrl("/images/float-1.png")} alt="Elemento flotante 1" className="float-code-a absolute left-[48%] top-[19%] z-20 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-2xl object-contain drop-shadow-2xl sm:h-52 sm:w-52" />
                  <img src={assetUrl("/images/float-2.png")} alt="Elemento flotante 2" className="float-code-b absolute left-[14%] top-[53%] z-20 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-2xl object-contain drop-shadow-2xl sm:h-44 sm:w-44" />
                  <img src={assetUrl("/images/float-3.png")} alt="Elemento flotante 3" className="float-code-c absolute right-[14%] top-[51%] z-20 h-36 w-36 translate-x-1/2 -translate-y-1/2 rounded-2xl object-contain drop-shadow-2xl sm:h-44 sm:w-44" />
                  <div style={{ clipPath: "circle(50% at 50% 50%)" }} className="relative z-10 flex h-[310px] w-[310px] items-end justify-center overflow-hidden rounded-full sm:h-[360px] sm:w-[360px]">
                    <img
                      src={assetUrl("/images/avatar-saludo.gif")}
                      alt="Avatar de Areanna Boquillon saludando"
                      style={{
                        filter: "contrast(1.05) brightness(1.03) saturate(1.06)",
                        imageRendering: "-webkit-optimize-contrast",
                        transformOrigin: "50% 100%",
                      }}
                      className="h-full w-auto max-w-full scale-[1.54] object-contain object-bottom drop-shadow-2xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute bottom-0 left-0 z-10 h-16 w-full sm:h-24">
            <path d="M0,58 C360,122 960,12 1440,66 L1440,120 L0,120 Z" fill="#a855f7" fillOpacity="0.42" />
            <path d="M0,78 C480,32 1020,112 1440,52 L1440,120 L0,120 Z" fill="#fdf9fb" />
          </svg>
        </section>
      </div>

      <section
        id="sobre-mi"
        ref={aboutSectionRef}
        style={{
          background:
            "linear-gradient(180deg, #fdf9fb 0%, #f3e8ff 50%, #e9e5ff 100%)",
        }}
        className="relative overflow-hidden bg-[#fdf9fb] py-14 text-slate-900 sm:py-20"
      >
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div
                style={{
                  background:
                    "linear-gradient(145deg, #e0e7ff 0%, #eef2ff 52%, #ddd6fe 100%)",
                  boxShadow:
                    "0 22px 42px -16px rgba(79, 70, 229, 0.24), inset 0 2px 6px rgba(255, 255, 255, 0.85)",
                }}
                className="group relative mx-auto flex aspect-[4/4.2] w-full max-w-[320px] items-end justify-center overflow-hidden rounded-[2rem] border-2 border-white/90 transition-transform duration-300 hover:-translate-y-1"
              >
                <img
                  src={assetUrl("/images/about-avatar.gif")}
                  alt="Avatar de Areanna Boquillon en Sobre mí"
                  style={{
                    transformOrigin: "50% 100%",
                    filter: "contrast(1.05) saturate(1.08)",
                  }}
                  className="relative z-10 h-full w-auto max-w-full scale-[1.52] object-contain object-bottom drop-shadow-[0_18px_24px_rgba(30,27,75,0.26)] transition-transform duration-300 group-hover:scale-[1.58]"
                />
              </div>
            </div>

            <div className="space-y-4 lg:col-span-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-indigo-100/90 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-indigo-800">
                <Sparkles size={13} className="text-fuchsia-600" />
                <span>SOBRE MÍ</span>
              </div>

              <h2 className="min-h-[2.6rem] text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                <span>{typedAboutTitle || "¡Conóceme mejor!"}</span>
                <span aria-hidden="true" className="ml-1 inline-block h-7 w-[3px] animate-pulse rounded-full bg-indigo-600 align-middle" />
              </h2>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Desarrolladora de software en formación ADSO (SENA) y etapa práctica en
                TecnoParque bajo contrato de aprendizaje patrocinado por Crepes &amp; Waffles.
                Construyo aplicaciones web y móviles limpias con Python, Django, Node.js,
                MongoDB, React, Next.js y Docker.
              </p>

              <ul className="space-y-2.5 pt-1 text-sm text-slate-700">
                <li className="flex items-center gap-2.5">
                  <User size={16} className="shrink-0 text-indigo-600" />
                  <span><strong className="font-bold text-slate-900">Nombre:</strong> Areanna Boquillon</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Calendar size={16} className="shrink-0 text-indigo-600" />
                  <span><strong className="font-bold text-slate-900">Edad:</strong> 23 años</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin size={16} className="shrink-0 text-rose-500" />
                  <span><strong className="font-bold text-slate-900">Ubicación:</strong> Bello, Antioquia, Colombia</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Terminal size={16} className="shrink-0 text-purple-600" />
                  <span><strong className="font-bold text-slate-900">Etapa &amp; Stack:</strong> ADSO · TecnoParque · Full-Stack</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe size={16} className="shrink-0 text-sky-600" />
                  <span><strong className="font-bold text-slate-900">Idiomas:</strong> Español, Inglés técnico</span>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-4">
              <div style={{ background: "linear-gradient(145deg, #f6e8ff 0%, #ede9fe 100%)", boxShadow: "0 14px 28px -12px rgba(124, 58, 237, 0.18)" }} className="group flex min-h-[164px] flex-col justify-between rounded-3xl border border-purple-200/70 p-5 transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="text-3xl font-extrabold tracking-tight text-indigo-600 sm:text-4xl">15+</div>
                  <p className="mt-1 text-xs font-semibold text-slate-700 sm:text-sm">Proyectos Completados</p>
                </div>
                <div className="mt-3 flex h-16 w-full items-center justify-end sm:h-20">
                  {!missingIcons["stat-1"] ? (
                    <img src={assetUrl("/images/stat-1.png")} onError={() => markIconMissing("stat-1")} alt="Icono proyectos" className="h-14 w-14 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16" />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-sm sm:h-16 sm:w-16"><FolderKanban size={24} /></div>
                  )}
                </div>
              </div>

              <div style={{ background: "linear-gradient(145deg, #ecfdf5 0%, #d1fae5 100%)", boxShadow: "0 14px 28px -12px rgba(16, 185, 129, 0.18)" }} className="group flex min-h-[164px] flex-col justify-between rounded-3xl border border-emerald-200/70 p-5 transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="text-3xl font-extrabold tracking-tight text-emerald-600 sm:text-4xl">2+</div>
                  <p className="mt-1 text-xs font-semibold text-slate-700 sm:text-sm">Años de Desarrollo</p>
                </div>
                <div className="mt-3 flex h-16 w-full items-center justify-end sm:h-20">
                  {!missingIcons["stat-2"] ? (
                    <img src={assetUrl("/images/stat-2.png")} onError={() => markIconMissing("stat-2")} alt="Icono experiencia" style={{ transformOrigin: "100% 60%" }} className="h-14 w-14 scale-[1.85] object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-[1.95] sm:h-16 sm:w-16" />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm sm:h-16 sm:w-16"><GraduationCap size={24} /></div>
                  )}
                </div>
              </div>

              <div style={{ background: "linear-gradient(145deg, #ede9fe 0%, #e0e7ff 100%)", boxShadow: "0 14px 28px -12px rgba(244, 63, 94, 0.18)" }} className="group flex min-h-[164px] flex-col justify-between rounded-3xl border border-indigo-200/75 p-5 transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="text-3xl font-extrabold tracking-tight text-violet-600 sm:text-4xl">5</div>
                  <p className="mt-1 text-xs font-semibold text-slate-700 sm:text-sm">Ecosistemas Técnicos</p>
                </div>
                <div className="mt-3 flex h-16 w-full items-center justify-end sm:h-20">
                  {!missingIcons["stat-3"] ? (
                    <img src={assetUrl("/images/stat-3.png")} onError={() => markIconMissing("stat-3")} alt="Icono ecosistemas" className="h-14 w-14 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16" />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm sm:h-16 sm:w-16"><Award size={24} /></div>
                  )}
                </div>
              </div>

              <div style={{ background: "linear-gradient(145deg, #eff6ff 0%, #e0e7ff 100%)", boxShadow: "0 14px 28px -12px rgba(59, 130, 246, 0.18)" }} className="group flex min-h-[164px] flex-col justify-between rounded-3xl border border-blue-200/70 p-5 transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="text-3xl font-extrabold tracking-tight text-blue-600 sm:text-4xl">14+</div>
                  <p className="mt-1 text-xs font-semibold text-slate-700 sm:text-sm">Tecnologías Dominadas</p>
                </div>
                <div className="mt-3 flex h-16 w-full items-center justify-end sm:h-20">
                  {!missingIcons["stat-4"] ? (
                    <img src={assetUrl("/images/stat-4.png")} onError={() => markIconMissing("stat-4")} alt="Icono tecnologías" className="h-14 w-14 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16" />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-sm sm:h-16 sm:w-16"><Code2 size={24} /></div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-indigo-100/90 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-indigo-800">
              <span>MIS HABILIDADES</span>
            </div>

            <h3 className="mx-auto mt-3 min-h-[2.4rem] text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              <span>{typedSkillsTitle || "Tecnologías con las que trabajo"}</span>
              <span aria-hidden="true" className="ml-1 inline-block h-6 w-[3px] animate-pulse rounded-full bg-indigo-600 align-middle" />
            </h3>

            <div aria-hidden="true" className="mx-auto mt-2 h-1 w-14 rounded-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600" />

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4 md:grid-cols-7 sm:gap-4">
              {TECH_STACK.map((tech) => {
                const isMissing = Boolean(missingIcons[tech.iconSrc]);
                const scaleFactor = tech.iconScale ?? 1;
                return (
                  <div
                    key={tech.name}
                    style={{
                      boxShadow:
                        "0 12px 24px -12px rgba(79, 70, 229, 0.14), inset 0 1px 0 rgba(255,255,255,0.9)",
                    }}
                    className="group flex flex-col items-center justify-center rounded-2xl border border-indigo-100 bg-white/95 px-3 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300"
                  >
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${tech.accent} p-2 transition-transform duration-300 group-hover:scale-105`}>
                      {!isMissing ? (
                        <img
                          src={assetUrl(tech.iconSrc)}
                          onError={() => markIconMissing(tech.iconSrc)}
                          alt={tech.name}
                          style={{ transform: `scale(${scaleFactor})` }}
                          className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                      ) : (
                        <span className="text-xs font-black tracking-tight text-indigo-700">{tech.short}</span>
                      )}
                    </div>
                    <span className="mt-2.5 text-xs font-bold text-slate-800">{tech.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        id="ecosistema-3d"
        style={{
          background:
            "linear-gradient(180deg, #e9e5ff 0%, #e5e7ff 50%, #e2e8ff 100%)",
        }}
        className="relative overflow-hidden py-16 text-slate-900 sm:py-24"
      >
        <style>{`
          @keyframes ecoIslandFloat {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-10px);
            }
          }
          @keyframes ecoCrystalDrift {
            0%, 100% {
              transform: translateY(0px) rotate(0deg);
            }
            50% {
              transform: translateY(-8px) rotate(6deg);
            }
          }
          @keyframes ecoPulseRing {
            0%, 100% {
              opacity: 0.55;
              transform: scale(0.98);
            }
            50% {
              opacity: 1;
              transform: scale(1.03);
            }
          }
          .eco-island-float {
            animation: ecoIslandFloat 4.6s ease-in-out infinite;
          }
          .eco-crystal-drift {
            animation: ecoCrystalDrift 3.8s ease-in-out infinite;
          }
          .eco-pulse-ring {
            animation: ecoPulseRing 3.2s ease-in-out infinite;
          }
        `}</style>

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div
              style={{ boxShadow: "0 8px 20px -8px rgba(55, 48, 163, 0.25)" }}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-white/90 px-4 py-1 text-[11px] font-extrabold uppercase tracking-widest text-indigo-700 backdrop-blur-md"
            >
              <Sparkles size={13} className="text-indigo-600" />
              <span>EXPLORADOR ESPACIAL 3D · DOCKER, K8S &amp; STACK</span>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              <span>Isla 3D del </span>
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #3730a3 0%, #4f46e5 52%, #7c3aed 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Ecosistema Tecnológico
              </span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              Toca cualquier icono o píldora para cambiar la información del panel y ver cómo
              se conecta con tu cuaderno de Docker y Kubernetes y tus proyectos full-stack.
            </p>
          </div>

          <div className="mt-7 flex flex-nowrap items-center justify-start gap-1.5 overflow-x-auto pb-1 sm:gap-2 md:justify-center md:overflow-visible">
            {ECOSYSTEM_NODES.map((node) => {
              const active = node.id === activeEcosystem.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectEcosystem(node.id)}
                  style={
                    active
                      ? {
                          boxShadow:
                            "0 10px 22px -8px rgba(55, 48, 163, 0.45), inset 0 1px 0 rgba(255,255,255,0.6)",
                        }
                      : {
                          boxShadow:
                            "0 6px 16px -10px rgba(79, 70, 229, 0.16), inset 0 1px 0 rgba(255,255,255,0.9)",
                        }
                  }
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold transition-all duration-200 sm:px-3.5 sm:text-xs ${
                    active
                      ? "scale-[1.02] border border-indigo-300/80 bg-gradient-to-r from-[#3730a3] via-[#4f46e5] to-[#7c3aed] text-white"
                      : "border border-indigo-200/80 bg-white/90 text-slate-700 backdrop-blur-md hover:-translate-y-0.5 hover:bg-white"
                  }`}
                >
                  <span className="text-xs leading-none">{node.nodeSymbol}</span>
                  <span>{node.pillLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-9 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div
                onPointerDown={handleIslandPointerDown}
                onPointerMove={handleIslandPointerMove}
                onPointerUp={handleIslandPointerUp}
                onPointerCancel={handleIslandPointerUp}
                style={{
                  backgroundColor: "#f8f7ff",
                  backgroundImage:
                    "linear-gradient(to right, rgba(79, 70, 229, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(124, 58, 237, 0.15) 1px, transparent 1px), radial-gradient(circle at 50% 45%, rgba(224, 231, 255, 0.78) 0%, rgba(237, 233, 254, 0.65) 75%)",
                  backgroundSize: "24px 24px, 24px 24px, 100% 100%",
                  boxShadow:
                    "0 28px 60px -20px rgba(55, 48, 163, 0.25), inset 0 1px 0 rgba(255,255,255,0.95)",
                }}
                className={`relative flex min-h-[420px] w-full select-none flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-indigo-200/85 p-6 sm:min-h-[460px] ${
                  isDraggingIsland ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                <div className="eco-island-float relative flex h-72 w-80 items-center justify-center sm:h-80 sm:w-[380px]">
                  <div
                    aria-hidden="true"
                    style={{
                      background: "linear-gradient(145deg, #c7d2fe 0%, #6366f1 100%)",
                      clipPath: "polygon(50% 0%, 95% 35%, 78% 100%, 22% 100%, 5% 35%)",
                      boxShadow: "0 10px 20px rgba(79,70,229,0.28)",
                    }}
                    className="eco-crystal-drift pointer-events-none absolute -top-2 left-6 h-7 w-6 opacity-85"
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      background: "linear-gradient(145deg, #ddd6fe 0%, #7c3aed 100%)",
                      clipPath: "polygon(50% 0%, 100% 40%, 72% 100%, 25% 95%, 0% 38%)",
                      animationDelay: "1.1s",
                    }}
                    className="eco-crystal-drift pointer-events-none absolute top-10 right-4 h-6 w-5 opacity-80"
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      background: "linear-gradient(160deg, #e0e7ff 0%, #4338ca 100%)",
                      clipPath: "polygon(45% 0%, 100% 30%, 82% 100%, 15% 88%, 0% 35%)",
                      animationDelay: "2s",
                    }}
                    className="eco-crystal-drift pointer-events-none absolute bottom-10 left-5 h-6 w-6 opacity-75"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none relative mt-14 flex flex-col items-center"
                  >
                    <div
                      style={{
                        background:
                          "linear-gradient(180deg, #c7d2fe 0%, #818cf8 48%, #4f46e5 100%)",
                        clipPath: "polygon(10% 0%, 90% 0%, 76% 52%, 52% 100%, 24% 56%)",
                        boxShadow: "0 24px 40px rgba(49, 46, 129, 0.35)",
                      }}
                      className="h-24 w-56 sm:h-28 sm:w-64"
                    />
                    <div
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(99,102,241,0.45), rgba(139,92,246,0.88), rgba(59,130,246,0.45))",
                      }}
                      className="-mt-16 h-3 w-52 rounded-full blur-[3px] sm:w-60"
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    style={{
                      background:
                        "linear-gradient(155deg, #ffffff 0%, #eef2ff 52%, #ddd6fe 100%)",
                      boxShadow:
                        "0 14px 0 0 #a5b4fc, 0 22px 0 0 #6366f1, 0 28px 46px -8px rgba(55, 48, 163, 0.42), inset 0 3px 12px rgba(255,255,255,0.95)",
                    }}
                    className="pointer-events-none absolute -mt-6 flex h-36 w-64 items-center justify-center rounded-[100%] border-2 border-white/95 sm:h-40 sm:w-72"
                  >
                    <div
                      style={{ boxShadow: "0 0 18px rgba(99, 102, 241, 0.45)" }}
                      className="eco-pulse-ring h-24 w-48 rounded-[100%] border border-indigo-300/85 sm:h-28 sm:w-56"
                    />
                  </div>

                  {ECOSYSTEM_NODES.map((node, index) => {
                    const isSelected = node.id === activeEcosystem.id;
                    const effectiveAngle = node.angleDeg + islandYaw;
                    const rad = (effectiveAngle * Math.PI) / 180;
                    const rx = 112;
                    const ry = 54;
                    const x = Math.round(Math.cos(rad) * rx);
                    const y = Math.round(Math.sin(rad) * ry) - 26;
                    const depthScale = 0.92 + ((Math.sin(rad) + 1) / 2) * 0.14;
                    const hasMissingPng = Boolean(node.iconSrc && missingIcons[node.iconSrc]);

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectEcosystem(node.id);
                        }}
                        title={node.title}
                        style={{
                          transform: `translate(${x}px, ${y}px) scale(${
                            isSelected ? depthScale * 1.12 : depthScale
                          })`,
                          zIndex: isSelected ? 40 : Math.sin(rad) > 0 ? 30 : 20,
                        }}
                        className="group absolute flex flex-col items-center transition-transform duration-150"
                      >
                        <div
                          style={{
                            boxShadow: isSelected
                              ? "0 6px 0 0 #3730a3, 0 16px 28px -6px rgba(79, 70, 229, 0.72), inset 0 2px 4px rgba(255,255,255,0.75)"
                              : "0 5px 0 0 #4338ca, 0 12px 22px -8px rgba(55, 48, 163, 0.4), inset 0 2px 4px rgba(255,255,255,0.55)",
                          }}
                          className={`flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border-2 ${
                            isSelected ? "border-indigo-200 ring-2 ring-indigo-500/75" : "border-white/90"
                          } bg-gradient-to-br ${node.nodeColor} p-1.5 text-white sm:h-14 sm:w-14`}
                        >
                          {node.iconSrc && !hasMissingPng ? (
                            <img
                              src={assetUrl(node.iconSrc)}
                              onError={() => markIconMissing(node.iconSrc!)}
                              alt={node.pillLabel}
                              className="h-full w-full object-contain drop-shadow"
                            />
                          ) : (
                            <span className="text-base font-extrabold leading-none drop-shadow sm:text-lg">
                              {node.nodeSymbol}
                            </span>
                          )}
                        </div>

                        <div
                          aria-hidden="true"
                          style={{
                            background:
                              "linear-gradient(180deg, #ffffff 0%, #e0e7ff 100%)",
                            boxShadow: isSelected
                              ? "0 4px 0 0 #4f46e5, 0 0 14px rgba(79,70,229,0.55)"
                              : "0 4px 0 0 #a5b4fc, 0 6px 12px rgba(55,48,163,0.22)",
                          }}
                          className="-mt-1.5 flex h-5 w-14 items-center justify-center rounded-[100%] border border-white sm:h-6 sm:w-16"
                        >
                          <span className="text-[8px] font-black tracking-wider text-indigo-950">
                            0{index + 1}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div
                  style={{ boxShadow: "0 10px 24px -10px rgba(55, 48, 163, 0.25)" }}
                  className="pointer-events-none mt-4 inline-flex items-center gap-2 rounded-full border border-indigo-200/85 bg-white/92 px-4 py-1.5 text-xs font-bold text-indigo-950 backdrop-blur-md"
                >
                  <span className="h-2 w-2 animate-ping rounded-full bg-indigo-500" />
                  <span>{activeEcosystem.title}</span>
                  <span className="text-slate-400">·</span>
                  <span className="font-mono text-[11px] text-indigo-700">
                    {Math.round(islandYaw)}°
                  </span>
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1 text-xs font-medium text-slate-700">
                <div className="inline-flex items-center gap-2">
                  <span>🖱️ Arrastra para rotar</span>
                  <span className="text-slate-400">|</span>
                  <button
                    type="button"
                    onClick={() => setAutoOrbitActive((prev) => !prev)}
                    className="font-bold text-indigo-700 underline decoration-indigo-400/60 underline-offset-2 hover:text-indigo-950"
                  >
                    {autoOrbitActive ? "Pausar órbita" : "Reanudar órbita"}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleResetIslandView}
                  style={{ boxShadow: "0 6px 16px -6px rgba(55, 48, 163, 0.2)" }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/85 bg-white/92 px-3.5 py-1.5 text-xs font-bold text-slate-800 backdrop-blur-md transition hover:bg-white"
                >
                  <span>↻</span>
                  <span>Centrar vista</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                key={activeEcosystem.id}
                style={{
                  background:
                    "linear-gradient(155deg, rgba(255,255,255,0.94) 0%, rgba(238,242,255,0.9) 55%, rgba(243,232,255,0.92) 100%)",
                  boxShadow:
                    "0 28px 65px -20px rgba(55, 48, 163, 0.28), inset 0 1.5px 0 rgba(255,255,255,0.98)",
                }}
                className="rounded-[2rem] border-2 border-white/95 p-6 backdrop-blur-xl transition-all duration-300 sm:p-8"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#4f46e5]/15 to-[#7c3aed]/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-indigo-800">
                  <span>{activeEcosystem.tag}</span>
                </div>

                <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {activeEcosystem.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                  {activeEcosystem.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {activeEcosystem.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-indigo-200/85 bg-[#eef2ff]/90 px-3 py-1 text-xs font-semibold text-indigo-950 shadow-2xs"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <hr className="my-5 border-indigo-200/70" />

                <ul className="space-y-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {activeEcosystem.bullets.map((item) => {
                    const parts = item.split(":");
                    const lead = parts.length > 1 ? parts[0] : null;
                    const rest = parts.length > 1 ? parts.slice(1).join(":") : item;
                    return (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-0.5 text-sm font-bold text-indigo-600">✦</span>
                        <span>
                          {lead ? (
                            <>
                              <strong className="font-bold text-slate-900">{lead}:</strong>
                              {rest}
                            </>
                          ) : (
                            item
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-7 flex justify-end">
                  <a
                    href="#buscador-cuaderno"
                    style={{
                      color: "#ffffff",
                      boxShadow:
                        "0 14px 28px -8px rgba(55, 48, 163, 0.45), inset 0 1px 0 rgba(255,255,255,0.65)",
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-gradient-to-r from-[#3730a3] via-[#4f46e5] to-[#7c3aed] px-6 py-2.5 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:brightness-105 sm:text-sm"
                  >
                    <span style={{ color: "#ffffff" }}>Ver proyectos del área</span>
                    <ArrowRight size={15} style={{ color: "#ffffff" }} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="programas-educacion"
        style={{
          background:
            "linear-gradient(180deg, #e2e8ff 0%, #e5e7ff 50%, #ede9fe 100%)",
        }}
        className="relative overflow-hidden py-16 text-slate-900 sm:py-24"
      >
        <style>{`
          @keyframes badgeCardFloat {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-7px);
            }
          }
          .badge-card-float {
            animation: badgeCardFloat 4.2s ease-in-out infinite;
          }
        `}</style>

        <div className="relative z-10 mx-auto max-w-6xl px-6 space-y-16">
          {/* 1. Insignias de Progreso y Dominio por Programa (sin opción de marcar) */}
          <div>
            <div className="text-center">
              <div
                style={{ boxShadow: "0 8px 20px -8px rgba(55, 48, 163, 0.22)" }}
                className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-white/90 px-4 py-1 text-[11px] font-extrabold uppercase tracking-widest text-indigo-700"
              >
                <Sparkles size={13} className="text-indigo-600" />
                <span>PROGRESO &amp; DOMINIO POR PROGRAMA</span>
              </div>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Insignias de Progreso y Dominio Técnico
              </h2>

              <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Avance formativo y módulos trabajados en mis programas académicos y rutas técnicas,
                desde los fundamentos hasta la práctica en proyectos y contenedores.
              </p>
            </div>

            <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "ADSO · Análisis y Desarrollo de Software",
                  badge: "En etapa práctica",
                  progress: 85,
                  summary:
                    "Análisis de requisitos, arquitectura web, bases de datos y proyectos como SpaDeseo en SENA y TecnoParque.",
                  iconSrc: "/images/tech-python.png",
                  fallback: "ADSO",
                },
                {
                  title: "Diseño e Integración Multimedia",
                  badge: "Formación técnica",
                  progress: 90,
                  summary:
                    "Composición visual, estética de interfaces, recursos gráficos y narrativa digital aplicada a la web.",
                  iconSrc: "/images/tech-react.png",
                  fallback: "MM",
                },
                {
                  title: "Docker, Compose & Kubernetes",
                  badge: "Cuaderno activo",
                  progress: 78,
                  summary:
                    "Imágenes, contenedores, volúmenes nombrados, bind mounts, redes, Compose y fundamentos de clústeres K8s.",
                  iconSrc: "/images/tech-docker.png",
                  fallback: "DCK",
                },
                {
                  title: "React, Next.js & TypeScript",
                  badge: "Portafolio y UI",
                  progress: 82,
                  summary:
                    "Componentes modulares, interfaces responsivas, tipado y consumo de APIs en aplicaciones web.",
                  iconSrc: "/images/tech-nextjs.png",
                  fallback: "NEXT",
                },
                {
                  title: "Node.js, Express, NestJS & SQL/NoSQL",
                  badge: "Backend y datos",
                  progress: 80,
                  summary:
                    "Servicios backend, rutas y modelos de datos en MongoDB/Mongoose y MySQL para aplicaciones full-stack.",
                  iconSrc: "/images/tech-nodejs.png",
                  fallback: "NODE",
                },
                {
                  title: "React Native & Expo",
                  badge: "Ruta móvil",
                  progress: 72,
                  summary:
                    "Desarrollo de pantallas y navegación móvil compartiendo lógica con JavaScript y TypeScript.",
                  iconSrc: "/images/tech-expo.png",
                  fallback: "EXPO",
                },
              ].map((item, idx) => {
                const isMissing = Boolean(missingIcons[item.iconSrc]);
                return (
                  <div
                    key={item.title}
                    style={{
                      animationDelay: `${idx * 0.35}s`,
                      boxShadow:
                        "0 16px 34px -18px rgba(55, 48, 163, 0.22), inset 0 1px 0 rgba(255,255,255,0.95)",
                    }}
                    className="badge-card-float flex flex-col justify-between rounded-3xl border border-indigo-200/80 bg-white/95 p-6 transition-all duration-200 hover:-translate-y-1.5 hover:[animation-play-state:paused]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50/80 p-2">
                            {!isMissing ? (
                              <img
                                src={assetUrl(item.iconSrc)}
                                onError={() => markIconMissing(item.iconSrc)}
                                alt={item.title}
                                className="h-full w-full object-contain"
                              />
                            ) : (
                              <span className="text-xs font-black text-indigo-800">
                                {item.fallback}
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-extrabold leading-snug text-slate-900">
                            {item.title}
                          </h3>
                        </div>

                        <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700">
                          {item.badge}
                        </span>
                      </div>

                      <p className="mt-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-5">
                      <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold text-slate-500">
                        <span>Dominio / Avance</span>
                        <span className="text-indigo-700">{item.progress}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-indigo-100">
                        <div
                          style={{ width: `${item.progress}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#3730a3] via-[#4f46e5] to-[#7c3aed]"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. Carreras y Educación (estilo imagen de referencia) */}
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center rounded-lg bg-indigo-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
                TRAYECTORIA &amp; ENFOQUE
              </div>

              <div
                style={{
                  boxShadow:
                    "0 18px 40px -18px rgba(55, 48, 163, 0.22), inset 0 1px 0 rgba(255,255,255,0.95)",
                }}
                className="mt-4 space-y-5 rounded-3xl border border-indigo-200/80 bg-white/95 p-6"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-base">
                    💻
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Proyectos Full-Stack Aplicados
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      Desarrollo de aplicaciones web y APIs como SpaDeseo y portafolios
                      interactivos en Next.js.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-base">
                    🎨
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Diseño Visual &amp; Multimedia
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      Integración de criterio estético, composición e interfaces claras para el
                      usuario.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-base">
                    🐳
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Contenedores &amp; Buenas Prácticas
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      Práctica continua en Docker, organización de repositorios y etapa práctica en
                      TecnoParque.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center rounded-lg bg-indigo-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
                CARRERAS &amp; EDUCACIÓN
              </div>

              <div className="relative mt-5 space-y-6 border-l-2 border-indigo-200 pl-6">
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-indigo-600 shadow-xs"
                  />
                  <h3 className="text-base font-extrabold text-slate-900">
                    Tecnología en Análisis y Desarrollo de Software (ADSO)
                  </h3>
                  <p className="text-xs font-semibold text-indigo-700">
                    SENA · Etapa práctica en TecnoParque (patrocinio Crepes &amp; Waffles)
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Formación tecnológica enfocada en análisis, diseño, desarrollo full-stack,
                    bases de datos y despliegue de soluciones de software.
                  </p>
                </div>

                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-violet-600 shadow-xs"
                  />
                  <h3 className="text-base font-extrabold text-slate-900">
                    Técnica en Diseño e Integración Multimedia
                  </h3>
                  <p className="text-xs font-semibold text-indigo-700">
                    Formación técnica · Diseño visual y recursos multimedia
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Bases en diseño gráfico, composición multimedia y construcción de piezas
                    digitales interactivas.
                  </p>
                </div>

                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-blue-600 shadow-xs"
                  />
                  <h3 className="text-base font-extrabold text-slate-900">
                    I.E. Santa Catalina - Bello
                  </h3>
                  <p className="text-xs font-semibold text-indigo-700">
                    Educación escolar · Bello, Antioquia
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Estudios cursados en I.E. Santa Catalina - Bello.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="proyectos-arquitectura"
        style={{
          background:
            "linear-gradient(180deg, #e0e7ff 0%, #ede9fe 52%, #f3e8ff 100%)",
        }}
        className="relative overflow-hidden py-16 text-slate-900 sm:py-24"
      >
        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div
              style={{ boxShadow: "0 8px 20px -8px rgba(55, 48, 163, 0.22)" }}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-white/90 px-4 py-1 text-[11px] font-extrabold uppercase tracking-widest text-indigo-700"
            >
              <Sparkles size={13} className="text-indigo-600" />
              <span>ARQUITECTURA Y PRÁCTICA REAL</span>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Proyectos Técnicos con Vista de Arquitectura
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Filtra por especialidad y despliega el diagrama de arquitectura de los proyectos
              que he desarrollado para revisar flujos de datos, componentes y stack utilizado.
            </p>
          </div>

          {(() => {
            const projects = [
              {
                id: "spadeseo-agenda",
                category: "Django & Node",
                badge: "Django / SQLite · Node / Express / MongoDB",
                title: "Agenda Virtual (SpaDeseo)",
                description:
                  "Sistema de agendamiento de citas para spa de uñas con gestión de clientes, manicuristas y catálogo de servicios, desarrollado con implementaciones en Django/SQLite y Node.js/Express/MongoDB, documentación PL-IMP-02 y suites de pruebas.",
                stack: ["Django", "SQLite", "Node.js", "Express", "MongoDB", "Mongoose", "PL-IMP-02"],
                flow: ["UI / Clientes", "API / Rutas", "Django / Express", "SQLite / MongoDB", "Pruebas & Docs"],
                notes: [
                  "Doble implementación backend con Django + SQLite y Node.js + Express + MongoDB/Mongoose.",
                  "Gestión estructurada de citas, perfiles de clientes, manicuristas y catálogo de servicios.",
                  "Acompañado de documentación de instalación y migración (PL-IMP-02) y pruebas del sistema.",
                ],
              },
              {
                id: "portafolio-nextjs",
                category: "Web & Full-Stack",
                badge: "Next.js · React · TypeScript",
                title: "Portafolio Web Interactivo",
                description:
                  "Portafolio desarrollado en Next.js con componentes modulares en React y TypeScript, secciones animadas, isla 3D interactiva del ecosistema, sección de programas/educación y consulta al cuaderno técnico.",
                stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Componentes Modulares"],
                flow: ["Next.js App", "OrganismShowcase", "Isla 3D & Estado", "Secciones & RAG"],
                notes: [
                  "Arquitectura modular de componentes en React y TypeScript con estados interactivos.",
                  "Integración visual coherente con transición entre secciones y vista de arquitectura.",
                  "Conexión directa con el buscador del cuaderno técnico de Docker y Kubernetes.",
                ],
              },
              {
                id: "app-vuelos-flutter",
                category: "Flutter Móvil",
                badge: "Flutter · Dart · Móvil",
                title: "Aplicación de Vuelos",
                description:
                  "Aplicación móvil construida con Flutter y Dart orientada a la consulta y organización de vuelos con vistas limpias y navegación fluida.",
                stack: ["Flutter", "Dart", "UI Móvil", "Navegación"],
                flow: ["Flutter UI", "Estado / Vistas", "Datos de Vuelos"],
                notes: [
                  "Interfaz móvil multiplataforma construida con widgets de Flutter y Dart.",
                  "Organización clara de pantallas y flujo de consulta para el usuario.",
                ],
              },
              {
                id: "app-citas-flutter",
                category: "Flutter Móvil",
                badge: "Flutter · Dart · Móvil",
                title: "Aplicación de Citas",
                description:
                  "Aplicación móvil en Flutter y Dart enfocada en la gestión y programación de citas desde el teléfono con componentes reutilizables.",
                stack: ["Flutter", "Dart", "Gestión de Citas", "UI Móvil"],
                flow: ["Flutter UI", "Lógica de Citas", "Vistas de Agenda"],
                notes: [
                  "Pantallas y formularios móviles desarrollados en Flutter y Dart.",
                  "Enfoque práctico en claridad de flujo para consultar y organizar citas.",
                ],
              },
            ];

            const filters = ["Todos", "Django & Node", "Web & Full-Stack", "Flutter Móvil"];
            const visibleProjects =
              selectedProjectFilter === "Todos"
                ? projects
                : projects.filter((p) => p.category === selectedProjectFilter);

            return (
              <>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                  {filters.map((filterName) => {
                    const active = selectedProjectFilter === filterName;
                    const count =
                      filterName === "Todos"
                        ? projects.length
                        : projects.filter((p) => p.category === filterName).length;
                    return (
                      <button
                        key={filterName}
                        type="button"
                        onClick={() => setSelectedProjectFilter(filterName)}
                        style={
                          active
                            ? {
                                color: "#ffffff",
                                boxShadow: "0 10px 22px -8px rgba(55, 48, 163, 0.45)",
                              }
                            : undefined
                        }
                        className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                          active
                            ? "bg-gradient-to-r from-[#3730a3] via-[#4f46e5] to-[#7c3aed] text-white"
                            : "border border-indigo-200/85 bg-white/90 text-slate-700 hover:bg-white"
                        }`}
                      >
                        <span style={active ? { color: "#ffffff" } : undefined}>
                          {filterName} ({count})
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-9 space-y-6">
                  {visibleProjects.map((proj) => {
                    const isOpen = openArchitectureId === proj.id;
                    return (
                      <article
                        key={proj.id}
                        style={{
                          boxShadow:
                            "0 24px 50px -22px rgba(55, 48, 163, 0.24), inset 0 1px 0 rgba(255,255,255,0.96)",
                        }}
                        className="rounded-3xl border border-indigo-200/85 bg-white/95 p-6 sm:p-8"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-extrabold text-indigo-800">
                            {proj.badge}
                          </span>
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                            <Layers size={17} />
                          </span>
                        </div>

                        <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">
                          {proj.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                          {proj.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {proj.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-indigo-100 bg-indigo-50/90 px-3 py-1 text-xs font-semibold text-indigo-900"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setOpenArchitectureId((prev) => (prev === proj.id ? null : proj.id))
                          }
                          className="mt-5 flex w-full items-center justify-between rounded-2xl border border-indigo-200/75 bg-indigo-50/60 px-4 py-3 text-left text-xs font-extrabold text-indigo-950 transition hover:bg-indigo-100/70 sm:text-sm"
                        >
                          <span>
                            {isOpen ? "Ocultar arquitectura y flujo" : "Ver arquitectura y flujo"}
                          </span>
                          <span className="text-base leading-none">{isOpen ? "⌃" : "⌄"}</span>
                        </button>

                        {isOpen && (
                          <div className="mt-3 rounded-2xl border border-indigo-200/70 bg-white p-4 sm:p-5">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-indigo-900">
                              {proj.flow.map((step, i) => (
                                <React.Fragment key={step}>
                                  <span className="rounded-lg bg-indigo-100/90 px-3 py-1">
                                    {step}
                                  </span>
                                  {i < proj.flow.length - 1 && (
                                    <span className="text-indigo-400">→</span>
                                  )}
                                </React.Fragment>
                              ))}
                            </div>

                            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                              {proj.notes.map((note) => (
                                <li key={note} className="flex items-start gap-2">
                                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                                  <span>{note}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </div>
      </section>

      <footer
        id="contacto"
        style={{
          background:
            "linear-gradient(135deg, #1e1b4b 0%, #3730a3 52%, #4f46e5 100%)",
        }}
        className="relative overflow-hidden border-t border-white/15 py-14 text-white sm:py-20"
      >
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div
            style={{
              boxShadow:
                "0 28px 65px -20px rgba(15, 23, 42, 0.55), inset 0 1px 0 rgba(255,255,255,0.22)",
            }}
            className="grid items-center gap-8 rounded-[2rem] border border-white/20 bg-white/10 p-6 backdrop-blur-xl lg:grid-cols-12 lg:gap-8 sm:p-8"
          >
            {/* Columna izquierda: Datos directos de contacto */}
            <div className="space-y-4 lg:col-span-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-indigo-100">
                <Sparkles size={12} />
                <span>CONTACTO</span>
              </span>

              <h2 style={{ color: "#ffffff" }} className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                ¿Hablamos de un proyecto?
              </h2>

              <p style={{ color: "#e0e7ff" }} className="text-sm leading-relaxed text-indigo-100">
                Escríbeme o contáctame por cualquiera de mis canales directos para desarrollo web,
                móvil o colaboración técnica.
              </p>

              <div className="space-y-3 pt-1 text-sm">
                <a
                  href="tel:3176512568"
                  style={{ color: "#ffffff" }}
                  className="flex items-center gap-2.5 font-semibold text-white transition hover:opacity-85"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    📞
                  </span>
                  <span style={{ color: "#ffffff" }}>3176512568</span>
                </a>

                <a
                  href="mailto:arebqllon22@gmail.com"
                  style={{ color: "#ffffff" }}
                  className="flex items-center gap-2.5 font-semibold text-white transition hover:opacity-85"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <Mail size={15} style={{ color: "#ffffff" }} />
                  </span>
                  <span style={{ color: "#ffffff" }} className="break-all">arebqllon22@gmail.com</span>
                </a>

                <a
                  href="https://github.com/Arebqllon"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#ffffff" }}
                  className="flex items-center gap-2.5 font-semibold text-white transition hover:opacity-85"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <Code2 size={15} style={{ color: "#ffffff" }} />
                  </span>
                  <span style={{ color: "#ffffff" }} className="break-all">https://github.com/Arebqllon</span>
                </a>

                <div style={{ color: "#e0e7ff" }} className="flex items-center gap-2.5 text-xs text-indigo-100">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <MapPin size={15} style={{ color: "#ffffff" }} />
                  </span>
                  <span>Bello, Antioquia, Colombia</span>
                </div>
              </div>
            </div>

            {/* Columna central: Tarjeta clara de mensaje */}
            <div className="lg:col-span-5">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                  setContactForm({ name: "", email: "", subject: "", message: "" });
                }}
                className="space-y-3 rounded-3xl bg-white p-5 text-slate-900 shadow-xl sm:p-6"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => {
                      setContactSent(false);
                      setContactForm((p) => ({ ...p, name: e.target.value }));
                    }}
                    placeholder="Tu nombre"
                    className="w-full rounded-xl border border-indigo-100 bg-indigo-50/50 px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none sm:text-sm"
                  />
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => {
                      setContactSent(false);
                      setContactForm((p) => ({ ...p, email: e.target.value }));
                    }}
                    placeholder="Tu correo"
                    className="w-full rounded-xl border border-indigo-100 bg-indigo-50/50 px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none sm:text-sm"
                  />
                </div>

                <input
                  type="text"
                  value={contactForm.subject}
                  onChange={(e) => {
                    setContactSent(false);
                    setContactForm((p) => ({ ...p, subject: e.target.value }));
                  }}
                  placeholder="Asunto"
                  className="w-full rounded-xl border border-indigo-100 bg-indigo-50/50 px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none sm:text-sm"
                />

                <textarea
                  rows={3}
                  required
                  value={contactForm.message}
                  onChange={(e) => {
                    setContactSent(false);
                    setContactForm((p) => ({ ...p, message: e.target.value }));
                  }}
                  placeholder="Cuéntame sobre tu proyecto o consulta..."
                  className="w-full rounded-xl border border-indigo-100 bg-indigo-50/50 px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none sm:text-sm"
                />

                <button
                  type="submit"
                  style={{
                    color: "#ffffff",
                    boxShadow: "0 10px 22px -8px rgba(55, 48, 163, 0.45)",
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3730a3] via-[#4f46e5] to-[#7c3aed] px-5 py-2.5 text-xs font-bold text-white transition hover:brightness-105 sm:text-sm"
                >
                  <span style={{ color: "#ffffff" }}>Enviar mensaje</span>
                  <ArrowRight size={15} style={{ color: "#ffffff" }} />
                </button>

                {contactSent && (
                  <p className="text-center text-xs font-semibold text-indigo-700">
                    ¡Listo! Tu mensaje quedó preparado para enviar a arebqllon22@gmail.com.
                  </p>
                )}
              </form>
            </div>

            {/* Columna derecha: Avatar que saluda en tamaño proporcionado */}
            <div className="flex flex-col items-center justify-center lg:col-span-3">
              <div
                style={{ clipPath: "circle(50% at 50% 50%)" }}
                className="relative flex h-44 w-44 items-end justify-center overflow-hidden rounded-full border-2 border-white/35 bg-white/10 shadow-xl sm:h-48 sm:w-48"
              >
                <img
                  src={assetUrl("/images/avatar-saludo.gif")}
                  alt="Avatar de Areanna Boquillon saludando"
                  style={{
                    transformOrigin: "50% 100%",
                    filter: "contrast(1.05) brightness(1.03) saturate(1.06)",
                  }}
                  className="h-full w-auto max-w-full scale-[1.45] object-contain object-bottom"
                />
              </div>
              <span style={{ color: "#e0e7ff" }} className="mt-3 text-xs font-semibold text-indigo-100">
                Areanna Boquillon
              </span>
            </div>
          </div>

          <div style={{ color: "#e0e7ff" }} className="mt-8 text-center text-xs text-indigo-100">
            Areanna Nicol Boquillon Ceballos · 3176512568 · arebqllon22@gmail.com · github.com/Arebqllon
          </div>
        </div>
      </footer>
    </div>
  );
}
