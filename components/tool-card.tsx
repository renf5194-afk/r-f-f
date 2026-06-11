import { ArrowUpRight, Cpu } from "lucide-react";
import Link from "next/link";
import type { Tool } from "@/lib/tools";
import { FavoriteButton } from "@/components/favorite-button";

export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <article
      data-testid={`tool-card-${tool.slug}`}
      className="group relative overflow-hidden rounded-lg border border-black/10 bg-white/70 p-4 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_24px_70px_rgba(34,211,238,0.16)] dark:border-white/10 dark:bg-white/[0.055] dark:hover:border-cyan-300/45"
    >
      <div className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tool.accent} opacity-80`} />
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rotate-45 border border-cyan-400/20" />
      <div className="absolute right-3 top-3 z-10">
        <FavoriteButton slug={tool.slug} compact />
      </div>

      <Link href={`/tools/${tool.slug}`} className="block pr-10">
        <div className="flex items-start gap-3">
          <div className={`flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${tool.accent} p-[1px] shadow-[0_0_24px_rgba(34,211,238,0.18)]`}>
            <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-white dark:bg-ink">
              <img src={tool.logoUrl} alt={`${tool.name} logo`} className="h-8 w-8 rounded-md" loading="lazy" />
            </div>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="truncate text-base font-semibold text-ink dark:text-white">{tool.name}</h3>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-cyan-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-cyan-300" />
            </div>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-moss dark:text-emerald-300">{tool.category}</p>
          </div>
        </div>

        <p className="mt-4 min-h-[3rem] text-sm leading-6 text-neutral-600 line-clamp-2 dark:text-neutral-300">{tool.summary}</p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {tool.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-black/10 bg-black/[0.03] px-2 py-1 text-xs text-neutral-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-neutral-300"
              >
                {tag}
              </span>
            ))}
          </div>
          <Cpu className="h-4 w-4 shrink-0 text-neutral-300 transition group-hover:text-cyan-400 dark:text-white/25" />
        </div>
      </Link>
    </article>
  );
}
