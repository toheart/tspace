"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SITE_META } from "@/data/profile";

interface WechatModalProps {
  open: boolean;
  contextTitle?: string;
  onClose: () => void;
}

export default function WechatModal({
  open,
  contextTitle,
  onClose,
}: WechatModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-[2px] p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="微信公众号二维码"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="relative w-full max-w-sm border border-line-strong bg-panel p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 顶部工程标尺 */}
            <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                WECHAT // CHANNEL
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-1 text-secondary hover:text-ink transition-colors cursor-pointer"
                aria-label="关闭弹窗"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mb-4">
              <h3 className="text-base font-semibold text-ink">
                {SITE_META.wechatName}
              </h3>
              {contextTitle ? (
                <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                  你正在查看：
                  <span className="text-ink">{contextTitle}</span>
                </p>
              ) : (
                <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                  {SITE_META.wechatDesc}
                </p>
              )}
            </div>

            <div className="flex justify-center border border-line bg-white p-3">
              <Image
                src="/wechat-qr.png"
                alt="小唐的技术日志 公众号二维码"
                width={224}
                height={224}
                priority
              />
            </div>

            <p className="mt-4 text-center font-mono text-[11px] text-muted">
              微信扫码关注 · 或搜索「{SITE_META.wechatName}」
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
