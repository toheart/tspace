"use client";

import { useEffect, useState } from "react";
import { Github, Menu, QrCode, X } from "lucide-react";
import { SITE_META } from "@/data/profile";

const NAV_ITEMS = [
  { label: "能力体系", href: "#capabilities" },
  { label: "16 讲专栏", href: "#course" },
  { label: "开源作品", href: "#projects" },
  { label: "精选文章", href: "#writing" },
  { label: "工程判断", href: "#principles" },
  { label: "联系", href: "#connect" },
] as const;

interface NavbarProps {
  onOpenWechat: (contextTitle?: string) => void;
}

export default function Navbar({ onOpenWechat }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "bg-[#09090b]/85 backdrop-blur-xl border-b border-white/[0.08]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="font-mono text-base font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
            {SITE_META.brand}
          </span>
          <span className="hidden sm:inline-block h-3.5 w-[1px] bg-white/15" />
          <span className="hidden sm:inline-block text-xs text-zinc-500">
            {SITE_META.brandSub}
          </span>
        </a>

        {/* 桌面导航 */}
        <nav className="hidden md:flex items-center gap-7" aria-label="主导航">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 右侧操作 */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={SITE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs font-mono text-zinc-300 hover:border-white/20 hover:bg-white/[0.05] hover:text-white transition-colors"
          >
            <Github size={14} />
            GitHub
          </a>
          <button
            type="button"
            onClick={() => onOpenWechat()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-950 hover:bg-white transition-colors cursor-pointer"
          >
            <QrCode size={14} />
            公众号
          </button>
        </div>

        {/* 移动端菜单按钮 */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-zinc-100 transition-colors cursor-pointer"
          aria-label={mobileOpen ? "关闭导航菜单" : "打开导航菜单"}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* 移动端展开菜单 */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#09090b]/95 px-6 py-4">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm text-zinc-300 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex items-center gap-2.5 border-t border-white/[0.08] pt-4">
            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2 text-xs font-mono text-zinc-200"
            >
              <Github size={14} />
              GitHub
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenWechat();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-100 py-2 text-xs font-medium text-zinc-950 cursor-pointer"
            >
              <QrCode size={14} />
              关注公众号
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
