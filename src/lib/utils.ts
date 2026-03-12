import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatArabicDate(date: Date): string {
  return date.toLocaleDateString("ar-SA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatArabicDateShort(date: Date): string {
  return date.toLocaleDateString("ar-SA", {
    month: "short",
    day: "numeric",
  });
}

export function getIslamicDate(date: Date): string {
  try {
    return date.toLocaleDateString("ar-SA-u-ca-islamic", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return date.toLocaleDateString("ar-SA");
  }
}
