"use client";

import { useState } from "react";
import { ArrowUpRight, QrCode } from "lucide-react";
import {
  POST_CATEGORIES,
  POSTS,
  type PostCategoryId,
  type PostItem,
} from "@/data/writing";
import { SITE_META } from "@/data/profile";

interface WritingProps {
  onOpenWechat: (contextTitle?: string) => void;
}

const CATEGORY_LABEL_MAP: Record<PostItem["category"], string> = {
  "ai-engineering": "AI 工程化",
  "agent-workflow": "Agent 与工作流",
  kubernetes: "Kubernetes",
  golang: "Go 与架构",
};

export default function Writing({ onOpenWechat }: WritingProps) {
  const [activeCategory, setActiveCategory] = useState<PostCategoryId>("all");

  const filteredPosts =
    activeCategory === "all"
      ? POSTS
      : POSTS.filter((post) => post.category === activeCategory);

  return (
    <section
      id="writing"
      className="border-b border-white/[0.08] py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-sky-400">
              04 / Writing
            </div>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              精选长文与实战复盘
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              累计 100+ 篇原创技术文章，覆盖从 Kubernetes / Go 源码剖析到万次对话级别 AI 工程实践的一手记录。
            </p>
          </div>
          <a
            href={SITE_META.zhihuPostsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 hover:text-zinc-100 transition-colors shrink-0"
          >
            知乎全部文章
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* 分类筛选 Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="文章分类筛选"
        >
          {POST_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCategory;
            const count =
              cat.id === "all"
                ? POSTS.length
                : POSTS.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                  isActive
                    ? "border-sky-400/40 bg-sky-400/10 text-zinc-100 font-medium"
                    : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                }`}
              >
                <span>{cat.label}</span>
                <span className="font-mono text-[10px] text-zinc-500">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 编辑感列表视图 */}
        <div className="mt-6 divide-y divide-white/[0.07] border-y border-white/[0.08]">
          {filteredPosts.map((post) => {
            const content = (
              <div className="group grid gap-2 py-4 transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-4">
                <div className="flex items-center gap-2.5 sm:col-span-2">
                  <span className="font-mono text-xs text-zinc-500">
                    {post.date}
                  </span>
                </div>

                <div className="sm:col-span-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm sm:text-[15px] font-medium text-zinc-100 group-hover:text-sky-400 transition-colors">
                      {post.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-zinc-400">
                    {post.summary}
                  </p>
                </div>

                <div className="mt-1 flex items-center justify-between gap-2 sm:mt-0 sm:col-span-2 sm:justify-end">
                  <span className="rounded border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                    {CATEGORY_LABEL_MAP[post.category]}
                  </span>
                  {post.platform === "zhihu" ? (
                    <span className="inline-flex items-center gap-0.5 font-mono text-[11px] text-zinc-500 group-hover:text-zinc-200 transition-colors">
                      知乎
                      <ArrowUpRight size={13} />
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-400/90 group-hover:text-emerald-300 transition-colors">
                      <QrCode size={12} />
                      公众号
                    </span>
                  )}
                </div>
              </div>
            );

            if (post.platform === "zhihu" && post.url) {
              return (
                <a
                  key={post.title}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:bg-white/[0.02] px-2 -mx-2 rounded-lg transition-colors"
                >
                  {content}
                </a>
              );
            }

            return (
              <button
                key={post.title}
                type="button"
                onClick={() => onOpenWechat(post.title)}
                className="block w-full text-left hover:bg-white/[0.02] px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
              >
                {content}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
