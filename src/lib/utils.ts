import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, parseISO } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date, fmt = "MMM dd, yyyy") {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, fmt);
}

export function formatDateTime(date: string | Date) {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "MMM dd, yyyy 'at' hh:mm a");
}

export function encryptKey(passkey: string) {
  return btoa(passkey);
}

export function decryptKey(key: string) {
  return atob(key);
}

export function parseStringify<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

export function convertFileToUrl(file: File) {
  return URL.createObjectURL(file);
}

export function getStatusColor(status: string) {
  switch (status) {
    case "scheduled":
      return "bg-green-600";
    case "pending":
      return "bg-yellow-600";
    case "cancelled":
      return "bg-red-600";
    default:
      return "bg-gray-600";
  }
}

export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, "")
    .replace(/javascript:/gi, "")
    .trim();
}
