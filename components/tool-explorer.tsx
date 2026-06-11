"use client";

import { Radar, Search, SlidersHorizontal, Star, X } from "lucide-react";
import { useMemo, useState } from "react";
import { categories, getCategoryCount, tools, type Category } from "@/lib/tools";
import { ToolCard } from "@/components/tool-card";
import { useFavorites } from "@/components/use-favorites";

type CategoryFilter = Category | "全部";

export function ToolExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("全部");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const { favorites, favoriteCount } = useFavorites();

  const filteredTools = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    return tools.filter((tool) => {
      const matchesCategory = category === "全部" || tool.category === category;
      const matchesFavorite = !favoritesOnly || favorites.has(tool.slug);
      const searchable = [tool.name, tool.category, tool.summary, ...tool.tags, ...tool.scenarios].join(" ").toLowerCase();
      const matchesQuery = !keyword || searchable.includes(keyword);

      return matchesCategory && matchesFavorite && matchesQuery;
    });
  }, [category, favorites, favoritesOnly, query]);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-lg p-4 sm:p-5">
        <div className="grid gap-3 lg:grid-cols-[1fr_auto] lg:items-center">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-500" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              data-testid="tool-search"
              placeholder="搜索工具、场景或关键词"
              className="h-12 w-full rounded-lg border border-black/10 bg-white/75 pl-11 pr-11 text-sm text-ink outline-none transition placeholder:text-neutral-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/15 dark:border-white/10 dark:bg-black/30 dark:text-white dark:focus:border-cyan-300"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-neutral-400 hover:bg-black/5 hover:text-neutral-700 dark:hover:bg-white/10 dark:hover:text-white"
                aria-label="清空搜索"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </label>

          <button
            type="button"
            onClick={() => setFavoritesOnly((value) => !value)}
            data-testid="favorites-filter"
            className={[
              "inline-flex h-12 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-semibold transition",
              favoritesOnly
                ? "border-amber-300 bg-amber-300/20 text-amber-800 shadow-[0_0_24px_rgba(217,119,6,0.18)] dark:border-amber-300/70 dark:text-amber-100"
                : "border-black/10 bg-white/65 text-neutral-700 hover:border-cyan-400/40 dark:border-white/10 dark:bg-white/[0.06] dark:text-neutral-200"
            ].join(" ")}
          >
            <Star className={favoritesOnly ? "h-4 w-4 fill-current" : "h-4 w-4"} />
            收藏 {favoriteCount}
          </button>
        </div>

        <div className="mt-4 flex items-center gap-3 overflow-x-auto pb-2">
          <div className="flex shrink-0 items-center gap-2 rounded-lg border border-black/10 bg-white/55 px-3 py-2 text-sm font-semibold text-neutral-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-neutral-300">
            <SlidersHorizontal className="h-4 w-4 text-cyan-500" />
            分类
          </div>
          {(["全部", ...categories] as CategoryFilter[]).map((item) => {
            const active = category === item;
            const count = item === "全部" ? tools.length : getCategoryCount(item);

            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                data-testid={`category-${item}`}
                className={[
                  "h-10 shrink-0 rounded-lg border px-3 text-sm font-semibold transition",
                  active
                    ? "border-cyan-300 bg-cyan-300/18 text-cyan-900 shadow-[0_0_22px_rgba(34,211,238,0.18)] dark:text-cyan-100"
                    : "border-black/10 bg-white/55 text-neutral-600 hover:border-cyan-400/40 hover:text-ink dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-300 dark:hover:text-white"
                ].join(" ")}
              >
                {item} <span className="ml-1 opacity-60">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-300">
            <Radar className="h-4 w-4" />
            Scanning Results
          </div>
          <h2 className="mt-2 text-2xl font-semibold text-ink dark:text-white">{category === "全部" ? "全部工具" : category}</h2>
        </div>
        <p className="rounded-lg border border-black/10 bg-white/60 px-3 py-2 text-sm text-neutral-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-neutral-300">
          已匹配 <span className="font-semibold text-ink dark:text-white">{filteredTools.length}</span> 个工具
        </p>
      </div>

      {filteredTools.length > 0 ? (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="glass-panel mt-8 rounded-lg border-dashed p-10 text-center">
          <p className="text-base font-medium text-ink dark:text-white">没有找到匹配工具</p>
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">换一个关键词或分类试试。</p>
        </div>
      )}
    </section>
  );
}
