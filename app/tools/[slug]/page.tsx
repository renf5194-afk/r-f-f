import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BriefcaseBusiness, ExternalLink, Route, Sparkles, Tags, Users } from "lucide-react";
import { FavoriteButton } from "@/components/favorite-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { ToolCard } from "@/components/tool-card";
import { getRelatedTools, getToolBySlug, tools } from "@/lib/tools";

type ToolPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return tools.map((tool) => ({
    slug: tool.slug
  }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: "工具不存在 - AI创业工具库"
    };
  }

  return {
    title: `${tool.name} - AI创业工具库`,
    description: tool.summary
  };
}

export default async function ToolDetailPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const relatedTools = getRelatedTools(tool);
  const hostname = new URL(tool.url).hostname.replace("www.", "");

  return (
    <main className="tech-shell min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-cyan-400/25 bg-white/70 px-3 text-sm font-semibold text-neutral-700 shadow-sm backdrop-blur transition hover:border-cyan-400/60 hover:bg-cyan-400/10 dark:bg-white/10 dark:text-neutral-200"
        >
          <ArrowLeft className="h-4 w-4" />
          返回工具库
        </Link>
        <ThemeToggle />
      </header>

      <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="glass-panel holo-border rounded-lg p-5 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${tool.accent} p-[1px] shadow-[0_0_32px_rgba(34,211,238,0.22)]`}>
                <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-white dark:bg-ink">
                  <img src={tool.logoUrl} alt={`${tool.name} logo`} className="h-10 w-10 rounded-lg" />
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-300">{tool.category}</p>
                <h1 className="mt-2 text-4xl font-semibold tracking-normal text-ink dark:text-white">{tool.name}</h1>
                <p className="mt-3 max-w-3xl text-base leading-8 text-neutral-600 dark:text-neutral-300">{tool.summary}</p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <FavoriteButton slug={tool.slug} />
              <a
                href={tool.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold text-white shadow-[0_0_24px_rgba(34,211,238,0.20)] transition hover:-translate-y-0.5 hover:bg-black dark:bg-white dark:text-ink dark:hover:bg-neutral-100"
              >
                官网
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-7 h-px w-full circuit-line" />

          <div className="mt-7 flex flex-wrap gap-2">
            <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-3 py-1.5 text-sm font-medium text-cyan-800 dark:text-cyan-100">
              {hostname}
            </span>
            {tool.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-black/10 bg-white/55 px-3 py-1.5 text-sm text-neutral-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-neutral-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-8 py-9 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="space-y-8">
            <DetailBlock icon={<Users className="h-5 w-5" />} title="适合人群" items={tool.audience} />
            <DetailBlock icon={<Sparkles className="h-5 w-5" />} title="使用场景" items={tool.scenarios} />
          </section>

          <section className="space-y-8">
            <div>
              <div className="flex items-center gap-2 text-ink dark:text-white">
                <BriefcaseBusiness className="h-5 w-5 text-cyan-500" />
                <h2 className="text-xl font-semibold">实战案例</h2>
              </div>
              <div className="mt-4 grid gap-3">
                {tool.practicalCases.map((item, index) => (
                  <div key={item} className="glass-panel rounded-lg p-4 text-sm leading-7 text-neutral-600 dark:text-neutral-300">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300">
                      Case {index + 1}
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <p className="mt-4 rounded-lg border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm leading-7 text-neutral-600 dark:text-neutral-300">
                {tool.startupCase}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-ink dark:text-white">
                <Route className="h-5 w-5 text-cyan-500" />
                <h2 className="text-xl font-semibold">推荐学习路径</h2>
              </div>
              <ol className="mt-4 grid gap-3">
                {tool.learningPath.map((step, index) => (
                  <li
                    key={step}
                    className="glass-panel flex gap-3 rounded-lg p-4 text-sm leading-6 text-neutral-600 dark:text-neutral-300"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-cyan-400/20 text-xs font-semibold text-cyan-800 dark:text-cyan-100">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>

        {relatedTools.length > 0 && (
          <section className="border-t border-black/10 pt-8 dark:border-white/10">
            <div className="mb-5 flex items-center gap-2 text-ink dark:text-white">
              <Tags className="h-5 w-5 text-cyan-500" />
              <h2 className="text-xl font-semibold">同类工具</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedTools.map((item) => (
                <ToolCard key={item.slug} tool={item} />
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

function DetailBlock({ icon, title, items }: { icon: ReactNode; title: string; items: string[] }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-ink dark:text-white">
        <span className="text-cyan-500">{icon}</span>
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>
      <div className="mt-4 grid gap-3">
        {items.map((item) => (
          <div key={item} className="glass-panel rounded-lg p-4 text-sm leading-6 text-neutral-600 dark:text-neutral-300">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
