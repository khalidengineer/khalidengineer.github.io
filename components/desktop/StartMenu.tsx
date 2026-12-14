"use client";

import React, { useState } from "react";
import { Search, Power, ChevronRight } from "lucide-react";
import { DesktopIconArtwork } from "@/components/icons/DesktopIcons";
import { DesktopAppId } from "./types";

interface StartMenuProps {
  onOpenApp: (id: DesktopAppId) => void;
  onClose: () => void;
}

const PINNED_ITEMS: { id: DesktopAppId; label: string; icon: string }[] = [
  { id: "word", label: "Word", icon: "word" },
  { id: "chrome", label: "Chrome", icon: "chrome" },
  { id: "photos", label: "Photos", icon: "photos" },
  { id: "calculator", label: "Calculator", icon: "calculator" },
  { id: "file-explorer", label: "Explorer", icon: "file-explorer" },
  { id: "documents", label: "Documents", icon: "documents" },
  { id: "this-pc", label: "This PC", icon: "this-pc" },
  { id: "sp", label: "SP", icon: "sp-folder" },
  { id: "recycle-bin", label: "Recycle Bin", icon: "recycle-bin" },
];

const RECOMMENDED_ITEMS: {
  id: DesktopAppId;
  title: string;
  subtitle: string;
  icon: string;
}[] = [
  {
    id: "word",
    title: "MD Khalid Resume.pdf",
    subtitle: "Recently opened",
    icon: "word",
  },
  {
    id: "documents",
    title: "Documents",
    subtitle: "Frequent folder",
    icon: "documents",
  },
  {
    id: "chrome",
    title: "Google Chrome",
    subtitle: "Browser",
    icon: "chrome",
  },
  {
    id: "calculator",
    title: "Calculator",
    subtitle: "Utility",
    icon: "calculator",
  },
];

export function StartMenu({ onOpenApp, onClose }: StartMenuProps) {
  const [query, setQuery] = useState("");

  const filteredPinned = PINNED_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="win11-flyout-animate fixed bottom-[56px] sm:bottom-[62px] left-1/2 -translate-x-1/2 z-50 w-[min(560px,calc(100vw-16px))] max-h-[calc(100dvh-64px)] overflow-y-auto rounded-[10px] border border-white/60 bg-[#EEF5FC]/92 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,22,70,0.28)] text-[#17202B]"
    >
      <div className="p-4 sm:p-6">
        {/* Search bar inside Start */}
        <div className="relative mb-5">
          <Search className="w-4 h-4 text-[#0067C0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for apps, settings, and documents"
            className="w-full h-9 pl-10 pr-4 rounded-full bg-white/85 border border-slate-300/80 border-b-2 border-b-[#0067C0] text-[13px] outline-none placeholder:text-slate-500"
          />
        </div>

        {/* Pinned apps */}
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-[13px] font-semibold">Pinned</span>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[5px] bg-white/75 border border-slate-200/80 text-[12px] hover:bg-white transition-colors"
          >
            All apps
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5 mb-6">
          {filteredPinned.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => {
                onOpenApp(app.id);
                onClose();
              }}
              className="flex flex-col items-center justify-center p-2.5 rounded-[6px] hover:bg-white/70 transition-colors cursor-default"
            >
              <DesktopIconArtwork name={app.icon} width={32} height={32} alt="" />
              <span className="mt-1.5 text-[11.5px] leading-tight text-center line-clamp-1">
                {app.label}
              </span>
            </button>
          ))}
          {filteredPinned.length === 0 && (
            <div className="col-span-4 sm:col-span-6 py-4 text-center text-[12.5px] text-slate-500">
              No matching apps for &ldquo;{query}&rdquo;
            </div>
          )}
        </div>

        {/* Recommended */}
        <div className="flex items-center justify-between mb-2.5 px-1">
          <span className="text-[13px] font-semibold">Recommended</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {RECOMMENDED_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onOpenApp(item.id);
                onClose();
              }}
              className="flex items-center gap-3 p-2 rounded-[6px] hover:bg-white/70 transition-colors text-left cursor-default"
            >
              <DesktopIconArtwork name={item.icon} width={28} height={28} alt="" />
              <div className="min-w-0">
                <div className="text-[12.5px] font-medium truncate">
                  {item.title}
                </div>
                <div className="text-[11px] text-slate-500">{item.subtitle}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Footer bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-[#E3EDF7]/85 border-t border-slate-300/50 rounded-b-[10px]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-[#0067C0] text-white flex items-center justify-center text-[12px] font-semibold">
            U
          </div>
          <span className="text-[12.5px] font-medium">User</span>
        </div>
        <button
          type="button"
          title="Power"
          onClick={onClose}
          className="p-2 rounded-[6px] hover:bg-white/70 transition-colors"
        >
          <Power className="w-4 h-4 text-[#17202B]" />
        </button>
      </div>
    </div>
  );
}
