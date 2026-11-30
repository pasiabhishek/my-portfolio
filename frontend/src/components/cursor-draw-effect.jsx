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
        context.strokeStyle = `rgba(212, 212, 212, ${opacity * 0.72})`;
        context.lineWidth = 3;
        context.shadowColor = `rgba(0, 0, 0, ${opacity * 0.55})`;
        context.shadowBlur = 12;
        context.stroke();
      }

      if (visible && pointer && follower) {
        follower.x += (pointer.x - follower.x) * 0.19;
        follower.y += (pointer.y - follower.y) * 0.19;
        const distance = Math.hypot(pointer.x - follower.x, pointer.y - follower.y);
        const radiusX = interactive ? 13 : 10;
        const radiusY = interactive ? 11 : 8;

        context.beginPath();
        context.ellipse(follower.x, follower.y, radiusX, radiusY, -0.18, 0, Math.PI * 2);
        context.strokeStyle = interactive ? "rgba(255, 255, 255, 0.95)" : "rgba(212, 212, 212, 0.82)";
        context.lineWidth = 1.5;
        context.shadowColor = "rgba(0, 0, 0, 0.7)";
        context.shadowBlur = 8;
        context.stroke();

        // Draw a small pen with its nib at the pointer and body trailing behind.
        const velocityX = pointer.x - follower.x;
        const velocityY = pointer.y - follower.y;
        const angle = Math.hypot(velocityX, velocityY) > 0.5
          ? Math.atan2(velocityY, velocityX)
          : -Math.PI / 4;
        context.save();
        context.translate(pointer.x, pointer.y);
        context.rotate(angle);
        context.lineCap = "round";
        context.lineJoin = "round";
        context.shadowColor = "rgba(0, 0, 0, 0.65)";
        context.shadowBlur = 5;
        context.beginPath();
        context.moveTo(0, 0);
        context.lineTo(-5, -2.6);
        context.lineTo(-20, -2.6);
        context.lineTo(-22, 0);
        context.lineTo(-20, 2.6);
        context.lineTo(-5, 2.6);
        context.closePath();
        context.fillStyle = "#f5f5f4";
        context.fill();
        context.strokeStyle = "#404040";
        context.lineWidth = 1;
        context.stroke();
        context.beginPath();
        context.moveTo(-5, -2.6);
        context.lineTo(-5, 2.6);
        context.strokeStyle = "#a3a3a3";
        context.lineWidth = 1.5;
        context.stroke();
        context.restore();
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
