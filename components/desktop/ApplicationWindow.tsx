"use client";

import React, { useEffect, useRef, useState } from "react";
import { Minus, Square, X, Copy } from "lucide-react";
import { DesktopIconArtwork } from "@/components/icons/DesktopIcons";
import { SpFolderWindow } from "./SpFolderWindow";
import { WordResumeViewer } from "./WordResumeViewer";
import { DesktopAppId, WindowState } from "./types";

interface ApplicationWindowProps {
  win: WindowState;
  isActive: boolean;
  onFocus: (id: string) => void;
  onMinimize: (id: string) => void;
  onToggleMaximize: (id: string) => void;
  onMaximize: (id: string) => void;
  onClose: (id: string) => void;
  onMove: (id: string, x: number, y: number) => void;
  onOpenApp: (appId: DesktopAppId) => void;
}

const calendarDateFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export const ApplicationWindow = React.memo(function ApplicationWindow({
  win,
  isActive,
  onFocus,
  onMinimize,
  onToggleMaximize,
  onMaximize,
  onClose,
  onMove,
  onOpenApp,
}: ApplicationWindowProps) {
  const [secondsLeft, setSecondsLeft] = useState<number>(win.maximized ? 0 : 5);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const cleanupDragRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupDragRef.current?.();
    };
  }, []);

  useEffect(() => {
    if (win.maximized || win.minimized || secondsLeft <= 0) return;

    const timer = setTimeout(() => {
      if (secondsLeft <= 1) {
        setSecondsLeft(0);
        onMaximize(win.id);
      } else {
        setSecondsLeft((s) => s - 1);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [secondsLeft, win.id, win.maximized, win.minimized, onMaximize]);

  const handleTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || win.maximized) return;
    if ((e.target as HTMLElement).closest("button")) return;
    onFocus(win.id);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };

    let rafId: number | null = null;
    let pendingPos: { x: number; y: number } | null = null;

    const flushMove = () => {
      rafId = null;
      if (!pendingPos) return;
      onMove(win.id, pendingPos.x, pendingPos.y);
      pendingPos = null;
    };

    const handleMove = (mv: PointerEvent) => {
      if (!dragRef.current) return;
      const dx = mv.clientX - dragRef.current.startX;
      const dy = mv.clientY - dragRef.current.startY;
      const nextX = Math.max(0, Math.min(window.innerWidth - 180, dragRef.current.origX + dx));
      const nextY = Math.max(0, Math.min(window.innerHeight - 100, dragRef.current.origY + dy));
      pendingPos = { x: nextX, y: nextY };
      if (rafId === null) {
        rafId = requestAnimationFrame(flushMove);
      }
    };

    const handleUp = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        flushMove();
      }
      dragRef.current = null;
      cleanupDragRef.current = null;
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };

    cleanupDragRef.current?.();
    cleanupDragRef.current = handleUp;
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
  };

  const style: React.CSSProperties = win.maximized
    ? {
        left: 0,
        top: 0,
        width: "100vw",
        height: "calc(100dvh - var(--taskbar-height))",
        zIndex: win.zIndex,
        display: win.minimized ? "none" : "flex",
      }
    : {
        left: `min(${win.x}px, calc(100vw - min(${win.width}px, calc(100vw - 16px)) - 8px))`,
        top: `min(${win.y}px, max(8px, calc(100dvh - var(--taskbar-height) - min(${win.height}px, calc(100dvh - var(--taskbar-height) - 16px)) - 8px)))`,
        width: `min(${win.width}px, calc(100vw - 16px))`,
        height: `min(${win.height}px, calc(100dvh - var(--taskbar-height) - 16px))`,
        zIndex: win.zIndex,
        display: win.minimized ? "none" : "flex",
      };

  return (
    <section
      aria-hidden={win.minimized}
      onMouseDown={() => onFocus(win.id)}
      onClick={(e) => e.stopPropagation()}
      style={style}
      className={`win11-window-animate fixed flex-col overflow-hidden bg-[#F7FAFE] text-[#17202B] border ${
        win.maximized
          ? "rounded-none border-transparent"
          : "rounded-[8px] border-slate-300/80 shadow-[0_18px_48px_rgba(0,20,64,0.28)]"
      } ${isActive ? "ring-1 ring-black/10" : "opacity-95"}`}
    >
      {/* Windows 11 Title bar */}
      <header
        onPointerDown={handleTitlePointerDown}
        onDoubleClick={() => {
          setSecondsLeft(0);
          onToggleMaximize(win.id);
        }}
        className="h-[36px] shrink-0 flex items-center justify-between pl-3 bg-[#EFF4FA] border-b border-slate-200/80 select-none touch-none"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <DesktopIconArtwork name={win.iconName} width={16} height={16} alt="" />
          <span className="text-[12.5px] font-normal truncate">{win.title}</span>
        </div>
        <div className="flex items-center h-full shrink-0">
          {!win.maximized && secondsLeft > 0 && (
            <span
              data-window-countdown={secondsLeft}
              title={`Full screen in ${secondsLeft}s`}
              className="inline-flex items-center justify-center min-w-[28px] h-[20px] px-1.5 mr-1 rounded-full bg-[#0067C0]/12 border border-[#0067C0]/25 text-[#0067C0] text-[11px] font-semibold tabular-nums"
            >
              {secondsLeft}s
            </span>
          )}
          <button
            type="button"
            aria-label="Minimize"
            onClick={() => onMinimize(win.id)}
            className="w-[40px] sm:w-[42px] h-full flex items-center justify-center hover:bg-black/[0.06] transition-colors"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label={win.maximized ? "Restore" : "Maximize"}
            onClick={() => {
              setSecondsLeft(0);
              onToggleMaximize(win.id);
            }}
            className="w-[40px] sm:w-[42px] h-full flex items-center justify-center hover:bg-black/[0.06] transition-colors"
          >
            {win.maximized ? (
              <Copy className="w-3 h-3" />
            ) : (
              <Square className="w-3 h-3" />
            )}
          </button>
          <button
            type="button"
            aria-label="Close"
            onClick={() => onClose(win.id)}
            className="w-[42px] sm:w-[44px] h-full flex items-center justify-center hover:bg-[#C42B1C] hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Window Content */}
      <div className="flex-1 min-h-0 overflow-auto bg-white">
        <AppWindowBody appId={win.appId} onOpenApp={onOpenApp} />
      </div>
    </section>
  );
});

const AppWindowBody = React.memo(function AppWindowBody({
  appId,
  onOpenApp,
}: {
  appId: DesktopAppId;
  onOpenApp: (id: DesktopAppId) => void;
}) {
  if (appId === "calculator") {
    return <CalculatorWidget />;
  }

  if (appId === "sp") {
    return <SpFolderWindow />;
  }

  if (appId === "chrome") {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2 px-3 py-2 bg-[#F1F3F4] border-b border-slate-200 text-[12px]">
          <span className="px-2 py-1 rounded-full bg-white border border-slate-200 flex-1 text-slate-600 truncate select-text">
            https://www.google.com
          </span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="text-3xl font-semibold tracking-tight mb-4">
            <span className="text-[#4285F4]">G</span>
            <span className="text-[#EA4335]">o</span>
            <span className="text-[#FBBC04]">o</span>
            <span className="text-[#4285F4]">g</span>
            <span className="text-[#34A853]">l</span>
            <span className="text-[#EA4335]">e</span>
          </div>
          <div className="w-full max-w-md h-10 rounded-full border border-slate-300 shadow-sm px-4 flex items-center text-[13px] text-slate-400">
            Search Google or type a URL
          </div>
        </div>
      </div>
    );
  }

  if (appId === "file-explorer" || appId === "this-pc" || appId === "documents") {
    const folderItems: { id: DesktopAppId; name: string; type: string; icon: string }[] = [
      { id: "word", name: "MD Khalid Resume.pdf", type: "Microsoft Word Document", icon: "word" },
      { id: "calculator", name: "Calculator", type: "Application", icon: "calculator" },
      { id: "photos", name: "Photos", type: "File folder", icon: "photos" },
      { id: "documents", name: "Documents", type: "File folder", icon: "documents" },
      { id: "sp", name: "SP", type: "Protected folder", icon: "sp-folder" },
    ];
    return (
      <div className="flex h-full text-[13px]">
        <aside className="hidden sm:block w-44 border-r border-slate-200 bg-[#F7F9FC] p-2.5 space-y-1 shrink-0">
          <div className="px-2 py-1 rounded bg-[#E6EFF9] text-[#0067C0] font-medium">
            {appId === "this-pc" ? "This PC" : "Documents"}
          </div>
          <div className="px-2 py-1 rounded hover:bg-slate-200/60">Desktop</div>
          <div className="px-2 py-1 rounded hover:bg-slate-200/60">Downloads</div>
          <div className="px-2 py-1 rounded hover:bg-slate-200/60">Pictures</div>
        </aside>
        <div className="flex-1 p-4 min-w-0">
          <div className="text-[12px] text-slate-500 mb-3">
            {appId === "this-pc"
              ? "Devices and drives — Local Disk (C:) 184 GB free of 476 GB"
              : "Desktop > Documents"}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {folderItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenApp(item.id)}
                className="flex items-center gap-3 p-2.5 rounded-[6px] border border-slate-200/70 hover:bg-[#EFF5FC] text-left transition-colors"
              >
                <DesktopIconArtwork name={item.icon} width={28} height={28} alt="" />
                <div className="min-w-0">
                  <div className="font-medium truncate">{item.name}</div>
                  <div className="text-[11px] text-slate-500 truncate">{item.type}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (appId === "word") {
    return <WordResumeViewer />;
  }

  if (appId === "informe-ventas") {
    return (
      <div className="flex flex-col h-full bg-[#F3F4F6]">
        <div className="px-4 py-2 bg-[#185ABD] text-white text-[12px] flex items-center justify-between">
          <span className="font-medium">Sales Report.docx — Saved</span>
          <span className="opacity-80">Microsoft Word</span>
        </div>
        <div className="flex-1 p-5 overflow-auto flex justify-center select-text">
          <div className="w-full max-w-lg bg-white shadow-sm border border-slate-200 p-6 space-y-3 text-[13px] leading-relaxed">
            <h2 className="text-lg font-semibold text-[#185ABD]">
              Sales Report — Q3 2026
            </h2>
            <p className="text-slate-600">
              Executive summary of commercial performance and regional target achievement during the Q3 period.
            </p>
            <div className="h-2.5 w-3/4 rounded bg-slate-100" />
            <div className="h-2.5 w-full rounded bg-slate-100" />
            <div className="h-2.5 w-5/6 rounded bg-slate-100" />
          </div>
        </div>
      </div>
    );
  }

  if (appId === "excel" || appId === "resultados-q3") {
    return (
      <div className="flex flex-col h-full">
        <div className="px-4 py-2 bg-[#107C41] text-white text-[12px] flex items-center justify-between">
          <span className="font-medium">Q3 Results.xlsx</span>
          <span className="opacity-80">Microsoft Excel</span>
        </div>
        <div className="p-4 overflow-auto select-text">
          <table className="w-full border-collapse text-[12.5px]">
            <thead>
              <tr className="bg-slate-100 text-left">
                <th className="border border-slate-300 px-3 py-1.5">Region</th>
                <th className="border border-slate-300 px-3 py-1.5">July</th>
                <th className="border border-slate-300 px-3 py-1.5">August</th>
                <th className="border border-slate-300 px-3 py-1.5">September</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5">North</td>
                <td className="border border-slate-200 px-3 py-1.5">$42,500</td>
                <td className="border border-slate-200 px-3 py-1.5">$48,100</td>
                <td className="border border-slate-200 px-3 py-1.5">$53,400</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5">Central</td>
                <td className="border border-slate-200 px-3 py-1.5">$61,200</td>
                <td className="border border-slate-200 px-3 py-1.5">$64,800</td>
                <td className="border border-slate-200 px-3 py-1.5">$72,900</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5">South</td>
                <td className="border border-slate-200 px-3 py-1.5">$35,900</td>
                <td className="border border-slate-200 px-3 py-1.5">$39,400</td>
                <td className="border border-slate-200 px-3 py-1.5">$44,200</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 flex flex-col items-center justify-center h-full text-center gap-3">
      <DesktopIconArtwork
        name={
          appId === "recycle-bin"
            ? "recycle-bin"
            : appId === "powerpoint"
            ? "powerpoint"
            : appId === "calendar"
            ? "calendar"
            : appId === "mail"
            ? "mail"
            : "photos"
        }
        width={52}
        height={52}
        alt=""
      />
      <div className="text-[15px] font-semibold">
        {appId === "recycle-bin" && "Recycle Bin"}
        {appId === "powerpoint" && "Microsoft PowerPoint"}
        {appId === "calendar" &&
          `Calendar — ${calendarDateFormatter.format(new Date())}`}
        {appId === "mail" && "Mail"}
        {appId === "photos" && "Photos"}
      </div>
      <p className="text-[13px] text-slate-500 max-w-sm">
        {appId === "recycle-bin"
          ? "This folder is empty."
          : "Application ready in Windows 11."}
      </p>
    </div>
  );
});

/** Safe arithmetic parser supporting +, -, *, / without eval or Function() */
function evaluateArithmetic(expr: string): number {
  const tokens = expr.match(/(\d+(?:\.\d+)?|\.\d+|[+\-*/])/g);
  if (!tokens || tokens.join("") !== expr) {
    throw new Error("Invalid expression");
  }

  let idx = 0;

  function parseFactor(): number {
    const token = tokens![idx];
    if (token === "+" || token === "-") {
      idx++;
      const val = parseFactor();
      return token === "-" ? -val : val;
    }
    if (token === undefined || /[*/]/.test(token)) {
      throw new Error("Unexpected operator");
    }
    idx++;
    const num = Number(token);
    if (!Number.isFinite(num)) throw new Error("Invalid number");
    return num;
  }

  function parseTerm(): number {
    let left = parseFactor();
    while (idx < tokens!.length && (tokens![idx] === "*" || tokens![idx] === "/")) {
      const op = tokens![idx++];
      const right = parseFactor();
      if (op === "*") left *= right;
      else {
        if (right === 0) throw new Error("Divide by zero");
        left /= right;
      }
    }
    return left;
  }

  let result = parseTerm();
  while (idx < tokens.length && (tokens[idx] === "+" || tokens[idx] === "-")) {
    const op = tokens[idx++];
    const right = parseTerm();
    result = op === "+" ? result + right : result - right;
  }

  if (idx !== tokens.length || !Number.isFinite(result)) {
    throw new Error("Invalid result");
  }
  return Math.round(result * 1e10) / 1e10;
}

function CalculatorWidget() {
  const [display, setDisplay] = useState("0");

  const press = (val: string) => {
    if (val === "C") {
      setDisplay("0");
      return;
    }
    if (val === "=") {
      try {
        const sanitized = display.replace(/[^0-9+\-*/.]/g, "");
        if (!sanitized) return;
        const result = evaluateArithmetic(sanitized);
        setDisplay(String(result));
      } catch {
        setDisplay("Error");
      }
      return;
    }
    setDisplay((prev) => {
      if (prev === "Error") return /[+\-*/]/.test(val) ? "0" : val;
      if (prev === "0" && !/[+\-*/.]/.test(val)) return val;
      return prev + val;
    });
  };

  const keys = ["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "C", "0", ".", "+"];

  return (
    <div className="p-2.5 sm:p-4 flex flex-col h-full min-h-0 overflow-y-auto bg-[#F3F6FA]">
      <div className="h-11 sm:h-14 shrink-0 px-3 flex items-center justify-end text-xl sm:text-2xl font-semibold bg-white rounded-[6px] border border-slate-200 mb-2 sm:mb-3 tabular-nums overflow-x-auto">
        {display}
      </div>
      <div className="grid grid-cols-4 gap-1.5 flex-1 min-h-0">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => press(k)}
            className="rounded-[5px] bg-white hover:bg-slate-100 border border-slate-200/80 text-[14px] sm:text-[15px] font-medium py-1.5 sm:py-2 transition-colors"
          >
            {k}
          </button>
        ))}
        <button
          type="button"
          onClick={() => press("=")}
          className="col-span-4 rounded-[5px] bg-[#0067C0] hover:bg-[#005AA8] text-white text-[15px] sm:text-[16px] font-semibold py-1.5 sm:py-2 transition-colors"
        >
          =
        </button>
      </div>
    </div>
  );
}
