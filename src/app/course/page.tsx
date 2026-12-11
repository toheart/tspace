import type { Metadata } from "next";
import CourseSection from "@/components/CourseSection";

export const metadata: Metadata = {
  title: "16 讲实战专栏 — Levi.Tang",
  description:
    "《AI 辅助编码工程化》16 讲完整课程地图：从 AGENTS.md、DDD 分层、测试边界到跨 Agent Feature Pipeline。",
};

export default function CoursePage() {
  return <CourseSection />;
}
