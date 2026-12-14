"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { DesktopIconArtwork } from "@/components/icons/DesktopIcons";
import { DesktopAppId } from "./types";

interface SearchPanelProps {
  onOpenApp: (id: DesktopAppId) => void;
  onClose: () => void;
}

const SEARCHABLE_ITEMS: {
  id: DesktopAppId;
  label: string;
  category: string;
  icon: string;
}[] = [
  { id: "word", label: "MD Khalid Resume.pdf", category: "Word Document", icon: "word" },
  { id: "chrome", label: "Google Chrome", category: "App", icon: "chrome" },
  { id: "file-explorer", label: "File Explorer", category: "System", icon: "file-explorer" },
  { id: "calculator", label: "Calculator", category: "App", icon: "calculator" },
  { id: "photos", label: "Photos", category: "App", icon: "photos" },
  { id: "this-pc", label: "This PC", category: "System", icon: "this-pc" },
  { id: "documents", label: "Documents", category: "Folder", icon: "documents" },
  { id: "sp", label: "SP", category: "Protected Folder", icon: "sp-folder" },
  { id: "recycle-bin", label: "Recycle Bin", category: "System", icon: "recycle-bin" },
];

export function SearchPanel({ onOpenApp, onClose }: SearchPanelProps) {
  const [query, setQuery] = useState("");

  const results = SEARCHABLE_ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="win11-flyout-animate fixed bottom-[56px] sm:bottom-[62px] left-1/2 -translate-x-1/2 z-50 w-[min(560px,calc(100vw-16px))] max-h-[calc(100dvh-64px)] overflow-y-auto rounded-[10px] border border-white/60 bg-[#EEF5FC]/92 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,22,70,0.28)] p-4 sm:p-5 text-[#17202B]"
    >
      <div className="relative mb-4">
        <Search className="w-4 h-4 text-[#0067C0] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          autoFocus
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type here to search..."
          className="w-full h-10 pl-10 pr-4 rounded-full bg-white/90 border border-slate-300/80 border-b-2 border-b-[#0067C0] text-[13.5px] outline-none placeholder:text-slate-500"
        />
      </div>

      <div className="text-[12px] font-semibold text-slate-600 mb-2 px-1">
        {query ? "Best match" : "Recent"}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
        {results.slice(0, 8).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onOpenApp(item.id);
              onClose();
            }}
            className="flex items-center gap-3 p-2 rounded-[6px] hover:bg-white/75 transition-colors text-left cursor-default"
          >
            <DesktopIconArtwork name={item.icon} width={28} height={28} alt="" />
            <div className="min-w-0">
              <div className="text-[13px] font-medium truncate">{item.label}</div>
              <div className="text-[11px] text-slate-500 truncate">{item.category}</div>
            </div>
          </button>
        ))}
        {results.length === 0 && (
          <div className="col-span-2 py-6 text-center text-[13px] text-slate-500">
            No results found for &ldquo;{query}&rdquo;
          </div>
        )}
      </div>
    </div>
  );
}
