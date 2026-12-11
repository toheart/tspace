"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Github, Star } from "lucide-react";
import { HERO_DATA, SITE_META } from "@/data/profile";

interface HeroProps {
  totalStars: number;
}

export default function Hero({ totalStars }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] pt-28 pb-20 md:pt-36 md:pb-24">
      {/* 极克制的顶部工程网格与冷光 */}
      <div className="hero-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[760px] -translate-x-1/2 rounded-full bg-sky-500/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* 左侧：核心定位与主张 */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              {HERO_DATA.eyebrow}
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[52px] lg:leading-[1.12]">
              <span className="block">{HERO_DATA.headlineTop}</span>
              <span className="mt-1.5 block text-zinc-300">
                {HERO_DATA.headlineAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-[17px]">
              {HERO_DATA.intro}
            </p>

            {/* 核心操作区 */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#course"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 hover:bg-white transition-colors"
              >
                <BookOpen size={16} />
                浏览 16 讲工程专栏
                <ArrowRight size={15} />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-white/25 hover:bg-white/[0.06] transition-colors"
              >
                查看开源作品
              </a>
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-mono text-zinc-400 hover:text-zinc-100 transition-colors"
              >
                <Github size={15} />
                @toheart
              </a>
            </div>
          </motion.div>

          {/* 右侧：结构化工程档案卡 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/[0.1] bg-[#111115]/90 p-5 sm:p-6 shadow-[0_16px_48px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Engineering Profile
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  2026 Active
                </span>
              </div>

              {/* 效率公式框 */}
              <div className="mt-4 rounded-xl border border-sky-400/20 bg-sky-400/[0.05] px-4 py-3">
                <div className="font-mono text-[11px] uppercase tracking-wider text-sky-400/90">
                  {HERO_DATA.formulaLabel}
                </div>
                <p className="mt-1 font-mono text-xs leading-relaxed text-zinc-100">
                  {HERO_DATA.formula}
                </p>
              </div>

              {/* 当前专注列表 */}
              <dl className="mt-4 space-y-3">
                {HERO_DATA.currentFocus.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-0.5 border-b border-white/[0.05] pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-mono text-[11px] text-zinc-500">
                      {item.label}
                    </dt>
                    <dd className="text-xs sm:text-[13px] text-zinc-200 leading-snug">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* 公开成果数字 */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-4 sm:grid-cols-4 lg:grid-cols-2">
                {HERO_DATA.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2"
                  >
                    <div className="text-[11px] text-zinc-500">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 font-mono text-sm font-semibold text-zinc-100">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {totalStars > 0 && (
                <div className="mt-3 flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.015] px-3 py-2 text-xs">
                  <span className="text-zinc-500">GitHub 开源累计 Stars</span>
                  <span className="inline-flex items-center gap-1 font-mono font-medium text-amber-400">
                    <Star size={12} className="fill-amber-400/40" />
                    {totalStars}+
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
