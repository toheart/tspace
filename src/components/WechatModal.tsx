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
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="微信公众号二维码"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-sm rounded-2xl border border-white/12 bg-[#131318] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-zinc-100 transition-colors cursor-pointer"
              aria-label="关闭弹窗"
            >
              <X size={18} />
            </button>

            <div className="mb-4 pr-6">
              <div className="font-mono text-xs text-sky-400 mb-1">
                WeChat Official Account
              </div>
              <h3 className="text-lg font-semibold text-zinc-100">
                {SITE_META.wechatName}
              </h3>
              {contextTitle ? (
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  扫码关注后可在公众号内阅读：
                  <span className="text-zinc-200">{contextTitle}</span>
                </p>
              ) : (
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {SITE_META.wechatDesc}
                </p>
              )}
            </div>

            <div className="flex justify-center rounded-xl bg-white p-3">
              <Image
                src="/wechat-qr.png"
                alt="小唐的技术日志 公众号二维码"
                width={240}
                height={240}
                className="rounded-lg"
                priority
              />
            </div>

            <p className="mt-4 text-center font-mono text-xs text-zinc-500">
              微信扫码关注 · 搜索「{SITE_META.wechatName}」亦可直达
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
