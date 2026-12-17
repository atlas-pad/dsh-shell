import type { ReactNode, RefObject } from "react";
import {
  ArrowUp,
  Blocks,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
  LayoutGrid,
  ListChecks,
  Loader2,
  PanelLeft,
  PanelRight,
  Plus,
  Settings,
  Shield,
  SquarePen,
  Terminal,
  X,
} from "lucide-react";
import "./dsh-shell.css";

export interface DshShellChrome {
  newSession?: string;
  plugins?: string;
  schedules?: string;
  more?: string;
  settings: string;
  composerPlaceholder: string;
  updating: string;
}

export interface DshShellThread {
  id: string;
  title: string;
  active: boolean;
  onSelect?: () => void;
}

export interface DshShellTab {
  id: string;
  brand?: string;
  title: string;
  active: boolean;
  onSelect?: () => void;
}

export interface DshShellProps {
  sectionId: string;
  headingId: string;
  sectionClassName?: string;
  windowClassName?: string;
  eyebrow?: string;
  title?: string;
  introAction?: ReactNode;
  chrome: DshShellChrome;
  threads: readonly DshShellThread[];
  chatTitle: string;
  folderName: string;
  panelOpen: boolean;
  sidebarCollapsed: boolean;
  onSidebarCollapsedChange: (collapsed: boolean) => void;
  mobilePane: "chat" | "board";
  onMobilePaneChange: (pane: "chat" | "board") => void;
  extraChatActions?: ReactNode;
  messagesRef: RefObject<HTMLDivElement | null>;
  messages: ReactNode;
  composerState: "ready" | "working" | "idle";
  composerContent?: ReactNode;
  sendAriaLabel?: string;
  onSend?: () => void;
  atlasTabs: readonly DshShellTab[];
  atlasTabsAriaLabel?: string;
  atlasUpdating?: boolean;
  canvasStageRef?: RefObject<HTMLDivElement | null>;
  atlasStageContent: ReactNode;
  cursor?: { left: string; top: string } | null;
  windowDataAttrs?: Record<string, string | number | undefined>;
  brandName?: string;
  brandBadge?: string;
  brandIcon?: ReactNode;
  modelLabel?: string;
  permissionLabel?: string;
  panelBrand?: string;
  cursorLabel?: string;
  cursorIcon?: ReactNode;
  completionBanner?: ReactNode;
}

function DefaultDshMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect width="20" height="20" rx="6" fill="#4176E6" />
      <path
        d="M5.5 10.5C6.8 8.2 8.7 7 11.1 7C12.7 7 14 7.8 14.8 9.1C13.6 11.7 11.4 13 8.8 13C7.3 13 6.2 12.1 5.5 10.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function DshToolRow({
  summary,
  done,
}: {
  summary: string;
  done: boolean;
}) {
  return (
    <div className={`codex-demo-tool-row${done ? " done" : " running"}`}>
      {done ? (
        <Check
          size={13}
          className="codex-demo-tool-icon done"
          aria-hidden="true"
        />
      ) : (
        <Loader2
          size={13}
          className="codex-demo-tool-icon spin"
          aria-hidden="true"
        />
      )}
      <span className="codex-demo-tool-summary">{summary}</span>
      <ChevronRight
        size={12}
        className="codex-demo-tool-chevron"
        aria-hidden="true"
      />
    </div>
  );
}

export function DshShell({
  sectionId,
  headingId,
  sectionClassName = "codex-demo-section",
  windowClassName = "",
  eyebrow,
  title,
  introAction,
  chrome,
  threads,
  chatTitle,
  folderName,
  panelOpen,
  sidebarCollapsed,
  onSidebarCollapsedChange,
  mobilePane,
  onMobilePaneChange,
  extraChatActions,
  messagesRef,
  messages,
  composerState,
  composerContent,
  sendAriaLabel = "Send message",
  onSend,
  atlasTabs,
  atlasTabsAriaLabel = "Side panel tabs",
  atlasUpdating = false,
  canvasStageRef,
  atlasStageContent,
  cursor,
  windowDataAttrs,
  brandName = "DSH",
  brandBadge = "dsh",
  brandIcon,
  modelLabel = "DeepSeek",
  permissionLabel = "Default",
  panelBrand = "App",
  cursorLabel,
  cursorIcon,
  completionBanner,
}: DshShellProps) {
  const resolvedBrandIcon = brandIcon ?? <DefaultDshMark />;
  const resolvedCursorLabel = cursorLabel ?? brandName;
  const resolvedCursorIcon = cursorIcon ?? resolvedBrandIcon;

  return (
    <section
      id={sectionId}
      className={sectionClassName}
      aria-labelledby={headingId}
    >
      {(eyebrow || title) && (
        <div className="codex-demo-intro">
          <div>
            {eyebrow && <p className="welcome-eyebrow">{eyebrow}</p>}
            {title && <h2 id={headingId}>{title}</h2>}
          </div>
          {introAction}
        </div>
      )}

      <div className="codex-demo-window-wrap">
        <div
          className={`codex-demo-window dsh-shell-window${windowClassName ? ` ${windowClassName}` : ""}${panelOpen ? " panel-open" : ""}${sidebarCollapsed ? " sidebar-collapsed" : ""}`}
          data-client="dsh"
          data-mobile-pane={mobilePane}
          {...windowDataAttrs}
        >
          <div className="codex-demo-body dsh-body">
            <aside
              className={`codex-demo-sidebar dsh-sidebar${sidebarCollapsed ? " collapsed" : ""}`}
              aria-label={`${brandName} sidebar`}
            >
              {sidebarCollapsed ? (
                <>
                  <div className="dsh-rail-top">
                    <button
                      type="button"
                      className="dsh-rail-brand-btn"
                      onClick={() => onSidebarCollapsedChange(false)}
                      aria-label="Expand sidebar"
                      title="Expand sidebar"
                    >
                      {resolvedBrandIcon}
                    </button>
                  </div>

                  <nav className="dsh-rail-nav" aria-label="Workspace">
                    <span className="dsh-rail-item" aria-hidden="true">
                      <SquarePen size={16} />
                    </span>
                    <span className="dsh-rail-item" aria-hidden="true">
                      <Blocks size={16} />
                    </span>
                    <span className="dsh-rail-item" aria-hidden="true">
                      <CalendarClock size={16} />
                    </span>
                    <span className="dsh-rail-item active" aria-hidden="true">
                      <Folder size={16} />
                    </span>
                  </nav>

                  <div className="dsh-rail-bottom" aria-hidden="true">
                    <span className="dsh-rail-item">
                      <Settings size={16} />
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="dsh-logo-row">
                    <div className="dsh-brand-identity">
                      {resolvedBrandIcon}
                      <span className="dsh-brand-name">{brandName}</span>
                      {brandBadge && (
                        <span className="dsh-brand-badge">{brandBadge}</span>
                      )}
                    </div>
                    <button
                      type="button"
                      className="dsh-icon-btn"
                      onClick={() => onSidebarCollapsedChange(true)}
                      aria-label="Collapse sidebar"
                      title="Collapse sidebar"
                    >
                      <PanelLeft size={15} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="dsh-new-session" aria-hidden="true">
                    <SquarePen size={14} />
                    <span>{chrome.newSession ?? "New Session"}</span>
                  </div>

                  <nav className="dsh-panel-list" aria-label="Workspace">
                    <div className="dsh-panel-row">
                      <Blocks size={14} aria-hidden="true" />
                      <span>{chrome.plugins ?? "Plugins"}</span>
                    </div>
                    <div className="dsh-panel-row">
                      <CalendarClock size={14} aria-hidden="true" />
                      <span>{chrome.schedules ?? "Schedules"}</span>
                    </div>
                    <div className="dsh-panel-row">
                      <LayoutGrid size={14} aria-hidden="true" />
                      <span>{chrome.more ?? "More"}</span>
                    </div>
                  </nav>

                  <div className="dsh-workspace-group">
                    <div className="dsh-workspace-head">
                      <Folder size={13} aria-hidden="true" />
                      <span>{folderName}</span>
                    </div>
                    <ul className="dsh-session-list">
                      {threads.map((item) => (
                        <li key={item.id}>
                          {item.onSelect ? (
                            <button
                              type="button"
                              className={`dsh-session-item${item.active ? " active" : ""}`}
                              aria-current={item.active ? "true" : undefined}
                              onClick={item.onSelect}
                            >
                              <span className="dsh-session-title">
                                {item.title}
                              </span>
                            </button>
                          ) : (
                            <div
                              className={`dsh-session-item${item.active ? " active" : ""}`}
                            >
                              <span className="dsh-session-title">
                                {item.title}
                              </span>
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="dsh-sidebar-footer">
                    <div className="dsh-panel-row">
                      <Settings size={14} aria-hidden="true" />
                      <span>{chrome.settings}</span>
                    </div>
                  </div>
                </>
              )}
            </aside>

            <div
              className="codex-demo-chat dsh-chat"
              aria-label={`${brandName} conversation`}
            >
              <header className="dsh-chat-header">
                <div className="dsh-crumbs">
                  <span className="dsh-crumb-root">{folderName}</span>
                  <span className="dsh-crumb-sep" aria-hidden="true">
                    /
                  </span>
                  <span className="dsh-crumb-current">{chatTitle}</span>
                </div>

                <div className="dsh-header-actions">
                  {panelOpen && (
                    <div
                      className="codex-demo-mobile-switch dsh-mobile-switch"
                      role="tablist"
                      aria-label="View pane"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mobilePane === "chat"}
                        className={mobilePane === "chat" ? "active" : ""}
                        onClick={() => onMobilePaneChange("chat")}
                      >
                        Chat
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mobilePane === "board"}
                        className={mobilePane === "board" ? "active" : ""}
                        onClick={() => onMobilePaneChange("board")}
                      >
                        {panelBrand}
                      </button>
                    </div>
                  )}
                  {extraChatActions}
                  <span className="dsh-icon-btn is-static" aria-hidden="true">
                    <FolderOpen size={14} />
                  </span>
                  <span className="dsh-icon-btn is-static" aria-hidden="true">
                    <Terminal size={14} />
                  </span>
                  <span
                    className={`dsh-icon-btn is-static${panelOpen ? " active" : ""}`}
                    aria-hidden="true"
                  >
                    <PanelRight size={14} />
                  </span>
                </div>
              </header>

              <div
                ref={messagesRef}
                className="codex-demo-messages dsh-messages"
                tabIndex={0}
                aria-label="Conversation transcript"
              >
                <div className="codex-demo-messages-inner">{messages}</div>
              </div>

              <div className="dsh-composer-wrap">
                <div
                  className={`dsh-composer-card${composerState === "ready" ? " ready" : ""}`}
                >
                  {composerState === "ready" && composerContent ? (
                    <div className="dsh-composer-text">{composerContent}</div>
                  ) : (
                    <div className="dsh-composer-placeholder">
                      {chrome.composerPlaceholder}
                    </div>
                  )}

                  <div className="dsh-composer-row">
                    <div className="dsh-composer-tools">
                      <span className="dsh-add-btn" aria-hidden="true">
                        <Plus size={13} />
                      </span>
                      <span className="dsh-mode-chip" aria-hidden="true">
                        <Shield size={12} />
                        <span>{permissionLabel}</span>
                        <ChevronDown size={11} />
                      </span>
                      <span className="dsh-mode-chip" aria-hidden="true">
                        <ListChecks size={12} />
                        <span>Plan</span>
                      </span>
                    </div>

                    <div className="dsh-composer-trailing">
                      <span className="dsh-model-chip" aria-hidden="true">
                        <span>{modelLabel}</span>
                        <ChevronDown size={11} />
                      </span>
                      <span
                        className="dsh-context-ring"
                        aria-hidden="true"
                        title="Context usage"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16">
                          <circle
                            cx="8"
                            cy="8"
                            r="5.5"
                            fill="none"
                            stroke="rgba(15, 17, 21, 0.12)"
                            strokeWidth="1.8"
                          />
                          <circle
                            cx="8"
                            cy="8"
                            r="5.5"
                            fill="none"
                            stroke="#4176e6"
                            strokeWidth="1.8"
                            strokeDasharray="34.5"
                            strokeDashoffset="26"
                            strokeLinecap="round"
                            transform="rotate(-90 8 8)"
                          />
                        </svg>
                      </span>
                      {composerState === "ready" && onSend ? (
                        <button
                          type="button"
                          className="codex-demo-send-btn dsh-send-btn codex-demo-target-ring"
                          aria-label={sendAriaLabel}
                          onClick={onSend}
                        >
                          <ArrowUp size={14} aria-hidden="true" />
                        </button>
                      ) : composerState === "working" ? (
                        <button
                          type="button"
                          className="codex-demo-send-btn dsh-send-btn working"
                          disabled
                          aria-label="Working"
                        >
                          <span className="dsh-stop-square" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="codex-demo-send-btn dsh-send-btn muted"
                          disabled
                          aria-label="Send message"
                        >
                          <ArrowUp size={14} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <section
              className={`codex-demo-atlas dsh-atlas${panelOpen ? " open" : ""}`}
              aria-label="Side panel"
              aria-hidden={!panelOpen}
            >
              <header className="dsh-dock-header">
                <div
                  className="dsh-dock-tabs"
                  role="tablist"
                  aria-label={atlasTabsAriaLabel}
                >
                  {atlasTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={tab.active}
                      className={`dsh-dock-tab${tab.active ? " active" : ""}`}
                      onClick={tab.onSelect}
                    >
                      <span className="dsh-dock-tab-brand">
                        {tab.brand ?? panelBrand}
                      </span>
                      <span className="dsh-dock-tab-title">{tab.title}</span>
                      <span className="dsh-dock-tab-close" aria-hidden="true">
                        <X size={11} />
                      </span>
                    </button>
                  ))}
                </div>
                {atlasUpdating && (
                  <span className="dsh-dock-status">{chrome.updating}</span>
                )}
                <span className="dsh-icon-btn is-static" aria-hidden="true">
                  <X size={13} />
                </span>
              </header>

              <div ref={canvasStageRef} className="codex-demo-canvas-stage">
                {atlasStageContent}

                {cursor && (
                  <div
                    className="codex-demo-cursor"
                    style={{ left: cursor.left, top: cursor.top }}
                    aria-hidden="true"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M2.5 1.5L13.5 7.2L8.1 8.8L6.2 14L2.5 1.5Z"
                        fill="#4176E6"
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="codex-demo-cursor-tag dsh-cursor-tag">
                      {resolvedCursorIcon}
                      <span>{resolvedCursorLabel}</span>
                    </span>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
        {completionBanner}
      </div>
    </section>
  );
}
