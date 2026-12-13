"use client";

import React from "react";
import { DesktopIconArtwork } from "@/components/icons/DesktopIcons";
import { StartButton } from "./StartButton";
import { SearchButton } from "./SearchButton";
import { SystemTray } from "./SystemTray";
import { DesktopAppId, WindowState } from "./types";

interface TaskbarProps {
  startOpen: boolean;
  searchOpen: boolean;
  windows: WindowState[];
  activeWindowId: string | null;
  onToggleStart: () => void;
  onToggleSearch: () => void;
  onOpenOrFocusApp: (appId: DesktopAppId) => void;
  onQuickAction: (panel: "tray" | "quick-settings" | "calendar") => void;
}

const PINNED_APPS: { id: DesktopAppId; label: string; iconName: string; size: number }[] = [
  { id: "file-explorer", label: "File Explorer", iconName: "file-explorer", size: 31 },
  { id: "chrome", label: "Google Chrome", iconName: "chrome", size: 29 },
  { id: "word", label: "Word", iconName: "word", size: 30 },
];

const PINNED_IDS = new Set<DesktopAppId>(PINNED_APPS.map((app) => app.id));

export const Taskbar = React.memo(function Taskbar({
  startOpen,
  searchOpen,
  windows,
  activeWindowId,
  onToggleStart,
  onToggleSearch,
  onOpenOrFocusApp,
  onQuickAction,
}: TaskbarProps) {
  const runningUnpinned = windows.filter((w) => !PINNED_IDS.has(w.appId));

  return (
    <footer
      className="win11-taskbar flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] relative"
      onClick={(e) => e.stopPropagation()}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      {/* Left spacer on md+ so centered taskbar icons never overlap SystemTray */}
      <div className="hidden md:block" aria-hidden="true" />

      {/* Centered application icons */}
      <nav
        aria-label="Taskbar"
        className="flex items-center justify-start md:justify-center gap-[2px] sm:gap-[7px] pl-1 sm:pl-2 md:pl-0 min-w-0 overflow-x-auto no-scrollbar"
      >
        <StartButton active={startOpen} onClick={onToggleStart} />
        <SearchButton active={searchOpen} onClick={onToggleSearch} />

        {PINNED_APPS.map((app) => {
          const matchingWindows = windows.filter((w) => w.appId === app.id);
          const isRunning = matchingWindows.length > 0;
          const isActive = matchingWindows.some(
            (w) => w.id === activeWindowId && !w.minimized
          );

          return (
            <button
              key={app.id}
              type="button"
              aria-label={app.label}
              title={app.label}
              onClick={() => onOpenOrFocusApp(app.id)}
              className={`taskbar-app-btn shrink-0 ${isRunning ? "is-running" : ""} ${
                isActive ? "is-active" : ""
              }`}
            >
              <DesktopIconArtwork
                name={app.iconName}
                width={app.size}
                height={app.size}
                alt=""
              />
            </button>
          );
        })}

        {runningUnpinned.map((win) => {
          const isActive = win.id === activeWindowId && !win.minimized;
          return (
            <button
              key={win.id}
              type="button"
              aria-label={win.title}
              title={win.title}
              onClick={() => onOpenOrFocusApp(win.appId)}
              className={`taskbar-app-btn shrink-0 is-running ${
                isActive ? "is-active" : ""
              }`}
            >
              <DesktopIconArtwork
                name={win.iconName}
                width={28}
                height={28}
                alt=""
              />
            </button>
          );
        })}
      </nav>

      {/* Right system tray */}
      <div className="flex items-center justify-end shrink-0 h-full">
        <SystemTray onQuickAction={onQuickAction} />
      </div>
    </footer>
  );
});
