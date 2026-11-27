"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function AtomPinkMeshCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 1.5, 7.6);
    camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(34, 18, 52, 34);
    geometry.rotateX(-Math.PI / 3.2);

    const material = new THREE.MeshBasicMaterial({
      color: 0xa88bfa,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 0.4, -0.5);
    scene.add(mesh);

    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const baseCoords = new Float32Array(posAttr.array.length);
    baseCoords.set(posAttr.array);

    let frameId = 0;
    const clock = new THREE.Clock();

    function animate() {
      const t = clock.getElapsedTime();
      for (let i = 0; i < posAttr.count; i++) {
        const idx = i * 3;
        const x = baseCoords[idx];
        const z = baseCoords[idx + 2];
        posAttr.array[idx + 1] =
          baseCoords[idx + 1] +
          Math.sin(x * 0.35 + t * 0.65) * 0.16 +
          Math.cos(z * 0.45 + t * 0.55) * 0.14;
      }
      posAttr.needsUpdate = true;
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    }

    animate();

    function handleResize() {
      if (!container) return;
      const width = container.clientWidth;
      const height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}