"use client";

import { PRINCIPLES } from "@/data/principles";

export default function Principles() {
  return (
    <section
      id="principles"
      className="border-b border-white/[0.08] py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-widest text-sky-400">
            05 / Engineering Stance
          </div>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            我的工程判断与工作立场
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            技术选型和工具热潮总在变化，但决定系统能否长期演进的底层判断很少改变。这些是我在写代码、做架构和落地 AI 工程时反复验证的默认值。
          </p>
        </div>

        {/* 瑞士发丝网格布局 */}
        <div className="mt-10 grid overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] gap-[1px] md:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <div
              key={item.index}
              className="flex flex-col bg-[#0e0e12] p-6 hover:bg-[#131319] transition-colors"
            >
              <span className="font-mono text-xs text-sky-400/90">
                {item.index}
              </span>
              <h3 className="mt-3 text-base font-semibold leading-snug text-zinc-100">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {item.stance}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
