import { ArrowRight, Boxes, Cpu, DatabaseZap, Orbit, Sparkles, Zap } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ToolExplorer } from "@/components/tool-explorer";
import { categories, tools } from "@/lib/tools";

const heroNodes = ["IDEA", "BUILD", "CONTENT", "GROWTH"];

export default function HomePage() {
  return (
    <main className="tech-shell min-h-screen">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="holo-border flex h-11 w-11 items-center justify-center rounded-lg bg-ink text-white shadow-sm dark:bg-white dark:text-ink">
            <Boxes className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-wide text-ink dark:text-white">AI创业工具库</p>
            <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">Solo AI OS</p>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 pb-8 pt-6 sm:px-6 lg:grid-cols-[1fr_0.72fr] lg:px-8 lg:pb-12 lg:pt-10">
        <div className="glass-panel holo-border rounded-lg p-5 sm:p-7 lg:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-sm font-medium text-cyan-700 dark:text-cyan-200">
              <Sparkles className="h-4 w-4" />
              100 个热门 AI 工具，按创业任务组织
            </div>
            <div className="signal-bars flex h-8 items-end gap-1 px-1" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-normal text-ink sm:text-5xl lg:text-6xl dark:text-white">
            普通人打造一人公司的AI工具全集
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg dark:text-neutral-300">
            把聊天、编程、Agent、自动化、内容、视频、图像、办公和增长工具放进一个高效工作台，从想法验证一路推进到获客增长。
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#tools"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-ink px-5 text-sm font-semibold text-white shadow-[0_0_26px_rgba(34,211,238,0.22)] transition hover:-translate-y-0.5 hover:bg-black dark:bg-white dark:text-ink dark:hover:bg-neutral-100"
            >
              启动工具雷达
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#tools"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-5 text-sm font-semibold text-cyan-800 transition hover:border-cyan-400/60 dark:text-cyan-100"
            >
              按分类扫描
            </a>
          </div>

          <div className="mt-8 h-px w-full circuit-line" />

          <div className="mt-6 grid gap-3 sm:grid-cols-4">
            {heroNodes.map((node, index) => (
              <div
                key={node}
                className="rounded-lg border border-black/10 bg-white/50 p-3 text-xs font-semibold tracking-[0.22em] text-neutral-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-neutral-300"
              >
                <span className="mr-2 text-cyan-600 dark:text-cyan-300">0{index + 1}</span>
                {node}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="glass-panel rounded-lg p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500 dark:text-neutral-400">Tool Matrix</p>
                <p className="mt-2 text-4xl font-semibold text-ink dark:text-white">{tools.length}</p>
              </div>
              <DatabaseZap className="h-10 w-10 text-cyan-500" />
            </div>
            <p className="mt-3 text-sm text-neutral-500 dark:text-neutral-400">预置热门工具，覆盖从产品到增长的关键链路</p>
          </div>

          <div className="glass-panel rounded-lg p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500 dark:text-neutral-400">Categories</p>
                <p className="mt-2 text-4xl font-semibold text-ink dark:text-white">{categories.length}</p>
              </div>
              <Orbit className="h-10 w-10 text-emerald-500" />
            </div>
            <p className="mt-3 text-sm text-neutral-500 dark:text-neutral-400">按真实创业任务分类，减少选择成本</p>
          </div>

          <div className="glass-panel rounded-lg p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500 dark:text-neutral-400">Launch Mode</p>
                <div className="mt-2 flex items-center gap-2">
                  <Zap className="h-7 w-7 text-amber" />
                  <p className="text-4xl font-semibold text-ink dark:text-white">MVP</p>
                </div>
              </div>
              <Cpu className="h-10 w-10 text-amber" />
            </div>
            <p className="mt-3 text-sm text-neutral-500 dark:text-neutral-400">面向一人公司流程，优先找到能立刻开工的工具</p>
          </div>
        </div>
      </section>

      <div id="tools">
        <ToolExplorer />
      </div>
    </main>
  );
}
