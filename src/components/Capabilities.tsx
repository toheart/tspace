"use client";

import { motion } from "framer-motion";
import { Cpu, Layers, ShieldCheck } from "lucide-react";
import { CAPABILITY_PILLARS, EVOLUTION_TIMELINE } from "@/data/profile";

const PILLAR_ICONS = [Cpu, Layers, ShieldCheck];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="border-b border-white/[0.08] py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-widest text-sky-400">
            01 / Capabilities
          </div>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            近两年的能力跃迁与工程底座
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            过去 9 年在 Go 后端与云原生中积累的架构、测试与可观测性经验，在近两年成为落地
            AI 辅助编码工程化的真正放大器。
          </p>
        </div>

        {/* 三大能力支柱 */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {CAPABILITY_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx];
            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`flex flex-col rounded-2xl p-6 surface-card ${
                  pillar.featured
                    ? "ring-1 ring-sky-400/25 bg-[#12141a]"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-sky-400">
                    <Icon size={18} />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                      pillar.featured
                        ? "border border-sky-400/30 bg-sky-400/10 text-sky-300"
                        : "border border-white/10 bg-white/[0.03] text-zinc-400"
                    }`}
                  >
                    {pillar.period}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-zinc-100">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {pillar.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-4 text-[13px] leading-relaxed text-zinc-300 flex-1">
                  {pillar.practices.map((practice) => (
                    <li key={practice} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400/80" />
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                  {pillar.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* 能力演进主线 */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#101014] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
            <h3 className="text-sm font-semibold text-zinc-100">
              2018 → 2026 公开技术演进路径
            </h3>
            <span className="font-mono text-xs text-zinc-500">
              从系统基础设施到 AI 工程化方法论
            </span>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EVOLUTION_TIMELINE.map((step, index) => (
              <div key={step.period} className="relative">
                <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-zinc-600">/</span>
                  <span className="text-zinc-400">{step.period}</span>
                </div>
                <div className="mt-2 text-sm font-medium text-zinc-100">
                  {step.title}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
