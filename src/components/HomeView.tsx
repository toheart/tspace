"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Mail,
  QrCode,
  Star,
} from "lucide-react";
import {
  FEATURED_POST_TITLES,
  HERO_DATA,
  SITE_META,
} from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { POSTS } from "@/data/writing";
import { COURSE_DATA } from "@/data/course";
import { sumStars, type RepoStats } from "@/lib/github";
import HomeWorkbench from "@/components/HomeWorkbench";
import { useWechatModal } from "@/components/WechatContext";

interface HomeViewProps {
  stars: RepoStats;
}

export default function HomeView({ stars }: HomeViewProps) {
  const { openWechat } = useWechatModal();
  const [copied, setCopied] = useState(false);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const selectedPosts = FEATURED_POST_TITLES.map((title) =>
    POSTS.find((p) => p.title === title)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const totalStars = sumStars(stars);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_META.email}`;
    }
  };

  return (
    <div>
      {/* 个人介绍与工程实践 */}
      <section className="relative border-b border-line blueprint-dots">
        <div className="mx-auto max-w-5xl px-6 pt-14 pb-12 md:pt-18 md:pb-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-[42px] sm:leading-[1.15]">
                {SITE_META.brandSub}
              </h1>

              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-secondary">
                {HERO_DATA.intro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/course"
                  className="inline-flex items-center gap-2 bg-accent px-4 py-2.5 font-mono text-xs font-semibold text-canvas hover:bg-accent-hover transition-colors"
                >
                  看 16 讲专栏
                  <ArrowRight size={14} />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 border border-line-strong bg-panel px-4 py-2.5 font-mono text-xs text-ink hover:border-accent transition-colors"
                >
                  开源工具 ({PROJECTS.length})
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HomeWorkbench />
            </div>
          </div>
        </div>
      </section>

      {/* 第二屏：精选开源作品（2x2 紧邻工程网格） + 专栏直达横幅 */}
      <section className="border-b border-line py-14 md:py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                01 // SELECTED TOOLS
              </div>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">
                我做的开源工具
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 font-mono text-xs text-secondary hover:text-accent transition-colors shrink-0"
            >
              全部 {PROJECTS.length} 个项目
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* 2x2 紧邻发丝网格，零 pill 堆砌 */}
          <div className="mt-6 grid border border-line bg-line gap-px md:grid-cols-2">
            {featuredProjects.map((project) => {
              const starCount = stars[project.repo] ?? 0;
              return (
                <a
                  key={project.repo}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bp-cell flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] tracking-wider text-muted">
                        {project.category} · {project.year}
                      </span>
                      <div className="flex items-center gap-2.5">
                        {starCount > 0 && (
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-secondary">
                            <Star size={11} className="fill-current/20" />
                            {starCount}
                          </span>
                        )}
                        <ArrowUpRight
                          size={14}
                          className="text-muted group-hover:text-ink transition-colors"
                        />
                      </div>
                    </div>

                    <h3 className="mt-2 font-mono text-base font-semibold text-ink group-hover:text-accent transition-colors">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-secondary">
                      {project.oneLiner}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-mono text-[11px]">
                    <span className="text-ink">{project.proof}</span>
                    <span className="text-muted">
                      {project.techStack.slice(0, 3).join(" / ")}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>

          {/* 旗舰 16 讲专栏横幅 */}
          <div className="mt-8 flex flex-col justify-between gap-5 border border-line-strong bg-panel p-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                02 // COLUMN · 全 16 讲
              </div>
              <h3 className="mt-1.5 text-xl font-bold text-ink">
                {COURSE_DATA.title}
              </h3>
              <p className="mt-1.5 text-sm text-secondary">
                跟着一个团队任务项目，从搭建 Go 和 React 环境，到用 Playwright 验收任务状态。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/course"
                className="inline-flex items-center gap-1.5 bg-accent px-4 py-2.5 font-mono text-xs font-semibold text-canvas hover:bg-accent-hover transition-colors"
              >
                查看 16 讲目录
                <ArrowRight size={14} />
              </Link>
              <button
                type="button"
                onClick={() =>
                  openWechat("《AI 辅助编码工程化》16 讲完整专栏")
                }
                className="inline-flex items-center gap-1.5 border border-line-strong px-3.5 py-2.5 font-mono text-xs text-ink hover:border-ink transition-colors cursor-pointer"
              >
                <QrCode size={13} />
                查看公众号
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 第三屏：5 篇最具锋芒的代表作 + 极简联系条 */}
      <section className="py-14 md:py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                03 // SELECTED WRITING
              </div>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">
                技术文章与实战复盘
              </h2>
            </div>
            <Link
              href="/writing"
              className="inline-flex items-center gap-1 font-mono text-xs text-secondary hover:text-accent transition-colors shrink-0"
            >
              全部 {POSTS.length} 篇精选
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* 单行无摘要列表，一眼扫完 */}
          <div className="mt-6 border-y border-line divide-y divide-line">
            {selectedPosts.map((post) => {
              const row = (
                <div className="group flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-mono text-xs text-muted shrink-0">
                      {post.date}
                    </span>
                    <span className="text-sm font-medium text-ink group-hover:text-accent transition-colors truncate">
                      {post.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted group-hover:text-ink shrink-0">
                    {post.platform === "zhihu" ? (
                      <>
                        <span>知乎</span>
                        <ArrowUpRight size={13} />
                      </>
                    ) : (
                      <>
                        <QrCode size={12} className="text-secondary" />
                        <span className="text-secondary">公众号</span>
                      </>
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
                    {row}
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
                  {row}
                </button>
              );
            })}
          </div>

          {/* 一句工程立场 + 4 格紧邻联系条 */}
          <div className="mt-12">
            <p className="font-mono text-xs text-secondary">
              <span className="text-accent">{"// STANCE: "}</span>
              {HERO_DATA.stance}
            </p>

            <div className="mt-4 grid border border-line bg-line gap-px sm:grid-cols-2 lg:grid-cols-4">
              <button
                type="button"
                onClick={() => openWechat()}
                className="group bp-cell flex items-center justify-between p-4 text-left cursor-pointer"
              >
                <div>
                  <div className="font-mono text-[10px] text-secondary">
                    WECHAT
                  </div>
                  <div className="mt-1 text-sm font-medium text-ink">
                    {SITE_META.wechatName}
                  </div>
                </div>
                <QrCode
                  size={16}
                  className="text-muted group-hover:text-secondary transition-colors"
                />
              </button>

              <a
                href={SITE_META.zhihuUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bp-cell flex items-center justify-between p-4"
              >
                <div>
                  <div className="font-mono text-[10px] text-secondary">
                    ZHIHU · 100+ 篇
                  </div>
                  <div className="mt-1 text-sm font-medium text-ink">
                    知乎 · 唐荦彦
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-muted group-hover:text-ink transition-colors"
                />
              </a>

              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bp-cell flex items-center justify-between p-4"
              >
                <div>
                  <div className="font-mono text-[10px] text-secondary">
                    GITHUB{totalStars > 0 ? ` · ${totalStars}+ ★` : ""}
                  </div>
                  <div className="mt-1 font-mono text-sm font-medium text-ink">
                    @toheart
                  </div>
                </div>
                <Github
                  size={16}
                  className="text-muted group-hover:text-ink transition-colors"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="group bp-cell flex items-center justify-between p-4 text-left cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-secondary">
                    {copied ? "COPIED" : "EMAIL"}
                  </div>
                  <div className="mt-1 truncate font-mono text-xs font-medium text-ink">
                    {SITE_META.email}
                  </div>
                </div>
                {copied ? (
                  <Check size={15} className="shrink-0 text-success" />
                ) : (
                  <div className="flex items-center gap-1 shrink-0 text-muted group-hover:text-ink">
                    <Mail size={14} />
                    <Copy size={13} />
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
