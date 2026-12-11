"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FolderGit2, QrCode } from "lucide-react";
import { COURSE_DATA } from "@/data/course";
import { useWechatModal } from "@/components/WechatContext";

export default function CourseSection() {
  const { openWechat } = useWechatModal();
  const [activeStageId, setActiveStageId] = useState(COURSE_DATA.stages[0].id);
  const activeStage =
    COURSE_DATA.stages.find((s) => s.id === activeStageId) ??
    COURSE_DATA.stages[0];

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-ink transition-colors"
      >
        <ArrowLeft size={13} />
        返回首页
      </Link>

      {/* 头部定位 */}
      <div className="mt-6 flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
            02 // COLUMN · 全 16 讲
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">
            {COURSE_DATA.title}
          </h1>
          <p className="mt-2.5 text-base text-ink">
            {COURSE_DATA.promise}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-secondary">
            {COURSE_DATA.audience}
          </p>
        </div>

        <button
          type="button"
          onClick={() => openWechat("《AI 辅助编码工程化》16 讲完整专栏")}
          className="inline-flex items-center gap-2 bg-accent px-4 py-2.5 font-mono text-xs font-semibold text-canvas hover:bg-accent-hover transition-colors cursor-pointer shrink-0 self-start lg:self-end"
        >
          <QrCode size={14} />
          查看专栏公众号
        </button>
      </div>

      {/* 落地结果 + 配套仓库 */}
      <div className="mt-8 grid border border-line bg-line gap-px lg:grid-cols-12">
        <div className="bg-panel p-5 lg:col-span-7">
          <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
            学完能做什么
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            {COURSE_DATA.outcome}
          </p>
        </div>

        <div className="grid bg-line gap-px lg:col-span-5">
          {COURSE_DATA.repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bp-cell flex items-center justify-between px-4 py-3.5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <FolderGit2
                  size={15}
                  className="shrink-0 text-muted group-hover:text-accent transition-colors"
                />
                <div className="min-w-0">
                  <div className="truncate font-mono text-xs font-medium text-ink">
                    {repo.name}
                  </div>
                  <div className="text-[11px] text-muted">{repo.role}</div>
                </div>
              </div>
              <ArrowUpRight
                size={14}
                className="shrink-0 text-muted group-hover:text-ink transition-colors"
              />
            </a>
          ))}
        </div>
      </div>

      {/* 4 阶段 16 讲交互式大纲 */}
      <div className="mt-8 border border-line bg-panel">
        <div
          className="grid grid-cols-2 border-b border-line bg-canvas sm:grid-cols-4"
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
                className={`flex flex-col items-start gap-1 border-r border-line last:border-r-0 px-4 py-3.5 text-left transition-colors cursor-pointer ${
                  isActive
                    ? "bg-raised text-ink shadow-[inset_0_-2px_0_var(--color-accent)]"
                    : "text-muted hover:bg-raised hover:text-secondary"
                }`}
              >
                <span className="font-mono text-[10px]">
                  {stage.label} · {stage.range}
                </span>
                <span className="text-xs sm:text-sm font-medium">
                  {stage.theme}
                </span>
              </button>
            );
          })}
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-sm text-secondary">{activeStage.summary}</p>

          <div className="mt-5 divide-y divide-line border-t border-line">
            {activeStage.lessons.map((lesson) => (
              <div
                key={lesson.num}
                className="grid gap-2 py-4 md:grid-cols-12 md:items-baseline md:gap-4"
              >
                <div className="flex items-baseline gap-3 md:col-span-5">
                  <span className="font-mono text-xs text-accent">
                    {lesson.num}
                  </span>
                  <span className="text-sm font-medium text-ink">
                    {lesson.title}
                  </span>
                </div>
                <div className="text-xs leading-relaxed text-secondary md:col-span-4">
                  {lesson.focus}
                </div>
                <div className="text-xs text-muted md:col-span-3 md:text-right">
                  产物：{lesson.artifact}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
