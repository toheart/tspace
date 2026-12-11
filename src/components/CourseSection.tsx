"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, FolderGit2, QrCode } from "lucide-react";
import { COURSE_DATA } from "@/data/course";

interface CourseSectionProps {
  onOpenWechat: (contextTitle?: string) => void;
}

export default function CourseSection({ onOpenWechat }: CourseSectionProps) {
  const [activeStageId, setActiveStageId] = useState(COURSE_DATA.stages[0].id);
  const activeStage =
    COURSE_DATA.stages.find((s) => s.id === activeStageId) ??
    COURSE_DATA.stages[0];

  return (
    <section
      id="course"
      className="border-b border-white/[0.08] py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        {/* 头部定位 */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400">
              <span>02 / Flagship Column</span>
              <span className="text-zinc-600">·</span>
              <span className="text-zinc-400">{COURSE_DATA.badge}</span>
            </div>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              {COURSE_DATA.title}
            </h2>
            <p className="mt-3 text-base text-zinc-200">
              {COURSE_DATA.promise}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {COURSE_DATA.audience}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                onOpenWechat("《AI 辅助编码工程化》16 讲完整专栏")
              }
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 hover:bg-white transition-colors cursor-pointer"
            >
              <QrCode size={15} />
              在公众号阅读专栏
            </button>
          </div>
        </div>

        {/* 专栏结果与配套代码仓 */}
        <div className="mt-8 grid gap-4 lg:grid-cols-12">
          <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-5 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
              <CheckCircle2 size={14} />
              读完可落地的工程体系
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {COURSE_DATA.outcome}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {COURSE_DATA.repos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111115] px-4 py-3 hover:border-white/20 hover:bg-[#17171d] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FolderGit2
                    size={16}
                    className="shrink-0 text-zinc-500 group-hover:text-sky-400 transition-colors"
                  />
                  <div className="min-w-0">
                    <div className="truncate font-mono text-xs font-medium text-zinc-100">
                      {repo.name}
                    </div>
                    <div className="text-[11px] text-zinc-500">{repo.role}</div>
                  </div>
                </div>
                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-zinc-600 group-hover:text-zinc-200 transition-colors"
                />
              </a>
            ))}
          </div>
        </div>

        {/* 交互式 4 阶段 16 讲课程地图 */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#101014] overflow-hidden">
          {/* 阶段切换 Tabs */}
          <div
            className="grid grid-cols-2 border-b border-white/[0.08] sm:grid-cols-4"
            role="tablist"
            aria-label="专栏课程阶段"
          >
            {COURSE_DATA.stages.map((stage) => {
              const isActive = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStageId(stage.id)}
                  className={`flex flex-col items-start gap-1 border-b-2 px-4 py-3.5 text-left transition-colors cursor-pointer ${
                    isActive
                      ? "border-sky-400 bg-white/[0.04]"
                      : "border-transparent hover:bg-white/[0.02]"
                  }`}
                >
                  <span className="font-mono text-[11px] text-zinc-500">
                    {stage.label} · {stage.range}
                  </span>
                  <span
                    className={`text-xs sm:text-sm font-medium ${
                      isActive ? "text-zinc-100" : "text-zinc-400"
                    }`}
                  >
                    {stage.theme}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 当前阶段详情与章节表 */}
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="p-5 sm:p-6"
          >
            <p className="text-sm text-zinc-400">{activeStage.summary}</p>

            <div className="mt-5 divide-y divide-white/[0.06] border-t border-white/[0.07]">
              {activeStage.lessons.map((lesson) => (
                <div
                  key={lesson.num}
                  className="grid gap-2 py-3.5 md:grid-cols-12 md:items-baseline md:gap-4"
                >
                  <div className="flex items-baseline gap-3 md:col-span-5">
                    <span className="font-mono text-xs text-sky-400">
                      {lesson.num}
                    </span>
                    <span className="text-sm font-medium text-zinc-100">
                      {lesson.title}
                    </span>
                  </div>
                  <div className="text-xs leading-relaxed text-zinc-400 md:col-span-4">
                    {lesson.focus}
                  </div>
                  <div className="font-mono text-[11px] text-zinc-500 md:col-span-3 md:text-right">
                    产物：{lesson.artifact}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
