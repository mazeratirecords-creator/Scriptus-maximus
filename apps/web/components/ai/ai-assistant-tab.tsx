"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  const [messages, setMessages] = useState<
    Array<{ role: "user" | "assistant"; content: string }>
  >([]);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof chatEndRef.current?.scrollIntoView === "function") {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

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
      setError("Select a project first so AI can use your project context.");
      return;
    }

    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);

    try {
      const res = await ai.mutateAsync({
        prompt: trimmed,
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

  const handleChatSubmit = () => {
    const text = chatInput;
    setChatInput("");
    runSuggest(text);
  };

  return (
    <div className="space-y-6">
      <Card variant="imperial" className="p-6">
        <div className="mb-5 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--sm-accent-gold-soft)] bg-gradient-to-br from-[var(--sm-accent-gold-soft)] to-[var(--sm-accent-blue-soft)]">
            <img
              src="/ui/aurelius/aurelius-glyph.svg"
              alt=""
              className="h-8 w-8 opacity-90"
            />
          </div>
          <div>
            <div className="sm-h3 font-roman">AI Assistant</div>
            <p className="sm-body">
              Canon-safe project suggestions, character and scene tools.
            </p>
          </div>
        </div>

        <div className="mb-5 grid gap-4 sm:grid-cols-2">
          <Card variant="container" className="p-4">
            <div className="sm-h3 mb-2">Project Prompt Generator</div>
            <Textarea
              className="mb-2 min-h-[80px]"
              placeholder="Paste or type project prompt..."
              disabled
            />
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" disabled size="sm">
                Generate project
              </Button>
              <Button variant="ghost" disabled size="sm">
                Save to draft
              </Button>
            </div>
            <div className="mt-2 text-[10px] text-neutral-600">
              Not wired yet. Use the suggestion prompt below.
            </div>
          </Card>

          <Card variant="container" className="p-4">
            <div className="sm-h3 mb-2">Character Prompt Generator</div>
            <Textarea
              className="mb-2 min-h-[80px]"
              placeholder="Character prompt..."
              disabled
            />
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" disabled size="sm">
                Generate character
              </Button>
              <Button variant="ghost" disabled size="sm">
                Save draft
              </Button>
            </div>
            <div className="mt-2 text-[10px] text-neutral-600">
              Not wired yet. Use the suggestion prompt below.
            </div>
          </Card>
        </div>

        <Card variant="container" className="p-4">
          <div className="sm-h3 mb-2">What do you need help with?</div>
          <Textarea
            className="mb-3 min-h-[72px]"
            placeholder="Ask for suggestions about your story, characters, scenes..."
            value={helpPrompt}
            onChange={(e) => setHelpPrompt(e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            <Button
              variant="primary"
              onClick={() => runSuggest(helpPrompt)}
              loading={ai.isPending}
              disabled={!helpPrompt.trim()}
            >
              Get suggestion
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
      </Card>

      <Card variant="workspace" className="p-4">
        <div className="sm-h3 mb-3 font-roman">AI Dialogue</div>
        <div className="sm-card-container mb-3 max-h-[400px] min-h-[120px] overflow-y-auto p-3 text-sm">
          {messages.length === 0 ? (
            <div className="flex h-full min-h-[100px] items-center justify-center text-[var(--sm-text-muted)]">
              Ask a question above to start a conversation.
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((m, idx) => (
                <div
                  key={`${m.role}-${idx}`}
                  className={`rounded-xl p-3 ${
                    m.role === "user"
                      ? "bg-[var(--sm-accent-blue-soft)] border border-[rgba(78,162,255,0.12)] text-[var(--sm-text-strong)]"
                      : "bg-[var(--sm-accent-gold-soft)] border border-[rgba(201,162,91,0.12)] text-[var(--sm-text-strong)]"
                  }`}
                >
                  <div className="mb-1 sm-meta">
                    {m.role === "user" ? "You" : "Scriptus Maximus AI"}
                  </div>
                  <div className="whitespace-pre-wrap text-sm text-[var(--sm-text-soft)]">{m.content}</div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <Input
            className="flex-1"
            placeholder="Type a message..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && chatInput.trim()) {
                e.preventDefault();
                handleChatSubmit();
              }
            }}
          />
          <Button
            variant="primary"
            onClick={handleChatSubmit}
            loading={ai.isPending}
            disabled={!chatInput.trim()}
          >
            Send
          </Button>
        </div>
      </Card>
    </div>
  );
}
