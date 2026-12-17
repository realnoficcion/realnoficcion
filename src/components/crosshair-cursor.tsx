"use client";

import { useEffect, useRef } from "react";

export function CrosshairCursor() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(hover: none)").matches) return;

    let visible = false;
    const show = () => {
      if (visible) return;
      root.classList.add("is-visible");
      visible = true;
    };
    const hide = () => {
      if (!visible) return;
      root.classList.remove("is-visible");
      visible = false;
    };

    const onMove = (e: PointerEvent) => {
      root.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      show();
    };
    const onLeave = () => hide();
    const onDown = () => {
      root.classList.add("is-click");
      window.setTimeout(() => root.classList.remove("is-click"), 180);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className="xhair" aria-hidden="true">
      <div className="xhair-inner">
        <span className="xhair-dot" />
      </div>
    </div>
  );
}
