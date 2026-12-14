"use client";

import { useEffect, useRef, useState } from "react";

export function EditorialPointer() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeTarget: Element | null = null;
    let frame = 0;

    const disable = () => {
      activeTarget = null;
      cursor.dataset.visible = "false";
      setLabel("");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer.matches || reducedMotion.matches || event.pointerType !== "mouse") {
        disable();
        return;
      }

      const target = document.elementFromPoint(event.clientX, event.clientY);
      const candidate = target?.closest<HTMLElement>("[data-editorial-cursor]") ?? null;
      if (
        candidate?.closest("input, textarea, select, [contenteditable='true']") ||
        !candidate ||
        !document.querySelector("main.homepage-editorial")?.contains(candidate)
      ) {
        disable();
        return;
      }

      if (activeTarget !== candidate) {
        activeTarget = candidate;
        setLabel(candidate.dataset.editorialCursor ?? "EXPLORE");
      }
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
        cursor.dataset.visible = "true";
      });
    };

    const onPointerLeave = () => disable();
    const onPreferenceChange = () => {
      if (!finePointer.matches || reducedMotion.matches) disable();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    finePointer.addEventListener("change", onPreferenceChange);
    reducedMotion.addEventListener("change", onPreferenceChange);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onPointerLeave);
      finePointer.removeEventListener("change", onPreferenceChange);
      reducedMotion.removeEventListener("change", onPreferenceChange);
    };
  }, []);

  return <div aria-hidden="true" className="editorial-pointer" data-visible="false" ref={cursorRef}><span>{label}</span></div>;
}
