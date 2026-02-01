"use client";

import { ThemeProvider } from "next-themes";
import React from "react";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      storageKey="theme"
      attribute={"data-theme"}
      defaultTheme="light"
      enableSystem
    >
      {children}
    </ThemeProvider>
  );
}
