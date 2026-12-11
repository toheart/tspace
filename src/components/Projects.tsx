import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Star } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { SITE_META } from "@/data/profile";
import { sumStars, type RepoStats } from "@/lib/github";

interface ProjectsProps {
  stars: RepoStats;
}

export default function Projects({ stars }: ProjectsProps) {
  const totalStars = sumStars(stars);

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
            01 // OPEN SOURCE · {PROJECTS.length} REPOS
            {totalStars > 0 ? ` · ${totalStars}+ ★` : ""}
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">
            开源工程工具清单
          </h1>
          <p className="mt-2 max-w-xl text-sm text-secondary">
            这些工具用来追踪 Go 调用链、整理本地开发会话，也用来搭建和验证 AI 开发流程。点击项目可查看源码。
          </p>
        </div>

        <a
          href={SITE_META.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-xs text-ink hover:text-accent transition-colors shrink-0"
        >
          github.com/toheart
          <ArrowUpRight size={14} />
        </a>
      </div>

      {/* 开源项目列表 */}
      <div className="mt-8 grid border border-line bg-line gap-px md:grid-cols-2">
        {PROJECTS.map((project, index) => {
          const starCount = stars[project.repo] ?? 0;
          return (
            <a
              key={project.repo}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bp-cell flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-wider text-muted">
                    {String(index + 1).padStart(2, "0")} / {project.category} ·{" "}
                    {project.year}
                  </span>
                  <div className="flex items-center gap-2.5">
                    {starCount > 0 && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-secondary">
                        <Star size={11} className="fill-current/20" />
                        {starCount}
                      </span>
                    )}
                    <ArrowUpRight
                      size={15}
                      className="text-muted group-hover:text-ink transition-colors"
                    />
                  </div>
                </div>

                <h2 className="mt-2.5 font-mono text-lg font-semibold text-ink group-hover:text-accent transition-colors">
                  {project.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5 font-mono text-[11px]">
                <span className="text-ink">{project.proof}</span>
                <span className="text-muted">
                  {project.techStack.join(" / ")}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
