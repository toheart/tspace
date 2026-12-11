"use client";

import { useCallback, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WechatModal from "@/components/WechatModal";
import { WechatModalProvider } from "@/components/WechatContext";

export default function SiteFrame({ children }: { children: React.ReactNode }) {
  const [wechatOpen, setWechatOpen] = useState(false);
  const [wechatContext, setWechatContext] = useState<string | undefined>();

  const handleOpenWechat = useCallback((contextTitle?: string) => {
    setWechatContext(contextTitle);
    setWechatOpen(true);
  }, []);

  const handleCloseWechat = useCallback(() => {
    setWechatOpen(false);
  }, []);

  return (
    <WechatModalProvider onOpen={handleOpenWechat}>
      <div className="flex min-h-screen flex-col bg-canvas text-ink">
        <Navbar onOpenWechat={handleOpenWechat} />
        <main className="flex-1">{children}</main>
        <Footer />
        <WechatModal
          open={wechatOpen}
          contextTitle={wechatContext}
          onClose={handleCloseWechat}
        />
      </div>
    </WechatModalProvider>
  );
}
