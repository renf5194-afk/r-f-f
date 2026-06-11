"use client";

import { Star } from "lucide-react";
import { useFavorites } from "@/components/use-favorites";

export function FavoriteButton({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(slug);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(slug)}
      data-testid={`favorite-${slug}`}
      aria-label={active ? "取消收藏" : "收藏工具"}
      title={active ? "取消收藏" : "收藏"}
      className={[
        "inline-flex items-center justify-center rounded-lg border transition",
        active
          ? "border-amber-300 bg-amber-300/20 text-amber-700 shadow-[0_0_18px_rgba(217,119,6,0.18)] dark:border-amber-400/60 dark:bg-amber-400/15 dark:text-amber-200"
          : "border-cyan-400/20 bg-white/70 text-neutral-500 backdrop-blur hover:border-amber-300 hover:text-amber-600 dark:bg-white/10 dark:text-neutral-300 dark:hover:text-amber-200",
        compact ? "h-9 w-9" : "h-10 gap-2 px-3 text-sm font-medium"
      ].join(" ")}
    >
      <Star className={active ? "h-4 w-4 fill-current" : "h-4 w-4"} />
      {!compact && <span>{active ? "已收藏" : "收藏"}</span>}
    </button>
  );
}
