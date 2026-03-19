"use client";

import { GlobalHeader } from "@/components/header/global-header";
import { Sidebar } from "@/components/sidebar/sidebar";
import { MainTabs } from "@/components/shell/main-tabs";
import { GlobalModals } from "@/components/modals/global-modals";

export function AppShell() {
  return (
    <div className="sm-shell">
      <GlobalHeader />
      <div className="grid grid-cols-[320px_1fr] h-[calc(100vh-72px)]">
        <div className="overflow-y-auto border-r border-white/5">
          <Sidebar />
        </div>
        <main className="min-h-[calc(100vh-72px)] overflow-y-auto p-6">
          <MainTabs />
        </main>
      </div>
      <GlobalModals />
    </div>
  );
}
