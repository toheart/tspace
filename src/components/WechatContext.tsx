"use client";

import { createContext, useContext } from "react";

interface WechatModalContextValue {
  openWechat: (contextTitle?: string) => void;
}

const WechatModalContext = createContext<WechatModalContextValue>({
  openWechat: () => {},
});

export function WechatModalProvider({
  onOpen,
  children,
}: {
  onOpen: (contextTitle?: string) => void;
  children: React.ReactNode;
}) {
  return (
    <WechatModalContext.Provider value={{ openWechat: onOpen }}>
      {children}
    </WechatModalContext.Provider>
  );
}

export function useWechatModal() {
  return useContext(WechatModalContext);
}
