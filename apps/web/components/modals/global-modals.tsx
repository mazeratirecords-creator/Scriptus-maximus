"use client";

import { useAppShellStore } from "@/stores/app-shell.store";
import { TutorialModal } from "./tutorial-modal";
import { CreateFromPromptModal } from "./create-from-prompt-modal";
import { NewProjectModal } from "./new-project-modal";
import { SystemsCheckModal } from "./systems-check-modal";
import {
  ExportFolderModal,
  ExportProjectModal,
  ImportFolderModal,
  ImportProjectModal,
} from "./export-import-modals";
import { AboutModal } from "./about-modal";

export function GlobalModals() {
  const modals = useAppShellStore((s) => s.modals);
  const closeModal = useAppShellStore((s) => s.closeModal);

  return (
    <>
      {modals["tutorial"] && (
        <TutorialModal onClose={() => closeModal("tutorial")} />
      )}
      {modals["create-from-prompt"] && (
        <CreateFromPromptModal
          onClose={() => closeModal("create-from-prompt")}
        />
      )}
      {modals["new-project"] && (
        <NewProjectModal onClose={() => closeModal("new-project")} />
      )}
      {modals["systems-check"] && (
        <SystemsCheckModal onClose={() => closeModal("systems-check")} />
      )}
      {modals["about"] && <AboutModal onClose={() => closeModal("about")} />}
      {modals["export-project"] && <ExportProjectModal />}
      {modals["import-project"] && <ImportProjectModal />}
      {modals["export-folder"] && <ExportFolderModal />}
      {modals["import-folder"] && <ImportFolderModal />}
    </>
  );
}
