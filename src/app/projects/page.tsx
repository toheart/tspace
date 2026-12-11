import type { Metadata } from "next";
import { TRACKED_REPOS } from "@/data/projects";
import { fetchGitHubStars } from "@/lib/github";
import Projects from "@/components/Projects";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "开源工具 — Levi.Tang",
  description:
    "Go 调用链分析、Cursor 协作工具、OpenSpec 全栈脚手架及专栏配套实战项目。",
};

export default async function ProjectsPage() {
  const stars = await fetchGitHubStars(TRACKED_REPOS);
  return <Projects stars={stars} />;
}
