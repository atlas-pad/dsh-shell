# dsh-ui-shell

[![npm version](https://img.shields.io/npm/v/@atlas-pad/dsh-shell?color=1f4d3a)](https://www.npmjs.com/package/@atlas-pad/dsh-shell) [![License: MIT](https://img.shields.io/badge/License-MIT-ffdc4a.svg)](./LICENSE) [![Live Demo](https://img.shields.io/badge/Live_Demo-atlaspad.ai-1f4d3a)](https://atlaspad.ai) [![Discord](https://img.shields.io/badge/Discord-Join-5865F2)](https://discord.gg/yRRkJKAUc)

Standalone, interactive **DSH-style** light desktop/web demo shell for React.

Showcase your web app, MCP App side panel, or plugin workflow inside a clean DSH-inspired interface right on your landing page or docs—zero backend and zero live LLM calls required.

## Install

```bash
npm install dsh-ui-shell lucide-react
```

## Quick Start

```tsx
import { useRef, useState } from "react";
import { DshShell, DshToolRow } from "@atlas-pad/dsh-shell";
import "@atlas-pad/dsh-shell/style.css";

export function Demo() {
  const messagesRef = useRef<HTMLDivElement>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mobilePane, setMobilePane] = useState<"chat" | "board">("chat");

  return (
    <DshShell
      sectionId="demo"
      headingId="demo-heading"
      chrome={{
        settings: "Settings",
        composerPlaceholder: "Ask for follow-up changes...",
        updating: "Updating...",
      }}
      threads={[{ id: "t1", title: "Review release checklist", active: true }]}
      chatTitle="Review release checklist"
      folderName="my-app"
      panelOpen={panelOpen}
      sidebarCollapsed={collapsed}
      onSidebarCollapsedChange={setCollapsed}
      mobilePane={mobilePane}
      onMobilePaneChange={setMobilePane}
      messagesRef={messagesRef}
      messages={<DshToolRow summary="Opened live preview" done />}
      composerState="ready"
      composerContent="Organize the launch blockers in the side panel."
      onSend={() => setPanelOpen(true)}
      atlasTabs={[{ id: "preview", brand: "MyApp", title: "Launch", active: true }]}
      atlasStageContent={<div>Your interactive React app goes here</div>}
    />
  );
}
```

## Brand Notice

`dsh-ui-shell` is an independent open-source UI shell inspired by the DSH (DeepSeek Harness) ecosystem. It uses the abbreviated `DSH` designation and neutral default artwork, and is not affiliated with or endorsed by DeepSeek.

## License

MIT
