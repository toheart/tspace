"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Mail, QrCode } from "lucide-react";
import { SITE_META } from "@/data/profile";

interface ConnectProps {
  totalStars: number;
  onOpenWechat: (contextTitle?: string) => void;
}

export default function Connect({ totalStars, onOpenWechat }: ConnectProps) {
  const [copied, setCopied] = useState(false);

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
    <section id="connect" className="py-20 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-widest text-sky-400">
            06 / Connect
          </div>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            持续交流与内容渠道
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            如果你也在探索 Go 架构、云原生或 AI 辅助编码工程化，或者对开源项目与专栏有想法，欢迎通过以下渠道联系。
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* 公众号 */}
          <button
            type="button"
            onClick={() => onOpenWechat()}
            className="group flex flex-col justify-between rounded-2xl p-5 text-left surface-card cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-emerald-400">
                  WeChat
                </span>
                <QrCode
                  size={16}
                  className="text-zinc-500 group-hover:text-emerald-400 transition-colors"
                />
              </div>
              <h3 className="mt-3 text-base font-semibold text-zinc-100">
                {SITE_META.wechatName}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                16 讲专栏主阵地，首发深度复盘、实践拆解与工具分享。
              </p>
            </div>
            <div className="mt-5 font-mono text-xs text-sky-400 group-hover:text-sky-300">
              点击扫码关注 →
            </div>
          </button>

          {/* 知乎 */}
          <a
            href={SITE_META.zhihuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl p-5 surface-card"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-sky-400">Zhihu</span>
                <ArrowUpRight
                  size={16}
                  className="text-zinc-500 group-hover:text-zinc-200 transition-colors"
                />
              </div>
              <h3 className="mt-3 text-base font-semibold text-zinc-100">
                知乎 · 唐荦彦
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                100+ 篇原创文章，沉淀 Go、Kubernetes 源码与 AI 工程系列。
              </p>
            </div>
            <div className="mt-5 font-mono text-xs text-zinc-400 group-hover:text-zinc-200">
              2,200+ 赞同 · 3,900+ 收藏
            </div>
          </a>

          {/* GitHub */}
          <a
            href={SITE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl p-5 surface-card"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-300">GitHub</span>
                <Github
                  size={16}
                  className="text-zinc-500 group-hover:text-zinc-200 transition-colors"
                />
              </div>
              <h3 className="mt-3 text-base font-semibold text-zinc-100">
                @toheart
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                GoAnalysis、CoCursor、OpenSpec 脚手架及专栏实战源码。
              </p>
            </div>
            <div className="mt-5 font-mono text-xs text-amber-400/90">
              {totalStars > 0 ? `${totalStars}+ Stars` : "查看全部开源仓库"} →
            </div>
          </a>

          {/* 邮箱 */}
          <button
            type="button"
            onClick={handleCopyEmail}
            className="group flex flex-col justify-between rounded-2xl p-5 text-left surface-card cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-400">Email</span>
                <Mail
                  size={16}
                  className="text-zinc-500 group-hover:text-zinc-200 transition-colors"
                />
              </div>
              <h3 className="mt-3 font-mono text-sm font-semibold text-zinc-100 break-all">
                {SITE_META.email}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                技术交流、开源合作、课程讨论或工程咨询欢迎直接来信。
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 group-hover:text-white">
              {copied ? (
                <>
                  <Check size={13} className="text-emerald-400" />
                  <span className="text-emerald-400">已复制邮箱地址</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>点击复制邮箱</span>
                </>
              )}
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
