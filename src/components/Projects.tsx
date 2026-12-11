"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Star } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { SITE_META } from "@/data/profile";
import type { RepoStats } from "@/lib/github";

interface ProjectsProps {
  stars: RepoStats;
}

export default function Projects({ stars }: ProjectsProps) {
  const featured = PROJECTS.filter((p) => p.featured);
  const ecosystem = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="border-b border-white/[0.08] py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-sky-400">
              03 / Open Source
            </div>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              开源作品与工程工具矩阵
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              每个工具都来自真实痛点：阅读复杂 Go 源码、团队协作使用 AI、给新项目建立规范与测试起点、以及把多 Agent 流程管起来。
            </p>
          </div>
          <a
            href={SITE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 hover:text-zinc-100 transition-colors shrink-0"
          >
            全部仓库 github.com/toheart
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* 4 个核心主推项目 */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {featured.map((project, idx) => {
            const starCount = stars[project.repo] ?? 0;
            return (
              <motion.a
                key={project.repo}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: idx * 0.05 }}
                className="group flex flex-col rounded-2xl p-6 surface-card"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500">
                      <span>{project.category}</span>
                      <span>·</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="mt-1.5 font-mono text-lg font-semibold text-zinc-100 group-hover:text-sky-400 transition-colors">
                      {project.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    {starCount > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-xs text-amber-400">
                        <Star size={12} className="fill-amber-400/35" />
                        {starCount}
                      </span>
                    )}
                    <ArrowUpRight
                      size={16}
                      className="text-zinc-600 group-hover:text-zinc-200 transition-colors"
                    />
                  </div>
                </div>

                <p className="mt-2 text-sm font-medium text-zinc-200">
                  {project.tagline}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-zinc-400 flex-1">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-3.5 text-xs text-zinc-300">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-sky-400/80" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* AI 工程工具生态（紧凑 3 列） */}
        <div className="mt-8">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs text-zinc-500">
            <FolderGit2 size={14} className="text-zinc-400" />
            <span>AI 工程生态与 IDE 扩展工具</span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {ecosystem.map((project, idx) => {
              const starCount = stars[project.repo] ?? 0;
              return (
                <motion.a
                  key={project.repo}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="group flex flex-col rounded-xl p-5 surface-card"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-zinc-500">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-2">
                      {starCount > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-400">
                          <Star size={11} className="fill-amber-400/35" />
                          {starCount}
                        </span>
                      )}
                      <ArrowUpRight
                        size={14}
                        className="text-zinc-600 group-hover:text-zinc-200 transition-colors"
                      />
                    </div>
                  </div>

                  <h3 className="mt-2 font-mono text-sm font-semibold text-zinc-100 group-hover:text-sky-400 transition-colors">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 flex-1">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/[0.07] bg-white/[0.02] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
