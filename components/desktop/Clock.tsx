"use client";

import React, { useSyncExternalStore } from "react";

interface ClockProps {
  onClick?: () => void;
}

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

function getIndiaSnapshot(): string {
  const now = new Date();
  return `${timeFormatter.format(now)}|${dateFormatter.format(now)}`;
}

function subscribeToClock(callback: () => void): () => void {
  const interval = setInterval(callback, 1000);
  return () => clearInterval(interval);
}

function getServerSnapshot(): string {
  return "";
}

export function Clock({ onClick }: ClockProps) {
  const snapshot = useSyncExternalStore(
    subscribeToClock,
    getIndiaSnapshot,
    getServerSnapshot
  );

  const [timeStr, dateStr] = snapshot ? snapshot.split("|") : ["\u00A0", "\u00A0"];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={snapshot ? `Time ${timeStr}, date ${dateStr}` : "Date and time"}
      title="India Standard Time (IST)"
      className="flex flex-col items-center justify-center rounded-[5px] px-1 sm:px-2 py-1 hover:bg-white/55 transition-colors cursor-default text-[10.5px] sm:text-[13px] leading-[12.5px] sm:leading-[15px]"
      style={{
        color: "#17202B",
        fontWeight: 400,
        letterSpacing: "0.01em",
      }}
    >
      <span className="tabular-nums whitespace-nowrap">{timeStr}</span>
      <span className="tabular-nums whitespace-nowrap">{dateStr}</span>
    </button>
  );
}
