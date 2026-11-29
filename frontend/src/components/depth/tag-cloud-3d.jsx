"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  CSS3DObject,
  CSS3DRenderer,
} from "three/addons/renderers/CSS3DRenderer.js";
import "@/styles/depth-motion.css";

export function TagCloud3D({ size = 340, tags = [] }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || tags.length === 0) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 1, 2000);
    const sphere = new THREE.Group();
    const renderer = new CSS3DRenderer();
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const tagObjects = [];
    let animationFrame = null;
    let lastFrameTime = null;
    let isVisible = false;
    let isPointerDown = false;
    let hasFocus = false;
    let isInteracting = false;

    scene.add(sphere);
    renderer.domElement.className = "tag-cloud-renderer";
    container.appendChild(renderer.domElement);

    const normalizedTags = tags.map((tag) =>
      typeof tag === "string" ? { label: tag } : tag,
    );

    normalizedTags.forEach((tag) => {
      const element = document.createElement(tag.href ? "a" : "span");
      element.className = "tag-cloud-pill";
      element.textContent = tag.label;
      if (tag.href) element.href = tag.href;

      const object = new CSS3DObject(element);
      sphere.add(object);
      tagObjects.push(object);
    });

    const updateSize = () => {
      const width = Math.min(container.clientWidth || size, size);
      const height = width;
      const radius = width * (normalizedTags.length > 8 ? 0.29 : 0.32);
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      const scale = width / size;

      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.position.z = width * 1.3;
      camera.updateProjectionMatrix();

      tagObjects.forEach((object, index) => {
        const normalizedY =
          1 - (2 * (index + 0.5)) / normalizedTags.length;
        const ringRadius = Math.sqrt(1 - normalizedY ** 2);
        const angle = index * goldenAngle;

        object.position.set(
          Math.cos(angle) * ringRadius * radius,
          normalizedY * radius,
          Math.sin(angle) * ringRadius * radius,
        );
        object.element.style.fontSize = `${11 * scale}px`;
        object.element.style.padding = `${4.5 * scale}px ${9 * scale}px`;
      });

      renderer.render(scene, camera);
    };

    const renderFrame = (time) => {
      animationFrame = null;
      if (!isVisible || isInteracting || reducedMotion.matches) {
        renderer.render(scene, camera);
        return;
      }

      if (lastFrameTime !== null) {
        const delta = Math.min((time - lastFrameTime) / 1000, 0.05);
        sphere.rotation.y =
          (sphere.rotation.y + delta * 0.28) % (Math.PI * 2);
        sphere.rotation.x = 0.16 + Math.sin(time * 0.00015) * 0.025;
      }

      lastFrameTime = time;
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(renderFrame);
    };

    const startAnimation = () => {
      if (
        isVisible &&
        !isInteracting &&
        !reducedMotion.matches &&
        animationFrame === null
      ) {
        lastFrameTime = null;
        animationFrame = window.requestAnimationFrame(renderFrame);
      } else {
        renderer.render(scene, camera);
      }
    };

    const stopAnimation = () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        startAnimation();
      } else {
        stopAnimation();
      }
    });

    const updateInteraction = () => {
      isInteracting = isPointerDown || hasFocus;
      if (isInteracting) {
        stopAnimation();
        renderer.render(scene, camera);
      } else {
        startAnimation();
      }
    };

    const handleFocusOut = (event) => {
      if (!container.contains(event.relatedTarget)) {
        hasFocus = false;
        updateInteraction();
      }
    };

    const handlePointerUp = () => {
      isPointerDown = false;
      updateInteraction();
    };

    const handlePointerDown = () => {
      isPointerDown = true;
      updateInteraction();
    };

    const handleFocusIn = () => {
      hasFocus = true;
      updateInteraction();
    };

    visibilityObserver.observe(container);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    const handleMotionPreference = () => {
      if (reducedMotion.matches) {
        stopAnimation();
        renderer.render(scene, camera);
      } else {
        startAnimation();
      }
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);
    window.addEventListener("resize", updateSize);
    reducedMotion.addEventListener("change", handleMotionPreference);
    container.addEventListener("pointerdown", handlePointerDown);
    container.addEventListener("focusin", handleFocusIn);
    container.addEventListener("focusout", handleFocusOut);
    updateSize();

    return () => {
      stopAnimation();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      reducedMotion.removeEventListener("change", handleMotionPreference);
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("focusin", handleFocusIn);
      container.removeEventListener("focusout", handleFocusOut);
      scene.remove(sphere);
      sphere.clear();
      container.removeChild(renderer.domElement);
    };
  }, [size, tags]);

  return (
    <div
      ref={containerRef}
      className="tag-cloud relative mx-auto aspect-square w-full [perspective:900px]"
      style={{ maxWidth: size }}
      role="group"
      aria-label="Skills and interests"
    />
  );
}
