"use client";

import React from "react";
import { Cpu, ChevronDown, ChevronUp } from "lucide-react";
import type { ProjectItem } from "@/data/portfolioData";
import { AtomCubeBadge } from "../atoms/AtomCubeBadge";

export function MoleculeProjectCard({
  project,
  isOpen,
  onToggleArch,
}: {
  project: ProjectItem;
  isOpen: boolean;
  onToggleArch: (id: string) => void;
}) {
  return (
    <div className="card-3d-wrapper">
      <article className="project-card">
        <div className="project-card-head">
          <span className="project-domain-tag">{project.domainLabel}</span>
          <AtomCubeBadge size={34}>
            <Cpu size={16} />
          </AtomCubeBadge>
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.desc}</p>
        <div className="tech-tags-wrap">
          {project.stack.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
        <button
          type="button"
          className="arch-toggle-btn"
          onClick={() => onToggleArch(project.id)}
          aria-expanded={isOpen}
        >
          <span>{isOpen ? "Ocultar arquitectura y flujo" : "Ver arquitectura y flujo de datos"}</span>
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        <div className={`arch-drawer ${isOpen ? "open" : ""}`}>
          <div className="arch-flow">
            {project.flow.map((step, i) => (
              <React.Fragment key={step}>
                <span className="arch-step">{step}</span>
                {i < project.flow.length - 1 && <span aria-hidden="true">→</span>}
              </React.Fragment>
            ))}
          </div>
          <ul className="arch-list">
            {project.archPoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}