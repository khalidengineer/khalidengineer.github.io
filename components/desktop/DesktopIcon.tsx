"use client";

import React, { useEffect, useRef } from "react";
import { DesktopIconArtwork } from "@/components/icons/DesktopIcons";
import { DesktopAppId, DesktopIconItem } from "./types";

interface DesktopIconProps {
  item: DesktopIconItem;
  selected: boolean;
  onSelect: (id: DesktopAppId, additive?: boolean) => void;
  onOpen: (id: DesktopAppId) => void;
  onMove: (id: DesktopAppId, x: number, y: number) => void;
  onContextMenu: (e: React.MouseEvent, id: DesktopAppId) => void;
}

export const DesktopIcon = React.memo(function DesktopIcon({
  item,
  selected,
  onSelect,
  onOpen,
  onMove,
  onContextMenu,
}: DesktopIconProps) {
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    dragging: boolean;
  } | null>(null);
  const lastTapWasTouchRef = useRef(false);
  const wasMovedRef = useRef(false);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
    };
  }, []);

  const isTouchLikeViewport = () =>
    typeof window !== "undefined" &&
    (window.innerWidth < 768 ||
      window.matchMedia?.("(pointer: coarse)").matches === true);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.stopPropagation();

    const isTouch = e.pointerType !== "mouse";
    lastTapWasTouchRef.current = isTouch;
    wasMovedRef.current = false;
    onSelect(item.id, e.ctrlKey || e.metaKey);

    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: item.x,
      origY: item.y,
      dragging: false,
    };

    const canDragOnCanvas =
      !isTouch &&
      typeof window !== "undefined" &&
      window.innerWidth >= 1024 &&
      window.innerHeight >= 670;

    let rafId: number | null = null;
    let pendingPos: { x: number; y: number } | null = null;

    const flushMove = () => {
      rafId = null;
      if (!pendingPos) return;
      onMove(item.id, pendingPos.x, pendingPos.y);
      pendingPos = null;
    };

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const state = dragRef.current;
      if (!state) return;
      const dx = moveEvent.clientX - state.startX;
      const dy = moveEvent.clientY - state.startY;
      if (Math.hypot(dx, dy) > 8) {
        wasMovedRef.current = true;
      }
      if (canDragOnCanvas) {
        if (!state.dragging && Math.hypot(dx, dy) > 5) {
          state.dragging = true;
        }
        if (state.dragging) {
          const maxX = Math.max(0, window.innerWidth - 96);
          const maxY = Math.max(0, window.innerHeight - 135);
          const nextX = Math.min(maxX, Math.max(4, state.origX + dx));
          const nextY = Math.min(maxY, Math.max(4, state.origY + dy));
          pendingPos = { x: nextX, y: nextY };
          if (rafId === null) {
            rafId = requestAnimationFrame(flushMove);
          }
        }
      }
    };

    const handlePointerUp = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        flushMove();
      }
      dragRef.current = null;
      cleanupRef.current = null;
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };

    cleanupRef.current?.();
    cleanupRef.current = handlePointerUp;
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={item.label}
      data-desktop-icon={item.id}
      className={`desktop-icon-tile ${selected ? "is-selected" : ""}`}
      style={{
        left: `min(${item.x}px, calc(100vw - 96px))`,
        top: `min(${item.y}px, calc(100dvh - var(--taskbar-height) - 96px))`,
      }}
      onPointerDown={handlePointerDown}
      onClick={(e) => {
        e.stopPropagation();
        if (wasMovedRef.current) {
          wasMovedRef.current = false;
          return;
        }
        if (lastTapWasTouchRef.current || isTouchLikeViewport()) {
          onOpen(item.id);
        }
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        if (!lastTapWasTouchRef.current && !isTouchLikeViewport()) {
          onOpen(item.id);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(item.id);
        }
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onSelect(item.id, false);
        onContextMenu(e, item.id);
      }}
    >
      <div
        className="flex items-center justify-center"
        style={{
          width: `${item.iconWidth}px`,
          height: `${item.iconHeight}px`,
        }}
      >
        <DesktopIconArtwork
          name={item.iconName}
          width={item.iconWidth}
          height={item.iconHeight}
          alt={item.label}
        />
      </div>
      <span
        className="desktop-icon-label"
        style={{ marginTop: `${item.labelGap}px` }}
      >
        {item.labelLines
          ? item.labelLines.map((line, i) => (
              <React.Fragment key={i}>
                {line}
                {i < item.labelLines!.length - 1 && <br />}
              </React.Fragment>
            ))
          : item.label}
      </span>
    </div>
  );
});
