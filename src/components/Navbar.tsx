"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Menu, QrCode, X } from "lucide-react";
import { SITE_META } from "@/data/profile";

const NAV_ITEMS = [
  { label: "00 首页", href: "/" },
  { label: "01 开源", href: "/projects" },
  { label: "02 16 讲专栏", href: "/course" },
  { label: "03 文章", href: "/writing" },
] as const;

interface NavbarProps {
  onOpenWechat: (contextTitle?: string) => void;
}

export default function Navbar({ onOpenWechat }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        {/* 品牌工程铭牌 */}
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 bg-accent transition-transform group-hover:scale-110" />
          <span className="font-mono text-sm font-semibold tracking-wider text-ink">
            {SITE_META.brand}
          </span>
          <span className="hidden sm:inline-block font-mono text-[11px] text-muted">
            / {SITE_META.brandSub}
          </span>
        </Link>

        {/* 桌面导航 */}
        <nav className="hidden md:flex items-center gap-1" aria-label="主导航">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "bg-raised text-ink border border-line-strong"
                    : "text-secondary hover:text-ink border border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* 右侧直达 */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={SITE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-line bg-panel px-2.5 py-1.5 font-mono text-xs text-secondary hover:border-line-strong hover:text-ink transition-colors"
          >
            <Github size={13} />
            @toheart
          </a>
          <button
            type="button"
            onClick={() => onOpenWechat()}
            className="inline-flex items-center gap-1.5 bg-raised px-3 py-1.5 font-mono text-xs font-medium text-ink hover:text-accent transition-colors cursor-pointer"
          >
            <QrCode size={13} />
            公众号
          </button>
        </div>

        {/* 移动端菜单按钮 */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden border border-line p-1.5 text-secondary hover:text-ink cursor-pointer"
          aria-label={mobileOpen ? "关闭导航菜单" : "打开导航菜单"}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* 移动端展开菜单 */}
      {mobileOpen && (
        <div className="md:hidden border-t border-line bg-canvas px-6 py-4">
          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2 font-mono text-xs ${
                    active
                      ? "border border-line-strong bg-raised text-ink"
                      : "text-secondary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex items-center gap-2 border-t border-line pt-4">
            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 border border-line py-2 font-mono text-xs text-ink"
            >
              <Github size={13} />
              GitHub
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenWechat();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-raised py-2 font-mono text-xs font-medium text-ink cursor-pointer"
            >
              <QrCode size={13} />
              关注公众号
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
