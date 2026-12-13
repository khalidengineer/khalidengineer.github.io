"use client";

import React from "react";
import { DesktopIconArtwork } from "@/components/icons/DesktopIcons";

interface StartButtonProps {
  active: boolean;
  onClick: () => void;
}

export function StartButton({ active, onClick }: StartButtonProps) {
  return (
    <button
      type="button"
      aria-label="Start"
      title="Start"
      onClick={onClick}
      className={`taskbar-app-btn ${active ? "is-active" : ""}`}
    >
      <DesktopIconArtwork name="windows-start" width={28} height={28} alt="" />
    </button>
  );
}
