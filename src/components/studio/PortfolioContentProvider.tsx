"use client";

import { createContext, useContext, type ReactNode } from "react";
import { defaultPortfolioContent, type PortfolioContent } from "@/lib/data";

const PortfolioContentContext = createContext<PortfolioContent>(defaultPortfolioContent);

export function PortfolioContentProvider({
  content,
  children,
}: {
  content: PortfolioContent;
  children: ReactNode;
}) {
  return (
    <PortfolioContentContext.Provider value={content}>
      {children}
    </PortfolioContentContext.Provider>
  );
}

export function usePortfolioContent() {
  return useContext(PortfolioContentContext);
}
