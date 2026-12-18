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
    const rawX = d.originX + (e.clientX - d.startX);
    const rawY = d.originY + (e.clientY - d.startY);
    /* keep the title bar reachable: at least a strip of it must stay on
       screen so the user can grab it back and still click the × */
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const MIN_VISIBLE = 80;     /* px of title bar that must stay inside */
    const minX = MIN_VISIBLE - width;
    const maxX = vw - MIN_VISIBLE;
    const minY = 0;             /* never above the viewport */
    const maxY = vh - 36;       /* title bar always visible at the bottom */
    setPos({
      x: Math.min(maxX, Math.max(minX, rawX)),
      y: Math.min(maxY, Math.max(minY, rawY)),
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
