"use client";

import { GlobalHeader } from "@/components/header/global-header";
import { Sidebar } from "@/components/sidebar/sidebar";
import { MainTabs } from "@/components/shell/main-tabs";
import { GlobalModals } from "@/components/modals/global-modals";

export function AppShell() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <GlobalHeader />
      <div className="grid grid-cols-[320px_1fr]">
        <Sidebar />
        <main className="min-h-[calc(100vh-72px)] p-4">
          <MainTabs />
        </main>
      </div>
      <GlobalModals />
    </div>
  );
}
