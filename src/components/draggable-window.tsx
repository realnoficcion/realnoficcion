"use client";

import { useEffect, useRef, useState } from "react";

interface DraggableWindowProps {
  title: string;
  open: boolean;
  onClose: () => void;
  initialX?: number;
  initialY?: number;
  width?: number;
  children: React.ReactNode;
}

export function DraggableWindow({
  title,
  open,
  onClose,
  initialX = 120,
  initialY = 120,
  width = 320,
  children,
}: DraggableWindowProps) {
  const [pos, setPos] = useState({ x: initialX, y: initialY });
  const userDragged = useRef(false);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  /* keep position in sync with initialX/initialY until the user drags.
     this matters because `if (!open) return null` does NOT unmount this
     component — useState only captures the initial props on first mount,
     so without this sync, late prop updates (e.g. computed positions
     delivered via a useEffect in the parent) are ignored. */
  useEffect(() => {
    if (userDragged.current) return;
    setPos({ x: initialX, y: initialY });
  }, [initialX, initialY]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: pos.x,
      originY: pos.y,
    };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    userDragged.current = true;
    setPos({
      x: d.originX + (e.clientX - d.startX),
      y: d.originY + (e.clientY - d.startY),
    });
  };
  const onPointerUp = () => {
    dragRef.current = null;
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="win"
      style={{ left: pos.x, top: pos.y, width }}
      role="dialog"
      aria-label={title}
    >
      <div
        className="win-bar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <span className="win-title">{title}</span>
        <button
          type="button"
          className="win-close"
          onClick={onClose}
          aria-label="close"
        >
          ×
        </button>
      </div>
      <div className="win-body">{children}</div>
    </div>
  );
}
