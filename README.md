# dsh-ui-shell

Standalone, interactive **DSH-style** light desktop/web demo shell for React.

Showcase your web app, MCP App side panel, or plugin workflow inside a clean DSH-inspired interface right on your landing page or docs—zero backend and zero live LLM calls required.

## Install

```bash
npm install dsh-ui-shell lucide-react
```

## Quick Start

```tsx
import { useRef, useState } from "react";
import { DshShell, DshToolRow } from "dsh-ui-shell";
import "dsh-ui-shell/style.css";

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
