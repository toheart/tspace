import type { Metadata } from "next";
import { SITE_META } from "@/data/profile";
import SiteFrame from "@/components/SiteFrame";
import "./globals.css";

export const metadata: Metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
  keywords: [
    "Levi.Tang",
    "小唐的技术日志",
    "AI 辅助编码工程化",
    "Go 后端架构",
    "云原生",
    "Kubernetes",
    "DDD",
    "OpenSpec",
    "MCP",
    "Skill",
    "GoAnalysis",
    "CoCursor",
  ],
  openGraph: {
    title: SITE_META.title,
    description: SITE_META.description,
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="antialiased">
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
