import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DshShell, DshToolRow } from "../dist/index.js";

test("DshShell built artifact renders light DSH-style chrome without product coupling", () => {
  assert.ok(fs.existsSync(new URL("../dist/style.css", import.meta.url)));
  assert.ok(fs.existsSync(new URL("../dist/index.d.ts", import.meta.url)));

  const html = renderToStaticMarkup(
    React.createElement(DshShell, {
      sectionId: "demo",
      headingId: "demo-heading",
      chrome: {
        settings: "Settings",
        composerPlaceholder: "Ask for follow-up changes...",
        updating: "Updating...",
      },
      threads: [{ id: "t1", title: "Audit design tokens", active: true }],
      chatTitle: "Audit design tokens",
      folderName: "workspace",
      panelOpen: true,
      sidebarCollapsed: false,
      onSidebarCollapsedChange: () => {},
      mobilePane: "chat",
      onMobilePaneChange: () => {},
      messagesRef: { current: null },
      messages: React.createElement(DshToolRow, {
        summary: "Updated side panel",
        done: true,
      }),
      composerState: "ready",
      composerContent: "Compare the two palettes",
      onSend: () => {},
      atlasTabs: [{ id: "tab-1", brand: "Preview", title: "Tokens", active: true }],
      atlasStageContent: React.createElement("div", null, "Live stage"),
    }),
  );

  assert.match(html, /dsh-shell-window/);
  assert.match(html, /DSH conversation/);
  assert.match(html, /New Session/);
  assert.match(html, /Updated side panel/);
  assert.doesNotMatch(html, /\/mcp-clients\//);
  assert.doesNotMatch(html, /Atlas/);
});
