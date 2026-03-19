"use client";

import { useState, useCallback } from "react";
import { GlobalHeader } from "@/components/header/global-header";
import { Sidebar } from "@/components/sidebar/sidebar";
import { MainTabs } from "@/components/shell/main-tabs";
import { GlobalModals } from "@/components/modals/global-modals";

export function AppShell({ children }: { children?: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const toggleSidebar = useCallback(() => setSidebarOpen((v) => !v), []);

  return (
    <div className="sm-shell">
      <GlobalHeader onToggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} />

      <div
        className={`grid h-[calc(100vh-64px)] transition-[grid-template-columns] duration-300 ${
          sidebarOpen ? "grid-cols-[300px_1fr]" : "grid-cols-[0px_1fr]"
        }`}
      >
        <div
          className={`sm-sidebar overflow-hidden transition-opacity duration-200 ${
            sidebarOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          style={{ padding: 0 }}
        >
          <div className="h-full w-[300px] overflow-y-auto">
            <Sidebar />
          </div>
        </div>

        <main className="sm-scroll-surface min-h-0 overflow-y-auto p-6">
          <MainTabs />
          {children}
        </main>
      </div>

      <GlobalModals />
    </div>
  );
}
