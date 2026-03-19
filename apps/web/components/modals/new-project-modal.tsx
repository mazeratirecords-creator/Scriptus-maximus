"use client";

import { useEffect, useRef, useState } from "react";
import { useCreateProject } from "@/hooks/use-project-actions";
import { useAppShellStore } from "@/stores/app-shell.store";
import { Button } from "@canon-lock/ui/lib/button";
import { Input, Textarea } from "@canon-lock/ui/lib/input";

interface NewProjectModalProps {
  onClose: () => void;
}

export function NewProjectModal({ onClose }: NewProjectModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const setProjectId = useAppShellStore((s) => s.setProjectId);
  const createProject = useCreateProject();
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    nameRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleCreate = async () => {
    if (!name.trim()) return;
    try {
      const created = await createProject.mutateAsync({
        name: name.trim(),
        description: description.trim() || undefined,
      });
      const id = (created as { id?: string }).id;
      if (id) setProjectId(id);
      onClose();
    } catch (e) {
      console.error(e);
    }
  };

  const onBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="sm-modal-overlay" onMouseDown={onBackdrop} role="dialog" aria-modal="true">
      <div className="sm-modal-panel max-w-lg p-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="sm-h2 font-roman">New project</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="sm-meta mb-1.5 block">
              Name (required)
            </label>
            <Input
              ref={nameRef}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Project name"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCreate();
              }}
            />
          </div>
          <div>
            <label className="sm-meta mb-1.5 block">
              Description
            </label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[100px]"
              placeholder="Brief description of your project"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleCreate}
            loading={createProject.isPending}
            disabled={!name.trim()}
          >
            Create
          </Button>
        </div>
      </div>
    </div>
  );
}
