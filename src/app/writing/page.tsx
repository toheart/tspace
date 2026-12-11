import type { Metadata } from "next";
import Writing from "@/components/Writing";

export const metadata: Metadata = {
  title: "精选文章 — Levi.Tang",
  description:
    "21 篇精选技术长文与实战复盘：AI 工程化、Agent 工作流、Kubernetes 源码与 Go 架构实践。",
};

export default function WritingPage() {
  return <Writing />;
}
