import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { toast } from "@/hooks/use-toast"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Copies a string to the clipboard. Provides a fallback for non-secure contexts.
 * @param text The text to copy to the clipboard.
 */
export async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard!",
    });
  } catch (error) {
    console.warn("Clipboard API not available. Using fallback.", error);
    // Fallback for non-secure origins or if the API fails
    toast({
      title: "Failed to copy automatically",
      description: `Please copy this text manually: ${text}`,
      duration: 5000,
    });
  }
}
