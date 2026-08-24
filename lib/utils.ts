import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function transformDriveLink(url?: string) {
  if (!url) return url;
  try {
    const fileIdMatch = url.match(/(?:file\/d\/|id=)([a-zA-Z0-9_-]{10,})/);
    if (fileIdMatch && fileIdMatch[1]) {
      return `https://drive.google.com/uc?export=download&id=${fileIdMatch[1]}`;
    }
  } catch (e) {
    // fall through
  }
  return url;
}