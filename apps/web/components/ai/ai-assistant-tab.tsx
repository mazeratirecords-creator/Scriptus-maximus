"use client";

import { Button } from "@canon-lock/ui/lib/button";
import { Card } from "@canon-lock/ui/lib/card";
import { Input, Textarea } from "@canon-lock/ui/lib/input";

export function AIAssistantTab() {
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
            />
            <div className="flex flex-wrap gap-2">
              <Button variant="primary">Generate project structure</Button>
              <Button variant="ghost">Save to draft</Button>
            </div>
          </Card>
          <Card variant="container" className="p-4">
            <div className="sm-h3 mb-2">Character Prompt Generator</div>
            <Textarea
              className="mb-2 min-h-[80px]"
              placeholder="Character prompt…"
            />
            <div className="flex flex-wrap gap-2">
              <Button variant="primary">Generate character</Button>
              <Button variant="ghost">Save draft</Button>
            </div>
          </Card>
        </div>

        <Card variant="container" className="mb-4 p-4">
          <div className="sm-h3 mb-2">What do you need help with?</div>
          <Textarea
            className="mb-2 min-h-[72px]"
            placeholder="Ask for suggestions…"
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="primary">Get suggestion</Button>
            <Button variant="ghost">Copy prompt for ChatGPT</Button>
          </div>
        </Card>

        {/* Server-side OpenAI key is configured in apps/api/.env; no client field needed. */}
      </Card>

      <Card variant="workspace" className="p-4">
        <div className="sm-h3 mb-2">AI Dialogue</div>
        <div className="mb-2 min-h-[120px] rounded-lg bg-white/5 p-3 text-sm text-neutral-400">
          Messages appear here
        </div>
        <div className="flex gap-2">
          <Input
            className="flex-1"
            placeholder="Type a message…"
          />
          <Button variant="primary">Send</Button>
        </div>
      </Card>
    </div>
  );
}
