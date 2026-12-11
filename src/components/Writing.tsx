"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, QrCode } from "lucide-react";
import {
  POST_CATEGORIES,
  POSTS,
  type PostCategoryId,
  type PostItem,
} from "@/data/writing";
import { SITE_META } from "@/data/profile";
import { useWechatModal } from "@/components/WechatContext";

const CATEGORY_LABEL_MAP: Record<PostItem["category"], string> = {
  "ai-engineering": "AI 工程化",
  "agent-workflow": "Agent 与工作流",
  kubernetes: "Kubernetes",
  golang: "Go 与架构",
};

export default function Writing() {
  const { openWechat } = useWechatModal();
  const [activeCategory, setActiveCategory] = useState<PostCategoryId>("all");

  const filteredPosts =
    activeCategory === "all"
      ? POSTS
      : POSTS.filter((post) => post.category === activeCategory);

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-ink transition-colors"
      >
        <ArrowLeft size={13} />
        返回首页
      </Link>

      <div className="mt-6 flex flex-col gap-4 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
            03 // WRITING · 100+ ORIGINAL POSTS
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">
            精选长文与实战复盘
          </h1>
          <p className="mt-2 max-w-xl text-sm text-secondary">
            这里选了 {POSTS.length} 篇，记录我读 Go 和 Kubernetes 源码、分析性能问题，以及用 AI 交付功能的过程。
          </p>
        </div>

        <a
          href={SITE_META.zhihuPostsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-xs text-ink hover:text-accent transition-colors shrink-0"
        >
          知乎全部文章
          <ArrowUpRight size={14} />
        </a>
      </div>

      {/* 分类筛选 */}
      <div
        className="mt-6 flex flex-wrap gap-2"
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
              className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                isActive
                  ? "border-accent bg-accent/10 text-ink"
                  : "border-line bg-panel text-secondary hover:border-line-strong hover:text-ink"
              }`}
            >
              <span>{cat.label}</span>
              <span className="text-[10px] text-muted">{count}</span>
            </button>
          );
        })}
      </div>

      {/* 文章列表 */}
      <div className="mt-6 border-y border-line divide-y divide-line">
        {filteredPosts.map((post) => {
          const content = (
            <div className="group grid gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4">
              <div className="font-mono text-xs text-muted sm:col-span-2">
                {post.date}
              </div>

              <div className="sm:col-span-8">
                <h2 className="text-sm sm:text-[15px] font-medium text-ink group-hover:text-accent transition-colors">
                  {post.title}
                </h2>
                <p className="mt-1 text-[13px] leading-relaxed text-secondary">
                  {post.summary}
                </p>
              </div>

              <div className="mt-1 flex items-center justify-between gap-2 sm:mt-0 sm:col-span-2 sm:justify-end">
                <span className="font-mono text-[10px] text-muted">
                  {CATEGORY_LABEL_MAP[post.category]}
                </span>
                {post.platform === "zhihu" ? (
                  <span className="inline-flex items-center gap-0.5 font-mono text-[11px] text-secondary group-hover:text-ink">
                    知乎
                    <ArrowUpRight size={13} />
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-secondary">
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
                className="block hover:bg-panel px-2 -mx-2 transition-colors"
              >
                {content}
              </a>
            );
          }

          return (
            <button
              key={post.title}
              type="button"
              onClick={() => openWechat(post.title)}
              className="block w-full text-left hover:bg-panel px-2 -mx-2 transition-colors cursor-pointer"
            >
              {content}
            </button>
          );
        })}
      </div>
    </div>
  );
}
