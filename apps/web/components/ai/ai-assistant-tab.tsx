"use client";

import { useMemo, useState } from "react";
import { useAppShellStore } from "@/stores/app-shell.store";
import { useProject } from "@/hooks/use-project";
import { Button } from "@canon-lock/ui/lib/button";
import { Card } from "@canon-lock/ui/lib/card";
import { Input, Textarea } from "@canon-lock/ui/lib/input";
import { useAiSuggest } from "@/hooks/use-project-actions";

export function AIAssistantTab() {
  const projectId = useAppShellStore((s) => s.projectId);
  const { data: project } = useProject(projectId);
  const ai = useAiSuggest();

  const [helpPrompt, setHelpPrompt] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>(
    [],
  );
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const projectContext = useMemo(() => {
    if (!project) return "";

    const lines: string[] = [];
    lines.push(`Project: ${project.name}`);
    if (project.description) lines.push(`Description: ${project.description}`);
    if (project.storylineSummary?.summary) {
      lines.push("Storyline summary:");
      lines.push(project.storylineSummary.summary);
    }

    if (project.characters?.length) {
      lines.push("\nCharacters:");
      project.characters.slice(0, 10).forEach((c) => {
        lines.push(
          `- ${c.name}${c.primaryMotivation ? ` | Motivation: ${c.primaryMotivation}` : ""}${
            c.internalConflict ? ` | Internal conflict: ${c.internalConflict}` : ""
          }`,
        );
      });
    }

    if (project.relationships?.length) {
      lines.push("\nRelationships:");
      project.relationships.slice(0, 10).forEach((r) => {
        lines.push(
          `- ${r.fromCharacterId} -> ${r.toCharacterId}${r.nature ? ` | ${r.nature}` : ""}`,
        );
      });
    }

    if (project.locations?.length) {
      lines.push("\nLocations:");
      project.locations.slice(0, 10).forEach((l) => {
        lines.push(`- ${l.name}${l.storyFunction ? ` | Function: ${l.storyFunction}` : ""}`);
      });
    }

    if (project.scenes?.length) {
      lines.push("\nScenes:");
      project.scenes.slice(0, 10).forEach((s) => {
        lines.push(
          `- ${s.sceneNumber}. ${s.title}${s.purpose ? ` | Purpose: ${s.purpose}` : ""}`,
        );
      });
    }

    if (project.tones?.length) {
      lines.push("\nTones:");
      project.tones.slice(0, 10).forEach((t) => {
        lines.push(`- ${t.toneName}${t.toneDescription ? ` | ${t.toneDescription}` : ""}`);
      });
    }

    return lines.join("\n");
  }, [project]);

  const friendlyError = (message: string) => {
    if (message.includes("OPENAI_API_KEY")) {
      return "AI is not configured. Add OPENAI_API_KEY to the API environment.";
    }
    return message;
  };

  const runSuggest = async (userText: string) => {
    const trimmed = userText.trim();
    if (!trimmed) return;
    setError(null);
    setCopied(false);

    if (!projectId) {
      setError("Select a project first so AI can use your current project context.");
      return;
    }

    const userMessage = trimmed;
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);

    try {
      const res = await ai.mutateAsync({
        prompt: userMessage,
        projectContext: projectContext || undefined,
      });
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: res.outputText },
      ]);
    } catch (e) {
      const message = e instanceof Error ? e.message : "AI request failed.";
      setError(friendlyError(message));
    }
  };

  const onCopyPrompt = async () => {
    try {
      if (!projectId) {
        setError("Select a project first.");
        return;
      }
      const fullPrompt = `Project context:\n${projectContext}\n\nRequest:\n${helpPrompt.trim()}`;
      await navigator.clipboard.writeText(fullPrompt);
      setCopied(true);
      setError(null);
    } catch (e) {
      const message = e instanceof Error ? e.message : "Copy failed.";
      setError(message);
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card variant="imperial" className="p-6">
        <div className="mb-4 flex items-center gap-4">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 ring-1 ring-white/10" />
          <div>
            <div className="sm-h3">AI Assistant</div>
            <p className="sm-body">
              Project prompt, character, scene, rewrite tools
            </p>
          </div>
        </div>

        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <Card variant="container" className="p-4">
            <div className="sm-h3 mb-2">Project Prompt Generator</div>
            <Textarea
              className="mb-2 min-h-[80px]"
              placeholder="Paste or type project prompt…"
              disabled
            />
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" disabled>
                Generate project structure
              </Button>
              <Button variant="ghost" disabled>
                Save to draft
              </Button>
            </div>
            <div className="mt-2 text-xs text-neutral-500">
              This generator is not wired in this build. Use the suggestion
              prompt below.
            </div>
          </Card>
          <Card variant="container" className="p-4">
            <div className="sm-h3 mb-2">Character Prompt Generator</div>
            <Textarea
              className="mb-2 min-h-[80px]"
              placeholder="Character prompt…"
              disabled
            />
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" disabled>
                Generate character
              </Button>
              <Button variant="ghost" disabled>
                Save draft
              </Button>
            </div>
            <div className="mt-2 text-xs text-neutral-500">
              This generator is not wired in this build. Use the suggestion
              prompt below.
            </div>
          </Card>
        </div>

        <Card variant="container" className="mb-4 p-4">
          <div className="sm-h3 mb-2">What do you need help with?</div>
          <Textarea
            className="mb-2 min-h-[72px]"
            placeholder="Ask for suggestions…"
            value={helpPrompt}
            onChange={(e) => setHelpPrompt(e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            <Button
              variant="primary"
              onClick={() => runSuggest(helpPrompt)}
              disabled={ai.isPending || !helpPrompt.trim()}
            >
              {ai.isPending ? "Thinking…" : "Get suggestion"}
            </Button>
            <Button
              variant="ghost"
              onClick={onCopyPrompt}
              disabled={!helpPrompt.trim() || ai.isPending}
            >
              {copied ? "Copied" : "Copy prompt for ChatGPT"}
            </Button>
          </div>

          {error && (
            <div className="mt-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-200">
              {error}
            </div>
          )}
        </Card>

        {/* Server-side OpenAI key is configured in apps/api/.env; no client field needed. */}
      </Card>

      <Card variant="workspace" className="p-4">
        <div className="sm-h3 mb-2">AI Dialogue</div>
        <div className="mb-2 min-h-[120px] rounded-lg bg-white/5 p-3 text-sm">
          {messages.length === 0 ? (
            <div className="text-neutral-500">
              Ask a question above to get a canon-first suggestion.
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((m, idx) => (
                <div
                  key={`${m.role}-${idx}`}
                  className={
                    m.role === "user"
                      ? "rounded-xl bg-white/5 p-3 text-neutral-100"
                      : "rounded-xl bg-white/10 p-3 text-neutral-200"
                  }
                >
                  <div className="text-xs text-neutral-400">
                    {m.role === "user" ? "You" : "Scriptus Maximus AI"}
                  </div>
                  <div className="mt-1 whitespace-pre-wrap">{m.content}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <Input
            className="flex-1"
            placeholder="Type a message…"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
          />
          <Button
            variant="primary"
            onClick={() => {
              const text = chatInput;
              setChatInput("");
              runSuggest(text);
            }}
            disabled={ai.isPending || !chatInput.trim()}
          >
            {ai.isPending ? "Sending…" : "Send"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
