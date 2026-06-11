"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "ai-startup-toolkit:favorites";
const FAVORITES_EVENT = "favorites:changed";

function readFavorites() {
  if (typeof window === "undefined") {
    return new Set<string>();
  }

  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return new Set<string>(value ? JSON.parse(value) : []);
  } catch {
    return new Set<string>();
  }
}

function writeFavorites(next: Set<string>) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next)));
  window.dispatchEvent(new Event(FAVORITES_EVENT));
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    const sync = () => setFavorites(readFavorites());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(FAVORITES_EVENT, sync);

    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(FAVORITES_EVENT, sync);
    };
  }, []);

  const toggleFavorite = useCallback((slug: string) => {
    const next = readFavorites();
    if (next.has(slug)) {
      next.delete(slug);
    } else {
      next.add(slug);
    }
    writeFavorites(next);
    setFavorites(new Set(next));
  }, []);

  return useMemo(
    () => ({
      favorites,
      favoriteCount: favorites.size,
      isFavorite: (slug: string) => favorites.has(slug),
      toggleFavorite
    }),
    [favorites, toggleFavorite]
  );
}
