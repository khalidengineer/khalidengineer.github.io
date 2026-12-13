"use client";

import React from "react";
import { TaskbarSearchIcon } from "@/components/icons/SystemIcons";

interface SearchButtonProps {
  active: boolean;
  onClick: () => void;
}

export function SearchButton({ active, onClick }: SearchButtonProps) {
  return (
    <button
      type="button"
      aria-label="Search"
      title="Search"
      onClick={onClick}
      className={`taskbar-app-btn ${active ? "is-active" : ""}`}
    >
      <TaskbarSearchIcon size={25} />
    </button>
  );
}
