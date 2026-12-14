"use client";

import React from "react";

interface DesktopIconArtworkProps {
  name: string;
  width: number;
  height: number;
  alt?: string;
}

const ICON_PATH_MAP: Record<string, string> = {
  "recycle-bin": "/icons/recycle-bin.svg",
  "this-pc": "/icons/this-pc.svg",
  documents: "/icons/documents.svg",
  photos: "/icons/photos.svg",
  word: "/icons/word.svg",
  excel: "/icons/excel.svg",
  powerpoint: "/icons/powerpoint.svg",
  chrome: "/icons/chrome.svg",
  calculator: "/icons/calculator.svg",
  calendar: "/icons/calendar.svg",
  mail: "/icons/mail.svg",
  document: "/icons/document.svg",
  spreadsheet: "/icons/spreadsheet.svg",
  "windows-start": "/icons/windows-start.svg",
  "file-explorer": "/icons/file-explorer.svg",
  "sp-folder": "/icons/sp-folder.svg",
};

export function DesktopIconArtwork({
  name,
  width,
  height,
  alt = "",
}: DesktopIconArtworkProps) {
  const src = ICON_PATH_MAP[name] ?? "/icons/document.svg";

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="eager"
      decoding="async"
      draggable={false}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        objectFit: "contain",
        pointerEvents: "none",
        userSelect: "none",
      }}
    />
  );
}
