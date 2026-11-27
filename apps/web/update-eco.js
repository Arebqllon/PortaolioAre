const fs = require("fs");
const path = require("path");

const filePath = path.join(
  process.cwd(),
  "src",
  "components",
  "organisms",
  "OrganismPortfolioShowcase.tsx"
);

let src = fs.readFileSync(filePath, "utf8").replace(/\r\n/g, "\n");

// 1. Asegurar que al seleccionar un nodo cambie el estado y NO se detenga la órbita
src = src.replace(
  /function handleSelectEcosystem\(nodeId: string\)\s*\{[\s\S]*?\n  \}/,
  `function handleSelectEcosystem(nodeId: string) {
    setSelectedEcoId(nodeId);
  }`
);

// 2. Reemplazar la sección #ecosistema-3d completa desde su comentario/etiqueta hasta antes de #buscador-cuaderno
const startMarker = '<section\n        id="ecosistema-3d"';
const altStartMarker = 'id="ecosistema-3d"';
const endMarker = '<section id="buscador-cuaderno"';

let startIdx = src.indexOf(startMarker);
if (startIdx === -1) {
  const idIdx = src.indexOf(altStartMarker);
  if (idIdx !== -1) startIdx = src.lastIndexOf("<section", idIdx);
}
const endIdx = src.indexOf(endMarker);

if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
  console.error("No se encontraron los límites de #ecosistema-3d:", { startIdx, endIdx });
  process.exit(1);
}

const newSection = `<section
        id="ecosistema-3d"
        style={{
          backgroundColor: "#fdf9fb",
          backgroundImage:
            "linear-gradient(to right, rgba(147, 51, 234, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(236, 72, 153, 0.14) 1px, transparent 1px), linear-gradient(180deg, rgba(233, 213, 255, 0.55) 0%, rgba(253, 249, 251, 0.72) 50%, rgba(253, 238, 245, 0.65) 100%)",
          backgroundSize: "28px 28px, 28px 28px, 100% 100%",
        }}
        className="relative overflow-hidden py-16 text-slate-900 sm:py-24"
      >
        <style>{\`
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
        \`}</style>

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div
              style={{ boxShadow: "0 8px 20px -8px rgba(124, 58, 237, 0.25)" }}
              className="inline-flex items-center gap-2 rounded-full border border-purple-200/90 bg-white/90 px-4 py-1 text-[11px] font-extrabold uppercase tracking-widest text-fuchsia-600 backdrop-blur-md"
            >
              <Sparkles size={13} className="text-fuchsia-500" />
              <span>EXPLORADOR ESPACIAL 3D · DOCKER, K8S &amp; STACK</span>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              <span>Isla 3D del </span>
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #db2777 0%, #9333ea 55%, #4f46e5 100%)",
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
                            "0 10px 22px -8px rgba(219, 39, 119, 0.45), inset 0 1px 0 rgba(255,255,255,0.6)",
                        }
                      : {
                          boxShadow:
                            "0 6px 16px -10px rgba(79, 70, 229, 0.16), inset 0 1px 0 rgba(255,255,255,0.9)",
                        }
                  }
                  className={\`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold transition-all duration-200 sm:px-3.5 sm:text-xs \${
                    active
                      ? "scale-[1.02] border border-pink-300/80 bg-gradient-to-r from-[#ec4899] via-[#d946ef] to-[#9333ea] text-white"
                      : "border border-purple-200/80 bg-white/90 text-slate-700 backdrop-blur-md hover:-translate-y-0.5 hover:bg-white"
                  }\`}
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
                  backgroundColor: "#fdf9fb",
                  backgroundImage:
                    "linear-gradient(to right, rgba(147, 51, 234, 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(236, 72, 153, 0.18) 1px, transparent 1px), radial-gradient(circle at 50% 45%, rgba(246, 232, 255, 0.85) 0%, rgba(253, 238, 245, 0.72) 70%)",
                  backgroundSize: "22px 22px, 22px 22px, 100% 100%",
                  boxShadow:
                    "0 28px 60px -20px rgba(79, 70, 229, 0.24), inset 0 1px 0 rgba(255,255,255,0.95)",
                }}
                className={\`relative flex min-h-[420px] w-full select-none flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-purple-200/80 p-6 sm:min-h-[460px] \${
                  isDraggingIsland ? "cursor-grabbing" : "cursor-grab"
                }\`}
              >
                <div className="eco-island-float relative flex h-72 w-80 items-center justify-center sm:h-80 sm:w-[380px]">
                  <div
                    aria-hidden="true"
                    style={{
                      background: "linear-gradient(145deg, #f5d0fe 0%, #a855f7 100%)",
                      clipPath: "polygon(50% 0%, 95% 35%, 78% 100%, 22% 100%, 5% 35%)",
                      boxShadow: "0 10px 20px rgba(147,51,234,0.28)",
                    }}
                    className="eco-crystal-drift pointer-events-none absolute -top-2 left-6 h-7 w-6 opacity-85"
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      background: "linear-gradient(145deg, #fbcfe8 0%, #c084fc 100%)",
                      clipPath: "polygon(50% 0%, 100% 40%, 72% 100%, 25% 95%, 0% 38%)",
                      animationDelay: "1.1s",
                    }}
                    className="eco-crystal-drift pointer-events-none absolute top-10 right-4 h-6 w-5 opacity-80"
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      background: "linear-gradient(160deg, #e9d5ff 0%, #7e22ce 100%)",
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
                          "linear-gradient(180deg, #e9d5ff 0%, #c084fc 48%, #9333ea 100%)",
                        clipPath: "polygon(10% 0%, 90% 0%, 76% 52%, 52% 100%, 24% 56%)",
                        boxShadow: "0 24px 40px rgba(88, 28, 135, 0.35)",
                      }}
                      className="h-24 w-56 sm:h-28 sm:w-64"
                    />
                    <div
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(236,72,153,0.45), rgba(244,114,182,0.88), rgba(168,85,247,0.45))",
                      }}
                      className="-mt-16 h-3 w-52 rounded-full blur-[3px] sm:w-60"
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    style={{
                      background:
                        "linear-gradient(155deg, #fdf9fb 0%, #f6e8ff 52%, #fbcfe8 100%)",
                      boxShadow:
                        "0 14px 0 0 #d8b4fe, 0 22px 0 0 #a855f7, 0 28px 46px -8px rgba(219, 39, 119, 0.45), inset 0 3px 12px rgba(255,255,255,0.95)",
                    }}
                    className="pointer-events-none absolute -mt-6 flex h-36 w-64 items-center justify-center rounded-[100%] border-2 border-white/95 sm:h-40 sm:w-72"
                  >
                    <div
                      style={{ boxShadow: "0 0 18px rgba(236, 72, 153, 0.45)" }}
                      className="eco-pulse-ring h-24 w-48 rounded-[100%] border border-pink-300/80 sm:h-28 sm:w-56"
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
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectEcosystem(node.id);
                        }}
                        title={node.title}
                        style={{
                          transform: \`translate(\${x}px, \${y}px) scale(\${
                            isSelected ? depthScale * 1.12 : depthScale
                          })\`,
                          zIndex: isSelected ? 40 : Math.sin(rad) > 0 ? 30 : 20,
                        }}
                        className="group absolute flex flex-col items-center transition-transform duration-150"
                      >
                        <div
                          style={{
                            boxShadow: isSelected
                              ? "0 6px 0 0 #be185d, 0 16px 28px -6px rgba(236, 72, 153, 0.75), inset 0 2px 4px rgba(255,255,255,0.75)"
                              : "0 5px 0 0 #6d28d9, 0 12px 22px -8px rgba(79, 70, 229, 0.42), inset 0 2px 4px rgba(255,255,255,0.55)",
                          }}
                          className={\`flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border-2 \${
                            isSelected ? "border-pink-300 ring-2 ring-fuchsia-400/70" : "border-white/90"
                          } bg-gradient-to-br \${node.nodeColor} p-1.5 text-white sm:h-14 sm:w-14\`}
                        >
                          {node.iconSrc && !hasMissingPng ? (
                            <img
                              src={node.iconSrc}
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
                              "linear-gradient(180deg, #fdf9fb 0%, #f6e8ff 100%)",
                            boxShadow: isSelected
                              ? "0 4px 0 0 #ec4899, 0 0 14px rgba(236,72,153,0.6)"
                              : "0 4px 0 0 #c4b5fd, 0 6px 12px rgba(79,70,229,0.22)",
                          }}
                          className="-mt-1.5 flex h-5 w-14 items-center justify-center rounded-[100%] border border-white sm:h-6 sm:w-16"
                        >
                          <span className="text-[8px] font-black tracking-wider text-indigo-900">
                            0{index + 1}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div
                  style={{ boxShadow: "0 10px 24px -10px rgba(79, 70, 229, 0.25)" }}
                  className="pointer-events-none mt-4 inline-flex items-center gap-2 rounded-full border border-purple-200/80 bg-white/90 px-4 py-1.5 text-xs font-bold text-indigo-900 backdrop-blur-md"
                >
                  <span className="h-2 w-2 animate-ping rounded-full bg-fuchsia-500" />
                  <span>{activeEcosystem.title}</span>
                  <span className="text-slate-400">·</span>
                  <span className="font-mono text-[11px] text-fuchsia-600">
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
                    className="font-bold text-fuchsia-700 underline decoration-fuchsia-400/60 underline-offset-2 hover:text-fuchsia-900"
                  >
                    {autoOrbitActive ? "Pausar órbita" : "Reanudar órbita"}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleResetIslandView}
                  style={{ boxShadow: "0 6px 16px -6px rgba(79, 70, 229, 0.2)" }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-slate-800 backdrop-blur-md transition hover:bg-white"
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
                    "linear-gradient(155deg, rgba(253,249,251,0.92) 0%, rgba(253,238,245,0.88) 52%, rgba(246,232,255,0.92) 100%)",
                  boxShadow:
                    "0 28px 65px -20px rgba(147, 51, 234, 0.28), inset 0 1.5px 0 rgba(255,255,255,0.96)",
                }}
                className="rounded-[2rem] border-2 border-white/95 p-6 backdrop-blur-xl transition-all duration-300 sm:p-8"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ec4899]/15 to-[#a855f7]/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-fuchsia-700">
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
                      className="rounded-full border border-purple-200/80 bg-[#f6e8ff]/90 px-3 py-1 text-xs font-semibold text-indigo-900 shadow-2xs"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <hr className="my-5 border-purple-200/70" />

                <ul className="space-y-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {activeEcosystem.bullets.map((item) => {
                    const parts = item.split(":");
                    const lead = parts.length > 1 ? parts[0] : null;
                    const rest = parts.length > 1 ? parts.slice(1).join(":") : item;
                    return (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-0.5 text-sm font-bold text-fuchsia-600">✦</span>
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
                      boxShadow:
                        "0 14px 28px -8px rgba(219, 39, 119, 0.45), inset 0 1px 0 rgba(255,255,255,0.65)",
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-pink-200/80 bg-gradient-to-r from-[#ec4899] via-[#d946ef] to-[#8b5cf6] px-6 py-2.5 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:brightness-105 sm:text-sm"
                  >
                    <span>Ver proyectos del área</span>
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

`;

src = src.slice(0, startIdx) + newSection + src.slice(endIdx);
fs.writeFileSync(filePath, src.replace(/\n/g, "\r\n"), "utf8");
console.log("Sección #ecosistema-3d actualizada correctamente.");
