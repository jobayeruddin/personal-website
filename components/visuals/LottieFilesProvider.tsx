"use client";

import { createContext, useContext, ReactNode } from "react";

interface LottieFilesContextValue {
  files: string[];
}

const LottieFilesContext = createContext<LottieFilesContextValue>({ files: [] });

export function LottieFilesProvider({
  children,
  files,
}: {
  children: ReactNode;
  files: string[];
}) {
  return (
    <LottieFilesContext.Provider value={{ files }}>
      {children}
    </LottieFilesContext.Provider>
  );
}

export function useLottieFiles(): LottieFilesContextValue {
  return useContext(LottieFilesContext);
}