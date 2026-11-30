"use client";

import { useEffect, useRef } from "react";

const TRAIL_LIFETIME = 460;
const INTERACTIVE_SELECTOR = "a, button, [role='button'], [data-cursor='interactive']";

export default function CursorDrawEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: fine)");
    if (!canvas || !context || motionQuery.matches || !pointerQuery.matches) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let points = [];
    let pointer = null;
    let follower = null;
    let visible = false;
    let interactive = false;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const onPointerMove = (event) => {
      if (event.pointerType === "touch" || motionQuery.matches) return;
      const now = performance.now();
      const previous = points[points.length - 1];
      if (!previous || Math.hypot(event.clientX - previous.x, event.clientY - previous.y) > 3) {
        points.push({ x: event.clientX, y: event.clientY, time: now });
      }

      pointer = { x: event.clientX, y: event.clientY };
      if (!follower) follower = { ...pointer };
      visible = true;
      interactive = Boolean(event.target?.closest?.(INTERACTIVE_SELECTOR));
      schedule();
    };

    const onPointerLeave = () => {
      visible = false;
      interactive = false;
      pointer = null;
      schedule();
    };

    function draw(now) {
      context.clearRect(0, 0, width, height);
      points = points.filter((point) => now - point.time < TRAIL_LIFETIME);

      if (points.length > 1) {
        context.beginPath();
        context.moveTo(points[0].x, points[0].y);
        for (let index = 1; index < points.length - 1; index += 1) {
          const midpointX = (points[index].x + points[index + 1].x) / 2;
          const midpointY = (points[index].y + points[index + 1].y) / 2;
          context.quadraticCurveTo(points[index].x, points[index].y, midpointX, midpointY);
        }
        const last = points[points.length - 1];
        context.lineTo(last.x, last.y);
        const age = now - last.time;
        const opacity = Math.max(0, 1 - age / TRAIL_LIFETIME);
        context.lineCap = "round";
        context.lineJoin = "round";
        context.strokeStyle = `rgba(243, 206, 132, ${opacity * 0.42})`;
        context.lineWidth = 1.5;
        context.shadowColor = `rgba(243, 206, 132, ${opacity * 0.7})`;
        context.shadowBlur = 9;
        context.stroke();
      }

      if (visible && pointer && follower) {
        follower.x += (pointer.x - follower.x) * 0.19;
        follower.y += (pointer.y - follower.y) * 0.19;
        const distance = Math.hypot(pointer.x - follower.x, pointer.y - follower.y);
        const radius = interactive ? 19 : 13;

        context.beginPath();
        context.arc(follower.x, follower.y, radius, 0, Math.PI * 2);
        context.strokeStyle = interactive
          ? "rgba(255, 232, 185, 0.88)"
          : "rgba(243, 206, 132, 0.58)";
        context.lineWidth = 1;
        context.shadowColor = "rgba(243, 206, 132, 0.42)";
        context.shadowBlur = 12;
        context.stroke();

        if (interactive) {
          context.beginPath();
          context.arc(follower.x, follower.y, 2, 0, Math.PI * 2);
          context.fillStyle = "rgba(255, 248, 232, 0.95)";
          context.fill();
        }

        context.beginPath();
        context.arc(pointer.x, pointer.y, 2, 0, Math.PI * 2);
        context.fillStyle = "rgba(255, 248, 232, 0.95)";
        context.shadowColor = "rgba(243, 206, 132, 0.8)";
        context.shadowBlur = 8;
        context.fill();
        context.shadowBlur = 0;

        if (distance > 0.35) {
          frame = window.requestAnimationFrame(draw);
          return;
        }
      }

      if (points.length || visible) frame = window.requestAnimationFrame(draw);
      else frame = 0;
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(draw);
    }

    const onMotionChange = (event) => {
      if (event.matches) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        points = [];
        pointer = null;
        follower = null;
        visible = false;
        context.clearRect(0, 0, width, height);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="cursor-draw-effect" />;
}
