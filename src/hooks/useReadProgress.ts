import { useCallback, useEffect, useState } from "react";
import type { BirthdayLetter } from "../content/birthday-content";

const STORAGE_KEY = "summer-of-you-turned-pretty:read-letter-ids:v1";

function loadReadIds(validIds: Set<string>): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Keep only known letter ids, once each — reopening never inflates progress.
    return [...new Set(parsed.filter((id): id is string => typeof id === "string" && validIds.has(id)))];
  } catch {
    return [];
  }
}

/**
 * Tracks which distinct letters have been opened, persisted in
 * localStorage so progress survives a refresh.
 */
export function useReadProgress(letters: BirthdayLetter[]) {
  const validIds = new Set(letters.map((letter) => letter.id));
  const [readIds, setReadIds] = useState<string[]>(() => loadReadIds(validIds));

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(readIds));
    } catch {
      // Storage unavailable (private mode etc.) — progress still works in-memory.
    }
  }, [readIds]);

  const markRead = useCallback((id: string) => {
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const reset = useCallback(() => {
    setReadIds([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // See above.
    }
  }, []);

  return { readIds, readCount: readIds.length, markRead, reset };
}
