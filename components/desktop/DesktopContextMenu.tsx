"use client";

import React from "react";
import {
  LayoutGrid,
  ArrowUpDown,
  RefreshCw,
  FolderPlus,
  Monitor,
  Palette,
  FolderOpen,
  Trash2,
  FileText,
  Sparkles,
} from "lucide-react";
import { DesktopAppId, ContextMenuState } from "./types";

interface DesktopContextMenuProps {
  menu: ContextMenuState;
  onClose: () => void;
  onRefresh: () => void;
  onOpenIcon: (id: DesktopAppId) => void;
  onResetPositions: () => void;
}

export function DesktopContextMenu({
  menu,
  onClose,
  onRefresh,
  onOpenIcon,
  onResetPositions,
}: DesktopContextMenuProps) {
  const menuWidth = 236;
  const menuHeight = menu.targetIconId ? 200 : 270;
  const left =
    typeof window !== "undefined"
      ? Math.min(menu.x, window.innerWidth - menuWidth - 8)
      : menu.x;
  const top =
    typeof window !== "undefined"
      ? Math.min(menu.y, window.innerHeight - menuHeight - 60)
      : menu.y;

  return (
    <div
      role="menu"
      onClick={(e) => e.stopPropagation()}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      className="fixed z-50 w-[236px] max-h-[calc(100dvh-68px)] overflow-y-auto rounded-[8px] border border-white/60 bg-[#F4F8FC]/92 backdrop-blur-xl shadow-[0_12px_32px_rgba(0,18,56,0.22)] py-1.5 text-[13px] text-[#17202B]"
      style={{ left: `${Math.max(8, left)}px`, top: `${Math.max(8, top)}px` }}
    >
      {menu.targetIconId ? (
        <>
          <MenuItem
            icon={<FolderOpen className="w-4 h-4 text-[#0067C0]" />}
            label="Open"
            bold
            onClick={() => {
              onOpenIcon(menu.targetIconId!);
              onClose();
            }}
          />
          <MenuItem
            icon={<FileText className="w-4 h-4 text-[#475569]" />}
            label="Properties"
            onClick={() => {
              onOpenIcon(menu.targetIconId!);
              onClose();
            }}
          />
          <div className="my-1 h-px bg-slate-300/60 mx-2" />
          <MenuItem
            icon={<Trash2 className="w-4 h-4 text-[#475569]" />}
            label="Delete"
            disabled
            onClick={onClose}
          />
          <MenuItem
            icon={<Sparkles className="w-4 h-4 text-[#475569]" />}
            label="Reset position"
            onClick={() => {
              onResetPositions();
              onClose();
            }}
          />
        </>
      ) : (
        <>
          <MenuItem
            icon={<LayoutGrid className="w-4 h-4 text-[#475569]" />}
            label="View"
            hasArrow
            onClick={onClose}
          />
          <MenuItem
            icon={<ArrowUpDown className="w-4 h-4 text-[#475569]" />}
            label="Sort by"
            hasArrow
            onClick={onResetPositions}
          />
          <MenuItem
            icon={<RefreshCw className="w-4 h-4 text-[#475569]" />}
            label="Refresh"
            onClick={() => {
              onRefresh();
              onClose();
            }}
          />
          <div className="my-1 h-px bg-slate-300/60 mx-2" />
          <MenuItem
            icon={<FolderPlus className="w-4 h-4 text-[#475569]" />}
            label="New"
            hasArrow
            onClick={() => {
              onOpenIcon("documents");
              onClose();
            }}
          />
          <div className="my-1 h-px bg-slate-300/60 mx-2" />
          <MenuItem
            icon={<Monitor className="w-4 h-4 text-[#475569]" />}
            label="Display settings"
            onClick={() => {
              onOpenIcon("this-pc");
              onClose();
            }}
          />
          <MenuItem
            icon={<Palette className="w-4 h-4 text-[#475569]" />}
            label="Personalize"
            onClick={() => {
              onOpenIcon("photos");
              onClose();
            }}
          />
          <div className="my-1 h-px bg-slate-300/60 mx-2" />
          <MenuItem
            icon={<Sparkles className="w-4 h-4 text-[#0067C0]" />}
            label="Reset icons"
            onClick={() => {
              onResetPositions();
              onClose();
            }}
          />
        </>
      )}
    </div>
  );
}

function MenuItem({
  icon,
  label,
  bold,
  hasArrow,
  disabled,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  bold?: boolean;
  hasArrow?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`w-[calc(100%-8px)] mx-1 px-2.5 py-1.5 rounded-[5px] flex items-center justify-between text-left transition-colors ${
        disabled
          ? "opacity-45 cursor-not-allowed"
          : "hover:bg-black/[0.06] cursor-default"
      }`}
    >
      <span className="flex items-center gap-2.5">
        {icon}
        <span className={bold ? "font-semibold" : "font-normal"}>{label}</span>
      </span>
      {hasArrow && <span className="text-[11px] text-slate-500">›</span>}
    </button>
  );
}
