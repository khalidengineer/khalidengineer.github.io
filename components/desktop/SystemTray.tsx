"use client";

import React from "react";
import {
  TrayCaretIcon,
  TrayWifiIcon,
  TrayVolumeIcon,
  TrayBatteryIcon,
} from "@/components/icons/SystemIcons";
import { Clock } from "./Clock";

interface SystemTrayProps {
  onQuickAction?: (panel: "tray" | "quick-settings" | "calendar") => void;
}

export function SystemTray({ onQuickAction }: SystemTrayProps) {
  return (
    <div className="flex items-center h-full pr-[6px] sm:pr-[16px]">
      {/* Hidden icons caret */}
      <button
        type="button"
        aria-label="Show hidden icons"
        title="Show hidden icons"
        onClick={() => onQuickAction?.("tray")}
        className="hidden sm:inline-flex items-center justify-center w-[28px] h-[36px] rounded-[5px] hover:bg-white/55 transition-colors cursor-default"
      >
        <TrayCaretIcon size={15} />
      </button>

      {/* Wi-Fi + Volume + Battery group */}
      <button
        type="button"
        aria-label="Quick Settings: Network, Volume and Battery"
        title="Network, Speakers and Battery"
        onClick={() => onQuickAction?.("quick-settings")}
        className="flex items-center gap-[9px] sm:gap-[11px] px-[4px] sm:px-[8px] h-[36px] rounded-[5px] hover:bg-white/55 transition-colors cursor-default"
      >
        <TrayWifiIcon size={18} />
        <span className="hidden sm:inline-flex">
          <TrayVolumeIcon size={19} />
        </span>
        <span className="hidden sm:inline-flex">
          <TrayBatteryIcon size={21} />
        </span>
      </button>

      {/* Clock & Date */}
      <div className="ml-[2px] sm:ml-[6px]">
        <Clock onClick={() => onQuickAction?.("calendar")} />
      </div>
    </div>
  );
}
