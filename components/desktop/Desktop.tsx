"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { DesktopIcon } from "./DesktopIcon";
import { Taskbar } from "./Taskbar";
import {
  ContextMenuState,
  DesktopAppId,
  DesktopIconItem,
  WindowState,
} from "./types";

const DesktopContextMenu = dynamic(
  () => import("./DesktopContextMenu").then((m) => m.DesktopContextMenu),
  { ssr: false }
);
const StartMenu = dynamic(
  () => import("./StartMenu").then((m) => m.StartMenu),
  { ssr: false }
);
const SearchPanel = dynamic(
  () => import("./SearchPanel").then((m) => m.SearchPanel),
  { ssr: false }
);
const ApplicationWindow = dynamic(
  () => import("./ApplicationWindow").then((m) => m.ApplicationWindow),
  { ssr: false }
);

const INITIAL_DESKTOP_ICONS: DesktopIconItem[] = [
  // Column 1 (center X = 63px -> left = 17px for 92px tile)
  {
    id: "this-pc",
    label: "This PC",
    iconName: "this-pc",
    x: 17,
    y: 15,
    iconWidth: 54,
    iconHeight: 53,
    labelGap: 6,
  },
  {
    id: "recycle-bin",
    label: "Recycle Bin",
    iconName: "recycle-bin",
    x: 17,
    y: 121,
    iconWidth: 54,
    iconHeight: 54,
    labelGap: 6,
  },
  {
    id: "word",
    label: "Word",
    iconName: "word",
    x: 17,
    y: 221,
    iconWidth: 56,
    iconHeight: 56,
    labelGap: 4,
  },

  // Column 2 (center X = 175px -> left = 129px for 92px tile)
  {
    id: "photos",
    label: "Photos",
    iconName: "photos",
    x: 129,
    y: 16,
    iconWidth: 54,
    iconHeight: 52,
    labelGap: 6,
  },
  {
    id: "chrome",
    label: "Chrome",
    iconName: "chrome",
    x: 129,
    y: 121,
    iconWidth: 56,
    iconHeight: 56,
    labelGap: 4,
  },
  {
    id: "calculator",
    label: "Calculator",
    iconName: "calculator",
    x: 129,
    y: 221,
    iconWidth: 54,
    iconHeight: 56,
    labelGap: 4,
  },
  {
    id: "sp",
    label: "SP",
    iconName: "sp-folder",
    x: 129,
    y: 322,
    iconWidth: 58,
    iconHeight: 52,
    labelGap: 6,
  },
];

const APP_META: Record<
  DesktopAppId,
  { title: string; iconName: string; width: number; height: number }
> = {
  "recycle-bin": { title: "Recycle Bin", iconName: "recycle-bin", width: 640, height: 420 },
  "this-pc": { title: "This PC", iconName: "this-pc", width: 720, height: 460 },
  documents: { title: "Documents", iconName: "documents", width: 720, height: 460 },
  "file-explorer": { title: "File Explorer", iconName: "file-explorer", width: 740, height: 480 },
  photos: { title: "Photos", iconName: "photos", width: 660, height: 440 },
  word: { title: "MD Khalid Resume.pdf - Word", iconName: "word", width: 820, height: 560 },
  excel: { title: "Excel", iconName: "excel", width: 720, height: 480 },
  powerpoint: { title: "PowerPoint", iconName: "powerpoint", width: 720, height: 480 },
  chrome: { title: "Google Chrome", iconName: "chrome", width: 780, height: 520 },
  calculator: { title: "Calculator", iconName: "calculator", width: 340, height: 440 },
  calendar: { title: "Calendar", iconName: "calendar", width: 640, height: 440 },
  mail: { title: "Mail", iconName: "mail", width: 680, height: 460 },
  "informe-ventas": { title: "Sales Report.docx - Word", iconName: "document", width: 720, height: 500 },
  "resultados-q3": { title: "Q3 Results.xlsx - Excel", iconName: "spreadsheet", width: 720, height: 480 },
  sp: { title: "SP", iconName: "sp-folder", width: 640, height: 460 },
};

export function Desktop() {
  const [icons, setIcons] = useState<DesktopIconItem[]>(INITIAL_DESKTOP_ICONS);
  const [selectedIds, setSelectedIds] = useState<DesktopAppId[]>([]);
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const [startOpen, setStartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [refreshFlash, setRefreshFlash] = useState(false);

  const nextZRef = useRef(20);
  const windowSeqRef = useRef(1);
  const refreshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const windowsRef = useRef<WindowState[]>(windows);
  const activeWindowIdRef = useRef<string | null>(activeWindowId);

  useEffect(() => {
    windowsRef.current = windows;
  }, [windows]);

  useEffect(() => {
    activeWindowIdRef.current = activeWindowId;
  }, [activeWindowId]);

  // Prewarm lazy overlay & window chunks after initial paint so interactions feel instant
  useEffect(() => {
    const preload = () => {
      void import("./StartMenu");
      void import("./SearchPanel");
      void import("./ApplicationWindow");
      void import("./DesktopContextMenu");
    };
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const id = window.requestIdleCallback(preload, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(preload, 250);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current) clearTimeout(refreshTimerRef.current);
    };
  }, []);

  const closeOverlays = useCallback(() => {
    setContextMenu(null);
    setStartOpen(false);
    setSearchOpen(false);
  }, []);

  useEffect(() => {
    if (!startOpen && !searchOpen && !contextMenu) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeOverlays();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [startOpen, searchOpen, contextMenu, closeOverlays]);

  const handleSelectIcon = useCallback((id: DesktopAppId, additive?: boolean) => {
    setContextMenu(null);
    setStartOpen(false);
    setSearchOpen(false);
    setSelectedIds((prev) => {
      if (additive) {
        return prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      }
      return [id];
    });
  }, []);

  const handleMoveIcon = useCallback((id: DesktopAppId, x: number, y: number) => {
    setIcons((prev) =>
      prev.map((icon) => (icon.id === id ? { ...icon, x, y } : icon))
    );
  }, []);

  const handleIconContextMenu = useCallback(
    (e: React.MouseEvent, id: DesktopAppId) => {
      setStartOpen(false);
      setSearchOpen(false);
      setContextMenu({
        x: e.clientX,
        y: e.clientY,
        targetIconId: id,
      });
    },
    []
  );

  const handleOpenApp = useCallback(
    (appId: DesktopAppId) => {
      closeOverlays();
      const existing = windowsRef.current.find((w) => w.appId === appId);
      const z = nextZRef.current++;
      if (existing) {
        setWindows((prev) =>
          prev.map((w) =>
            w.id === existing.id
              ? { ...w, minimized: false, zIndex: z }
              : w
          )
        );
        setActiveWindowId(existing.id);
        return;
      }

      const meta = APP_META[appId];
      const offset = (windowsRef.current.length % 5) * 24;
      const id = `${appId}-${windowSeqRef.current++}`;
      setWindows((prev) => [
        ...prev,
        {
          id,
          appId,
          title: meta.title,
          iconName: meta.iconName,
          x: 240 + offset,
          y: 48 + offset,
          width: meta.width,
          height: meta.height,
          minimized: false,
          maximized: false,
          zIndex: z,
        },
      ]);
      setActiveWindowId(id);
    },
    [closeOverlays]
  );

  const handleTaskbarAppClick = useCallback(
    (appId: DesktopAppId) => {
      closeOverlays();
      const existing = windowsRef.current.find((w) => w.appId === appId);
      if (!existing) {
        handleOpenApp(appId);
        return;
      }
      if (existing.id === activeWindowIdRef.current && !existing.minimized) {
        setWindows((prev) =>
          prev.map((w) => (w.id === existing.id ? { ...w, minimized: true } : w))
        );
        setActiveWindowId(null);
      } else {
        const z = nextZRef.current++;
        setWindows((prev) =>
          prev.map((w) =>
            w.id === existing.id ? { ...w, minimized: false, zIndex: z } : w
          )
        );
        setActiveWindowId(existing.id);
      }
    },
    [closeOverlays, handleOpenApp]
  );

  const handleFocusWindow = useCallback((id: string) => {
    const z = nextZRef.current++;
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: z } : w))
    );
    setActiveWindowId(id);
  }, []);

  const handleMinimizeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
    setActiveWindowId((cur) => (cur === id ? null : cur));
  }, []);

  const handleToggleMaximizeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w))
    );
  }, []);

  const handleMaximizeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, maximized: true } : w))
    );
  }, []);

  const handleCloseWindow = useCallback((id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
    setActiveWindowId((cur) => (cur === id ? null : cur));
  }, []);

  const handleMoveWindow = useCallback((id: string, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, x, y } : w))
    );
  }, []);

  const handleRefresh = useCallback(() => {
    if (refreshTimerRef.current) clearTimeout(refreshTimerRef.current);
    setRefreshFlash(true);
    refreshTimerRef.current = setTimeout(() => {
      setRefreshFlash(false);
      refreshTimerRef.current = null;
    }, 120);
  }, []);

  const handleToggleStart = useCallback(() => {
    setContextMenu(null);
    setSearchOpen(false);
    setStartOpen((prev) => !prev);
  }, []);

  const handleToggleSearch = useCallback(() => {
    setContextMenu(null);
    setStartOpen(false);
    setSearchOpen((prev) => !prev);
  }, []);

  const handleQuickAction = useCallback(
    (panel: "tray" | "quick-settings" | "calendar") => {
      if (panel === "calendar") {
        handleOpenApp("calendar");
      }
    },
    [handleOpenApp]
  );

  const handleResetPositions = useCallback(() => {
    setIcons(INITIAL_DESKTOP_ICONS);
  }, []);

  return (
    <main
      className="relative w-screen h-dvh overflow-hidden select-none"
      style={{
        background:
          "radial-gradient(circle at 22% 18%, #88CBF2 0%, #64B1EB 48%, #3B92E6 100%)",
      }}
      onClick={() => {
        setSelectedIds([]);
        closeOverlays();
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        setSelectedIds([]);
        setStartOpen(false);
        setSearchOpen(false);
        setContextMenu({
          x: e.clientX,
          y: e.clientY,
          targetIconId: null,
        });
      }}
    >
      {/* Preloaded WebP wallpaper for instant LCP */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/wallpaper/windows-11-bloom.webp"
        alt=""
        fetchPriority="high"
        decoding="sync"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
      />

      {/* Desktop Icon Canvas */}
      <div
        className={`desktop-icons-canvas is-responsive-grid transition-opacity duration-100 ${
          refreshFlash ? "opacity-80" : "opacity-100"
        }`}
      >
        {icons.map((item) => (
          <DesktopIcon
            key={item.id}
            item={item}
            selected={selectedIds.includes(item.id)}
            onSelect={handleSelectIcon}
            onOpen={handleOpenApp}
            onMove={handleMoveIcon}
            onContextMenu={handleIconContextMenu}
          />
        ))}
      </div>

      {/* Application Windows (none open initially) */}
      {windows.map((win) => (
        <ApplicationWindow
          key={win.id}
          win={win}
          isActive={win.id === activeWindowId}
          onFocus={handleFocusWindow}
          onMinimize={handleMinimizeWindow}
          onToggleMaximize={handleToggleMaximizeWindow}
          onMaximize={handleMaximizeWindow}
          onClose={handleCloseWindow}
          onMove={handleMoveWindow}
          onOpenApp={handleOpenApp}
        />
      ))}

      {/* Start Menu & Search Flyouts */}
      {startOpen && (
        <StartMenu
          onOpenApp={handleOpenApp}
          onClose={closeOverlays}
        />
      )}
      {searchOpen && (
        <SearchPanel
          onOpenApp={handleOpenApp}
          onClose={closeOverlays}
        />
      )}

      {/* Context Menu */}
      {contextMenu && (
        <DesktopContextMenu
          menu={contextMenu}
          onClose={closeOverlays}
          onRefresh={handleRefresh}
          onOpenIcon={handleOpenApp}
          onResetPositions={handleResetPositions}
        />
      )}

      {/* Windows 11 Taskbar */}
      <Taskbar
        startOpen={startOpen}
        searchOpen={searchOpen}
        windows={windows}
        activeWindowId={activeWindowId}
        onToggleStart={handleToggleStart}
        onToggleSearch={handleToggleSearch}
        onOpenOrFocusApp={handleTaskbarAppClick}
        onQuickAction={handleQuickAction}
      />
    </main>
  );
}
