"use client";

import { Card } from "@canon-lock/ui/lib/card";

export function ResourcesTab() {
  return (
    <div className="space-y-6">
      <Card variant="workspace" className="p-6">
        <div className="sm-h3 mb-4">Resources & Documentation</div>
        <ul className="space-y-2 text-sm">
          <li>
            <a href="#" className="text-cyan-400 hover:underline">Tutorial</a> — docs/TUTORIAL.md
          </li>
          <li>
            <a href="#" className="text-cyan-400 hover:underline">Function test</a> — docs/FUNCTION_TEST.md
          </li>
          <li>
            <a href="#" className="text-cyan-400 hover:underline">Project format</a> — docs/PROJECT_FORMAT.md
          </li>
          <li>
            <a href="https://fountain.io/syntax" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
              Fountain syntax
            </a>
          </li>
          <li className="sm-body">Story structure guidance</li>
          <li className="sm-body">Storyboard guidance</li>
          <li className="sm-body">Writing tools guidance</li>
          <li className="sm-body">Drift rules documentation</li>
          <li className="sm-body">Canon constitution guide</li>
          <li className="sm-body">Prompt formatting guide</li>
          <li className="sm-body">Asset / export guide</li>
          <li className="sm-body">AI usage notes</li>
          <li className="sm-body">Troubleshooting panel</li>
        </ul>
      </Card>
    </div>
  );
}
