"use client";

import { useCallback, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import CourseSection from "@/components/CourseSection";
import Projects from "@/components/Projects";
import Writing from "@/components/Writing";
import Principles from "@/components/Principles";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";
import WechatModal from "@/components/WechatModal";
import { sumStars, type RepoStats } from "@/lib/github";

interface SiteShellProps {
  stars: RepoStats;
}

export default function SiteShell({ stars }: SiteShellProps) {
  const [wechatOpen, setWechatOpen] = useState(false);
  const [wechatContext, setWechatContext] = useState<string | undefined>();

  const handleOpenWechat = useCallback((contextTitle?: string) => {
    setWechatContext(contextTitle);
    setWechatOpen(true);
  }, []);

  const handleCloseWechat = useCallback(() => {
    setWechatOpen(false);
  }, []);

  const totalStars = sumStars(stars);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar onOpenWechat={handleOpenWechat} />
      <main>
        <Hero totalStars={totalStars} />
        <Capabilities />
        <CourseSection onOpenWechat={handleOpenWechat} />
        <Projects stars={stars} />
        <Writing onOpenWechat={handleOpenWechat} />
        <Principles />
        <Connect totalStars={totalStars} onOpenWechat={handleOpenWechat} />
      </main>
      <Footer />
      <WechatModal
        open={wechatOpen}
        contextTitle={wechatContext}
        onClose={handleCloseWechat}
      />
    </div>
  );
}
