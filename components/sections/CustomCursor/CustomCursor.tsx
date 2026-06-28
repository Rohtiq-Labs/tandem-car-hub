"use client";

import { useEffect } from "react";

export const CustomCursor = () => {
  useEffect(() => {
    const cursor = document.getElementById("custom-cursor");
    const ring = document.getElementById("custom-cursor-ring");
    if (!cursor || !ring) return;

    let cx = 0;
    let cy = 0;
    let rx = 0;
    let ry = 0;
    let frameId = 0;

    const onMove = (e: MouseEvent) => {
      cx = e.clientX;
      cy = e.clientY;
      cursor.style.left = `${cx}px`;
      cursor.style.top = `${cy}px`;
    };

    const animRing = () => {
      rx += (cx - rx) * 0.12;
      ry += (cy - ry) * 0.12;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      frameId = requestAnimationFrame(animRing);
    };

    const hoverTargets = document.querySelectorAll(
      "a, button, [data-cursor-hover]",
    );

    const onEnter = () => {
      cursor.classList.add("hover");
      ring.classList.add("hover");
    };

    const onLeave = () => {
      cursor.classList.remove("hover");
      ring.classList.remove("hover");
    };

    document.addEventListener("mousemove", onMove);
    animRing();
    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frameId);
      hoverTargets.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        id="custom-cursor"
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red transition-all duration-200 md:block [&.hover]:h-10 [&.hover]:w-10 [&.hover]:border [&.hover]:border-red [&.hover]:bg-transparent"
      />
      <div
        id="custom-cursor-ring"
        className="pointer-events-none fixed top-0 left-0 z-[9998] hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 transition-all duration-150 md:block [&.hover]:opacity-0"
      />
    </>
  );
};
