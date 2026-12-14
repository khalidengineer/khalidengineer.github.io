export type DesktopAppId =
  | "recycle-bin"
  | "this-pc"
  | "documents"
  | "photos"
  | "word"
  | "excel"
  | "powerpoint"
  | "chrome"
  | "calculator"
  | "calendar"
  | "mail"
  | "informe-ventas"
  | "resultados-q3"
  | "file-explorer"
  | "sp";

export interface DesktopIconItem {
  id: DesktopAppId;
  label: string;
  labelLines?: string[];
  iconName: string;
  x: number; // left px at 1199x675
  y: number; // top px at 1199x675
  iconWidth: number;
  iconHeight: number;
  labelGap: number;
}

export interface WindowState {
  id: string;
  appId: DesktopAppId;
  title: string;
  iconName: string;
  x: number;
  y: number;
  width: number;
  height: number;
  minimized: boolean;
  maximized: boolean;
  zIndex: number;
}

export interface ContextMenuState {
  x: number;
  y: number;
  targetIconId: DesktopAppId | null;
}
