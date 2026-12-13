"use client";

import React from "react";

interface IconProps {
  className?: string;
  size?: number;
}

/** Taskbar magnifying glass matching the reference screenshot (handle down-right) */
export function TaskbarSearchIcon({ size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="10.5"
        cy="10.5"
        r="6.4"
        stroke="#17202B"
        strokeWidth="1.9"
      />
      <path
        d="M15.4 15.4L20.5 20.5"
        stroke="#17202B"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** System tray upward caret icon */
export function TrayCaretIcon({ size = 15 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 10.2L8 5.8L12.5 10.2"
        stroke="#17202B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** System tray Wi-Fi signal icon */
export function TrayWifiIcon({ size = 19 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.6 7.5C6.8 3.9 13.2 3.9 17.4 7.5"
        stroke="#17202B"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <path
        d="M5.3 10.4C7.9 8.1 12.1 8.1 14.7 10.4"
        stroke="#17202B"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <path
        d="M7.9 13.2C9.1 12.1 10.9 12.1 12.1 13.2"
        stroke="#17202B"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <circle cx="10" cy="15.8" r="1.25" fill="#17202B" />
    </svg>
  );
}

/** System tray Volume speaker icon */
export function TrayVolumeIcon({ size = 19 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.2 7.8H6.1L10.3 4.3V15.7L6.1 12.2H3.2C2.8 12.2 2.5 11.9 2.5 11.5V8.5C2.5 8.1 2.8 7.8 3.2 7.8Z"
        fill="#17202B"
      />
      <path
        d="M12.7 7.4C13.6 8.3 14.1 9.1 14.1 10C14.1 10.9 13.6 11.7 12.7 12.6"
        stroke="#17202B"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M14.9 5.6C16.3 6.9 17.1 8.4 17.1 10C17.1 11.6 16.3 13.1 14.9 14.4"
        stroke="#17202B"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** System tray Battery icon matching reference solid dark fill */
export function TrayBatteryIcon({ size = 21 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 20"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="4.8"
        width="17.5"
        height="10.4"
        rx="2"
        stroke="#17202B"
        strokeWidth="1.5"
      />
      <rect x="4.2" y="7" width="13.1" height="6" rx="0.8" fill="#17202B" />
      <path
        d="M20.2 8.1H21.2C21.6 8.1 22 8.5 22 8.9V11.1C22 11.5 21.6 11.9 21.2 11.9H20.2V8.1Z"
        fill="#17202B"
      />
    </svg>
  );
}
