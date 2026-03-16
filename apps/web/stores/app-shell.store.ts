import { create } from "zustand";
import type { ProjectSection } from "@canon-lock/core";

export type MainTab =
  | "summary"
  | "workspace"
  | "storyboard"
  | "screenplay"
  | "storyline"
  | "ai-assistant"
  | "resources";

interface AppShellState {
  projectId?: string;
  activeTab: MainTab;
  activeSection: ProjectSection;
  selectedObjectId?: string;
  selectedObjectType?: ProjectSection | "project";
  modals: Record<string, boolean>;
  setProjectId: (projectId: string | undefined) => void;
  setActiveTab: (tab: MainTab) => void;
  setActiveSection: (section: ProjectSection) => void;
  selectObject: (type: AppShellState["selectedObjectType"], id?: string) => void;
  openModal: (key: string) => void;
  closeModal: (key: string) => void;
}

export const useAppShellStore = create<AppShellState>((set) => ({
  activeTab: "summary",
  activeSection: "characters",
  modals: {},
  setProjectId: (projectId) => set({ projectId }),
  setActiveTab: (activeTab) => set({ activeTab }),
  setActiveSection: (activeSection) =>
    set({ activeSection, selectedObjectId: undefined }),
  selectObject: (selectedObjectType, selectedObjectId) =>
    set({ selectedObjectType, selectedObjectId }),
  openModal: (key) =>
    set((state) => ({ modals: { ...state.modals, [key]: true } })),
  closeModal: (key) =>
    set((state) => ({ modals: { ...state.modals, [key]: false } })),
}));
