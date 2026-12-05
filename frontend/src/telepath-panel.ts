import { translate, language, type Language } from "./localize";
import "./statistics-charts";
import { LitElement, css, html, type PropertyValues } from "lit";

interface HomeAssistant {
  themes?: object;
  language?: string;
  locale?: { language?: string };
  connected: boolean;
  connection: object;
  user: { id: string; is_admin?: boolean };
  callWS<T>(message: { type: string; [key: string]: unknown }): Promise<T>;
}
interface Category {
  color?: string | null;
  icon?: string;
  id: string;
  version: number;
  label: string;
  archived: number;
}
interface Signal {
  color?: string | null;
  category_id?: string | null;
  category_label?: string | null;
  id: string;
  version: number;
  label: string;
  message: string;
  icon: string;
  kind: "pulse";
  archived?: number;
  intensity_min?: number | null;
  intensity_max?: number | null;
}
interface Command {
  intensity?: number;
  command_id: string;
  signal_id: string;
  version: number;
}
interface SendResult {
  instance_id: string;
  persistence: "pending" | "persisted";
  notifications: Record<string, string>;
  error?: string;
}
interface Feedback {
  command: Command;
  busy: boolean;
  uncertain: boolean;
  result?: SendResult;
  message: string;
}
export interface PulseStatistics {
  total: number;
  sent: number;
  received: number;
  time_zone: string;
  heatmap?: { weekday: number; hour: number; count: number }[];
  timeline?: {
    timestamp: number;
    local_time: string;
    label: string;
    version: number;
    direction: "sent" | "received";
    intensity: number | null;
    intensity_min: number | null;
    intensity_max: number | null;
  }[];
  daily: { date: string; count: number }[];
  signals: {
    signal_id: string;
    version: number;
    label: string;
    category_label?: string | null;
    count: number;
    intensity_min: number | null;
    intensity_max: number | null;
    intensity_count: number;
    intensity_missing: number;
    intensity_mean: number | null;
  }[];
}
interface Preferences {
  favorites: string[];
  send_category: string;
  favorites_only: boolean;
}
interface Bootstrap {
  can_send?: boolean;
  participants?: { id: string; name: string }[];
  preferences?: Preferences;
  storage_state: string;
  backup_active: boolean;
  catalogue?: Signal[];
  categories?: Category[];
}

// getRandomValues also works on local HTTP origins where randomUUID may not.
function commandId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/** Pulse communication panel. Identity, message and routing remain server controlled. */
export class TelepathPanel extends LitElement {
  static properties = {
    historyBusy: { state: true },
    historyMessage: { state: true },
    debugOpen: { state: true },
    debugBusy: { state: true },
    debugMessage: { state: true },
    activeTab: { state: true },
    statistics: { state: true },
    statisticsMessage: { state: true },
    statisticsBusy: { state: true },
    hass: { attribute: false },
    status: { state: true },
    busy: { state: true },
    catalogue: { state: true },
    categories: { state: true },
    preferences: { state: true },
    preferencesBusy: { state: true },
    preferencesMessage: { state: true },
    feedback: { state: true },
    authorized: { state: true },
    intensities: { state: true },
    editing: { state: true },
    categoryEditing: { state: true },
    categoriesOpen: { state: true },
    saving: { state: true },
    drag: { state: true },
    dropTarget: { state: true },
    dropCategory: { state: true },
    editorMessage: { state: true },
  };
  private historyBusy = false;
  private historyMessage = "";
  private debugOpen = false;
  private debugBusy = false;
  private debugMessage = "";
  private canSend = true;
  private participants: { id: string; name: string }[] = [];
  private activeTab = "send";
  private statistics?: PulseStatistics;
  private statisticsMessage = "";
  private statisticsBusy = false;
  private statisticsRequest = 0;
  hass?: HomeAssistant;
  private editing: Signal | null | undefined;
  private duplicating = false;
  private categoryEditing: Category | null | undefined;
  private categoriesOpen = false;
  private saving = false;
  private dropTarget?: string;
  private dropCategory?: string;
  private drag?: {
    pointer: number;
    source: Signal;
    catalogue: Signal[];
    generation: number;
  };
  private pendingDrag?: {
    timer: ReturnType<typeof setTimeout>;
    pointer: number;
    x: number;
    y: number;
  };
  private dragTouchMove = {
    passive: false,
    handleEvent: (event: TouchEvent) => {
      if (this.drag) event.preventDefault();
    },
  };
  private cancelPendingDrag() {
    if (this.pendingDrag) clearTimeout(this.pendingDrag.timer);
    this.pendingDrag = undefined;
  }
  private editorMessage = "";
  private status = "";
  private busy = false;
  private generation = 0;
  private catalogue: Signal[] = [];
  private categories: Category[] = [];
  private preferences: Preferences = {
    favorites: [],
    send_category: "all",
    favorites_only: false,
  };
  private preferencesBusy = false;
  private preferencesMessage = "";
  private feedback: Record<string, Feedback> = {};
  private authorized = false;
  private intensities: Record<string, number | undefined> = {};
  private backupActive = false;
  private sessionConnection?: object;
  private sessionUser?: string;
  private panelResizeObserver?: ResizeObserver;
  private heightFrame?: number;
  private dialogTrigger?: HTMLElement;
  private touchPosition?: { x: number; y: number };
  private startPanelTouch = (event: TouchEvent) => {
    this.touchPosition =
      event.touches.length === 1
        ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
        : undefined;
  };
  private containPanelScroll(event: Event, deltaY: number) {
    if (!deltaY || !event.cancelable) return;
    // WKWebView can pan its outer document even with overscroll-behavior.
    // Let any nested scroller consume the gesture before blocking the edge.
    for (const element of event.composedPath()) {
      if (element === this) break;
      if (!(element instanceof HTMLElement)) continue;
      if (!/^(auto|scroll)$/.test(getComputedStyle(element).overflowY))
        continue;
      const remaining = element.scrollHeight - element.clientHeight;
      if (
        remaining > 0 &&
        (deltaY < 0 ? element.scrollTop > 0 : element.scrollTop < remaining - 1)
      )
        return;
    }
    event.preventDefault();
  }
  private movePanelTouch = (event: TouchEvent) => {
    if (event.touches.length !== 1 || !this.touchPosition) return;
    const touch = event.touches[0];
    const deltaY = this.touchPosition.y - touch.clientY;
    const deltaX = this.touchPosition.x - touch.clientX;
    this.touchPosition = { x: touch.clientX, y: touch.clientY };
    if (Math.abs(deltaY) > Math.abs(deltaX))
      this.containPanelScroll(event, deltaY);
  };
  private wheelPanel = (event: WheelEvent) => {
    if (!event.ctrlKey && Math.abs(event.deltaY) > Math.abs(event.deltaX))
      this.containPanelScroll(event, event.deltaY);
  };
  private updatePanelHeight = () => {
    cancelAnimationFrame(this.heightFrame ?? 0);
    this.heightFrame = requestAnimationFrame(() => {
      const viewport = window.visualViewport;
      // Use the layout position, not the scrolled visual position. WebViews can
      // pan the document when focusing controls; feeding that pan back into our
      // height makes the panel grow and triggers another scroll/resize cycle.
      const top = Math.max(
        0,
        this.getBoundingClientRect().top + window.scrollY,
      );
      const height = Math.max(
        0,
        (viewport?.height ?? window.innerHeight) - top,
      );
      const value = `${height}px`;
      if (this.style.getPropertyValue("--telepath-panel-height") !== value)
        this.style.setProperty("--telepath-panel-height", value);
    });
  };

  static styles = css`
    /* Fill the visible space below the panel's actual position in Home Assistant. */
    :host {
      display: grid;
      grid-template-rows: auto minmax(0, 1fr) auto;
      width: 100%;
      min-width: 0;
      height: var(--telepath-panel-height, 100dvh);
      overflow: hidden;
      overscroll-behavior: none;
      overflow-wrap: anywhere;
      color: var(--primary-text-color, #23343b);
      background: var(--primary-background-color, #f5f7f8);
      min-height: 0;
      --accent: var(--primary-color, #007d83);
    }
    * {
      box-sizing: border-box;
    }
    [hidden] {
      display: none !important;
    }
    header {
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 12px;
      height: var(--header-height, 56px);
      padding: 0 max(12px, env(safe-area-inset-right, 0px)) 0
        max(4px, env(safe-area-inset-left, 0px));
      background: var(--card-background-color, white);
      border-bottom: 1px solid var(--divider-color, #dce5e7);
    }
    header > div {
      min-width: 0;
    }
    header button {
      flex-shrink: 0;
      border: 0;
      background: transparent;
    }
    .menu-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      padding: 12px;
    }
    .menu-button svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    header span {
      font-size: var(--ha-font-size-s, 12px);
      color: var(--secondary-text-color, #627780);
    }
    h1 {
      font-size: 1.3rem;
      line-height: 1;
      letter-spacing: -0.03em;
      margin: 0;
    }
    main {
      min-height: 0;
      min-width: 0;
      width: 100%;
      /* Keep a scroll container even on short tabs (Send / Advanced), so
         touch scrolling cannot pan the surrounding Home Assistant page. */
      overflow-x: hidden;
      overflow-y: scroll;
      overscroll-behavior-y: none;
      scroll-padding-block: 20px;
      padding: 12px max(16px, env(safe-area-inset-right, 0px)) 24px
        max(16px, env(safe-area-inset-left, 0px));
    }
    h2 {
      font-size: clamp(1.5rem, 3vw, 2rem);
      letter-spacing: -0.035em;
      margin: 8px 0;
    }
    h3 {
      font-size: 1.05rem;
    }
    p {
      line-height: 1.6;
    }
    button {
      min-width: 44px;
      min-height: 44px;
      font: inherit;
      padding: 10px 16px;
      cursor: pointer;
      color: inherit;
      background: var(--card-background-color, white);
      border: 1px solid var(--divider-color, #dce5e7);
      border-radius: 12px;
      transition:
        background 0.15s,
        border-color 0.15s;
    }
    button:hover:not(:disabled) {
      border-color: var(--accent);
      background: color-mix(
        in srgb,
        var(--accent) 8%,
        var(--card-background-color, white)
      );
    }
    button.primary {
      background: var(--accent);
      color: var(--text-primary-color, white);
      border-color: var(--accent);
      font-weight: 600;
    }
    button.primary:hover:not(:disabled) {
      background: var(--accent);
      filter: brightness(0.94);
    }
    button:disabled {
      cursor: default;
      opacity: 0.55;
    }
    :is(button, input, textarea, select, summary):focus-visible {
      outline: 3px solid var(--accent);
      outline-offset: 3px;
    }
    .header-actions {
      margin-inline-start: auto;
      display: flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    .connection-indicator {
      display: grid;
      place-items: center;
      width: 32px;
      height: 44px;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
      border: 0;
    }
    .status-dot {
      display: inline-block;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--warning-color, #b97819);
    }
    .status-dot[data-ready="true"] {
      background: var(--success-color, #25866b);
    }
    .refresh {
      display: grid;
      place-items: center;
      width: 44px;
      padding: 10px;
      background: transparent;
      border-color: transparent;
    }
    .refresh svg {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    [role="tabpanel"],
    .statistics-content {
      min-width: 0;
    }
    nav {
      min-width: 0;
      display: flex;
      justify-content: center;
      gap: var(--ha-space-2, 8px);
      padding: 8px max(12px, env(safe-area-inset-right, 0px))
        max(8px, env(safe-area-inset-bottom, 0px))
        max(12px, env(safe-area-inset-left, 0px));
      border-top: 1px solid var(--divider-color, #dce5e7);
      background: var(--card-background-color, white);
      box-shadow: 0 -4px 20px #00000006;
      z-index: 1;
    }
    nav button {
      flex: 1;
      min-width: 0;
      max-width: 240px;
      min-height: 60px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      font-size: 0.75rem;
      background: transparent;
      border-color: transparent;
      color: var(--secondary-text-color, #627780);
      font-weight: 600;
    }
    nav svg {
      display: block;
      width: 24px;
      height: 24px;
      flex-shrink: 0;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    nav button[aria-selected="true"] {
      color: var(--accent);
      background: color-mix(in srgb, var(--accent) 10%, transparent);
    }
    .page-heading {
      padding-top: 16px;
    }
    .page-heading p {
      color: var(--secondary-text-color, #627780);
      margin: 8px 0;
    }
    .eyebrow {
      color: var(--accent);
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .heading-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    form {
      min-width: 0;
      margin: 20px 0;
      padding: 16px;
      background: var(--card-background-color, white);
      border: 1px solid var(--divider-color, #dce5e7);
      border-radius: var(--ha-card-border-radius, 12px);
    }
    form label {
      min-width: 0;
      display: grid;
      gap: 8px;
      margin: 12px 0;
      font-size: var(--ha-font-size-m, 14px);
    }
    input,
    textarea,
    select {
      box-sizing: border-box;
      min-width: 0;
      max-width: 100%;
      width: 100%;
      min-height: 44px;
      font: inherit;
      color: inherit;
      background: var(--card-background-color, white);
      border: 1px solid var(--divider-color, #dce5e7);
      border-radius: 10px;
      padding: var(--ha-space-3, 12px) var(--ha-space-4, 16px);
    }
    textarea {
      min-height: 100px;
      resize: vertical;
    }
    .statistics {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 16px;
      align-items: end;
    }
    .statistics label {
      margin: 0;
    }
    .statistics button,
    .heading-actions > button {
      width: 100%;
    }
    .signals {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
      gap: var(--ha-space-3, 12px);
      margin: 16px 0;
    }
    article {
      min-width: 0;
      padding: var(--ha-space-4, 16px);
      border: 1px solid var(--divider-color, #dce5e7);
      border-radius: var(--ha-card-border-radius, 12px);
      background: var(--card-background-color, white);
    }
    .signals > article {
      padding: 12px;
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .signals .preview {
      margin: 6px 0 0;
      font-size: var(--ha-font-size-s, 12px);
      line-height: 1.4;
    }
    .signals .signal-title {
      margin: 0;
      font-size: var(--ha-font-size-l, 16px);
    }
    .signals label {
      display: grid;
      gap: 4px;
      margin-top: 10px;
      font-size: var(--ha-font-size-s, 12px);
    }
    article.drop-target {
      outline: 3px solid var(--accent);
    }
    .send {
      display: flex;
      align-items: center;
      gap: var(--ha-space-3, 12px);
      width: 100%;
      text-align: left;
      font-weight: 600;
      font-size: var(--ha-font-size-l, 16px);
      padding: 0;
      border-color: transparent;
    }
    .send ha-icon,
    .signal-heading ha-icon {
      flex-shrink: 0;
      color: var(--secondary-text-color, #727272);
      background: color-mix(in srgb, currentColor 25%, #000);
      --mdc-icon-size: 20px;
      width: 20px;
      height: 20px;
      padding: 8px;
      border-radius: 10px;
      box-sizing: content-box;
    }
    .signal-heading {
      display: flex;
      gap: var(--ha-space-3, 12px);
      align-items: center;
    }
    .card-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ha-space-2, 8px);
      margin-top: 12px;
      padding-top: 10px;
      border-top: 1px solid var(--divider-color, #dce5e7);
    }
    .card-actions button {
      padding: 8px 12px;
      font-size: var(--ha-font-size-m, 14px);
    }
    .card-actions p {
      width: 100%;
      margin: 4px 0;
      font-size: var(--ha-font-size-s, 12px);
      color: var(--secondary-text-color, #627780);
    }
    .preview {
      font-size: var(--ha-font-size-m, 14px);
      color: var(--secondary-text-color, #627780);
      overflow-wrap: anywhere;
    }
    .feedback {
      font-size: var(--ha-font-size-m, 14px);
      padding: 12px;
      border-radius: 12px;
      background: var(--secondary-background-color, #eaf0f1);
    }
    .notice {
      color: var(--secondary-text-color, #627780);
      font-size: var(--ha-font-size-s, 12px);
    }
    details {
      padding: var(--ha-space-4, 16px);
      border: 1px solid var(--divider-color, #dce5e7);
      border-radius: 16px;
    }
    summary {
      cursor: pointer;
      min-height: 32px;
      font-weight: 600;
    }
    details article {
      margin-top: 12px;
    }
    .metrics {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    .metrics article {
      padding: 12px;
    }
    .metrics span {
      display: block;
      color: var(--secondary-text-color, #627780);
      font-size: var(--ha-font-size-s, 12px);
    }
    .metrics strong {
      display: block;
      color: var(--accent);
      font-size: clamp(1.4rem, 5vw, 2rem);
      margin-top: 8px;
    }
    .table-scroll {
      width: 100%;
      max-width: 100%;
      overflow: auto;
      overscroll-behavior-x: contain;
      border: 1px solid var(--divider-color, #dce5e7);
      border-radius: 16px;
      background: var(--card-background-color, white);
    }
    .daily-table {
      max-height: 360px;
    }
    table {
      min-width: 520px;
      width: 100%;
      border-collapse: collapse;
      font-size: var(--ha-font-size-m, 14px);
    }
    caption {
      text-align: left;
      padding: 16px;
      color: var(--secondary-text-color, #627780);
    }
    th,
    td {
      padding: var(--ha-space-4, 16px);
      text-align: left;
      border-bottom: 1px solid var(--divider-color, #dce5e7);
      overflow-wrap: anywhere;
    }
    meter {
      width: 100%;
      min-width: 64px;
      accent-color: var(--accent);
    }
    .empty-state {
      text-align: center;
      padding: 40px 24px;
      border: 1px dashed var(--divider-color, #dce5e7);
      border-radius: var(--ha-card-border-radius, 12px);
      color: var(--secondary-text-color, #627780);
    }
    nav {
      gap: 2px;
    }
    nav button {
      padding: 8px 6px;
    }
    @media (min-width: 700px) {
      main {
        padding: var(--ha-space-4, 16px) 32px 32px;
      }
      form {
        padding: 24px;
      }
      .statistics {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
      }
      .statistics button,
      .heading-actions > button {
        width: auto;
      }
      .metrics {
        gap: 16px;
      }
      .metrics article {
        padding: var(--ha-space-4, 16px);
      }
    }

    :host {
      font-family: var(
        --ha-font-family-body,
        var(--paper-font-body1_-_font-family, Roboto, sans-serif)
      );
      --accent: var(--primary-color, #03a9f4);
    }
    h1,
    h2,
    h3 {
      font-family: var(--ha-font-family-heading, inherit);
      letter-spacing: normal;
      font-weight: var(--ha-font-weight-medium, 500);
    }
    h2 {
      font-size: var(--ha-font-size-xl, 20px);
    }
    header {
      background: var(
        --app-header-background-color,
        var(--primary-background-color)
      );
      color: var(--app-header-text-color, var(--primary-text-color));
    }
    .page-heading {
      margin-bottom: 24px;
    }
    .eyebrow {
      display: none;
    }
    button {
      border-radius: var(--ha-button-border-radius, 20px);
      font-weight: var(--ha-font-weight-medium, 500);
    }
    article,
    details,
    form,
    .table-scroll {
      border-radius: var(--ha-card-border-radius, 12px);
      border-width: var(--ha-card-border-width, 1px);
      border-color: var(--ha-card-border-color, var(--divider-color));
      background: var(
        --ha-card-background,
        var(--card-background-color, white)
      );
      box-shadow: var(--ha-card-box-shadow, none);
    }
    .signals {
      gap: 16px;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
      margin: 20px 0 28px;
    }
    .signals > article {
      position: relative;
      padding: 16px;
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .favorite {
      position: absolute;
      inset-inline-end: 8px;
      top: 16px;
      padding: 8px;
      border: 0;
      background: transparent;
      color: var(--secondary-text-color);
      font-size: 24px;
    }
    .favorite[aria-pressed="true"] {
      color: var(--accent);
    }
    .signals small {
      color: var(--secondary-text-color);
    }
    input,
    textarea,
    select {
      border-radius: var(--ha-border-radius-sm, 8px);
      background: var(--input-fill-color, var(--secondary-background-color));
      border-color: var(
        --input-outlined-idle-border-color,
        var(--divider-color)
      );
    }
    .category-list {
      margin-top: 16px;
    }
    .category-row {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px 0;
      border-top: 1px solid var(--divider-color);
    }
    .category-row > span {
      flex: 1;
    }
    .category-row small {
      display: block;
      color: var(--secondary-text-color);
      margin-top: 4px;
    }
    .category-row ha-icon {
      color: var(--secondary-text-color);
    }
    details + details,
    .statistics-details {
      margin-top: 24px;
    }
    .statistics {
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      align-items: end;
    }
    .statistics button {
      width: auto;
    }
    dialog {
      color: var(--primary-text-color);
      background: var(
        --ha-card-background,
        var(--card-background-color, white)
      );
      border: 0;
      border-radius: var(--ha-dialog-border-radius, 16px);
      padding: 0;
      width: min(560px, calc(100vw - 32px));
      max-height: calc(100dvh - 48px);
      overflow: auto;
      box-shadow: var(--ha-dialog-box-shadow, 0 12px 48px rgb(0 0 0 / 28%));
    }
    dialog::backdrop {
      background: var(--mdc-dialog-scrim-color, rgb(0 0 0 / 45%));
    }
    dialog form {
      margin: 0;
      border: 0;
      padding: 24px;
      box-shadow: none;
    }
    .dialog-heading {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 20px;
    }
    .dialog-heading h2 {
      flex: 1;
      margin: 0;
      font-size: 22px;
    }
    .dialog-heading button {
      border: 0;
      background: transparent;
      width: 44px;
      height: 44px;
      padding: 0;
    }
    .dialog-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 24px;
    }
    [role="status"]:empty {
      display: none;
    }
    @media (max-width: 599px) {
      main {
        padding-inline: 16px;
      }
      .heading-actions > button {
        width: auto;
      }
      dialog form {
        padding: var(--ha-space-4, 16px);
      }
    }

    .send-page-heading {
      padding-top: 8px;
      margin-bottom: 24px;
    }
    .send-page-heading p {
      margin: 8px 0 0;
      font-size: 14px;
    }
    .signal-section {
      margin-bottom: 28px;
    }
    .signal-section > h3 {
      display: flex;
      align-items: center;
      gap: var(--ha-space-3, 12px);
      margin: 0;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--divider-color);
      font-size: 16px;
    }
    .signal-section > h3 ha-icon {
      --mdc-icon-size: 20px;
      color: var(--secondary-text-color);
    }
    .favorites-section > h3 ha-icon {
      color: var(--primary-color);
    }
    .section-count {
      margin-inline-start: auto;
      color: var(--secondary-text-color);
      font-size: 12px;
      font-weight: normal;
    }
    .signal-section .signals {
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
      gap: 8px;
      margin: 12px 0 0;
    }
    .signals > .send-card {
      padding: 0;
      overflow: hidden;
      align-self: start;
    }
    .send-row {
      display: grid;
      grid-template-columns: 40px minmax(0, 1fr) 44px;
      align-items: center;
      min-height: 64px;
      padding: var(--ha-space-3, 12px) var(--ha-space-4, 16px);
      gap: var(--ha-space-3, 12px);
    }
    .send-row > ha-icon {
      flex-shrink: 0;
      color: var(--secondary-text-color, #727272);
      background: color-mix(in srgb, currentColor 25%, #000);
      --mdc-icon-size: 20px;
      padding: 6px;
      border-radius: 10px;
    }
    .send-label {
      flex: 1;
      min-width: 0;
      font-size: 14px;
      line-height: 1.4;
      font-weight: 500;
    }
    .send-card .send {
      display: grid;
      place-items: center;
      gap: 0;
      line-height: 1;
      flex-shrink: 0;
      width: 44px;
      height: 44px;
      min-height: 44px;
      padding: 0;
      border: 0;
      color: var(--secondary-text-color);
      background: transparent;
      border-radius: 50%;
    }
    .send-card .send ha-icon {
      display: block;
      margin: 0;
      line-height: 1;
      --mdc-icon-size: 24px;
      width: 24px;
      height: 24px;
      padding: 0;
      background: transparent;
      color: inherit;
      border-radius: 0;
    }
    .send-card .send:is(:hover, :focus-visible):not(:disabled) {
      color: var(--accent);
      background: color-mix(in srgb, var(--accent) 18%, transparent);
    }
    .send-card .send:active:not(:disabled) {
      color: var(--accent);
      background: color-mix(in srgb, var(--accent) 28%, transparent);
    }
    .send-card .send-intensity {
      display: grid;
      gap: 0;
      margin: 0;
      padding: 8px 16px 4px;
      border-top: 1px solid var(--divider-color);
      color: var(--secondary-text-color);
    }
    .intensity-heading {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      font-size: 12px;
    }
    .intensity-heading output {
      color: var(--primary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .send-intensity input[type="range"] {
      appearance: none;
      -webkit-appearance: none;
      width: 100%;
      height: 44px;
      min-height: 44px;
      padding: 0;
      margin: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      cursor: pointer;
      accent-color: var(--primary-color);
    }
    .send-intensity input[type="range"]::-webkit-slider-runnable-track {
      height: 8px;
      background: var(--intensity-gradient);
      border-radius: 4px;
    }
    .send-intensity input[type="range"]::-webkit-slider-thumb {
      appearance: none;
      -webkit-appearance: none;
      height: 24px;
      width: 24px;
      margin-top: -8px;
      border: 2px solid var(--card-background-color, white);
      border-radius: 50%;
      background: var(--intensity-color);
      box-shadow: 0 0 0 2px var(--intensity-color);
    }
    .send-intensity input[type="range"]::-moz-range-track {
      height: 8px;
      background: var(--intensity-gradient);
      border-radius: 4px;
    }
    .send-intensity input[type="range"]::-moz-range-thumb {
      height: 20px;
      width: 20px;
      border: 2px solid var(--card-background-color, white);
      border-radius: 50%;
      background: var(--intensity-color);
      box-shadow: 0 0 0 2px var(--intensity-color);
    }
    .intensity-graduations {
      display: flex;
      justify-content: space-between;
      padding: 0 10px 8px;
      font-size: 11px;
      line-height: 16px;
    }
    .intensity-graduations > span {
      display: grid;
      justify-items: center;
      min-width: 10px;
      color: var(--secondary-text-color);
    }
    .intensity-graduations > span::before {
      content: "";
      width: 4px;
      height: 4px;
      margin-bottom: 4px;
      border-radius: 50%;
      background: var(--tick-color);
    }
    .intensity-graduations > .selected {
      color: var(--primary-text-color);
      font-weight: 700;
    }
    .send-intensity input:disabled {
      opacity: 0.5;
      cursor: default;
    }
    @media (max-width: 599px) {
      .signal-section .signals {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .send-card .feedback {
      margin: 0;
      border-radius: 0;
    }
    .send-card > button:not(.send) {
      margin: 8px;
    }

    .catalogue-toolbar {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .categories-manager {
      padding: 24px;
    }
    .signals > .catalogue-card {
      padding: 16px;
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .deletion-tiles {
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 360px), 1fr));
      align-items: stretch;
    }
    .deletion-card .catalogue-card-header {
      grid-template-columns: 40px minmax(0, 1fr) auto;
    }
    .deletion-card .delete-definition {
      grid-column: 3;
      grid-row: 1;
      margin: 0;
      width: 44px;
      height: 44px;
      min-width: 44px;
      padding: 0;
      min-height: 44px;
      color: var(--error-color, #db4437);
      border-color: var(--divider-color);
      justify-content: center;
    }
    .catalogue-delete {
      color: var(--error-color, #db4437);
    }
    .delete-definition ha-icon {
      --mdc-icon-size: 20px;
    }
    .dialog-destructive-actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      margin-inline-end: auto;
    }
    .dialog-destructive-actions:empty {
      display: none;
    }
    .archive-action {
      color: var(--error-color);
      display: flex;
      align-items: center;
      gap: 8px;
    }
    /* Keep every action at the same touch target size. Icon-only actions use
       the square form while text actions keep a consistent height. */
    button,
    .dialog-actions > button,
    .catalogue-toolbar > button {
      min-height: 44px;
    }
    /* All icons inside actions share one visual size and stay centered. */
    button ha-icon,
    button svg {
      width: 24px;
      height: 24px;
      flex: 0 0 24px;
      --mdc-icon-size: 24px;
      display: block;
    }
    .dialog-destructive-actions .catalogue-delete {
      width: 44px;
      height: 44px;
      min-width: 44px;
      padding: 0;
      justify-content: center;
    }
    .dialog-destructive-actions .archive-action:has(.sr-only) {
      width: 44px;
      height: 44px;
      min-width: 44px;
      padding: 0;
      justify-content: center;
    }
    @media (max-width: 599px) {
      .catalogue-toolbar {
        width: 100%;
      }
      .catalogue-toolbar > button {
        flex: 1;
      }
      .categories-manager {
        padding: var(--ha-space-4, 16px);
      }
    }
    #panel-catalogue .signal-section .signals {
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 360px), 1fr));
      gap: 12px;
      align-items: stretch;
    }
    .catalogue-card-header {
      display: grid;
      grid-template-columns: 40px minmax(0, 1fr) 44px 44px 44px;
      grid-template-rows: minmax(44px, auto) auto;
      column-gap: 8px;
      row-gap: 8px;
      align-items: center;
    }
    .catalogue-card .signal-heading {
      display: contents;
    }
    .catalogue-card .signal-heading > ha-icon {
      grid-column: 1;
      grid-row: 1;
      align-self: center;
      justify-self: center;
      box-sizing: border-box;
      width: 40px;
      height: 40px;
      margin: 0;
      padding: 8px;
      --mdc-icon-size: 24px;
      border-radius: 50%;
    }
    .catalogue-card .signal-title {
      grid-column: 2;
      grid-row: 1;
      align-self: center;
      min-width: 0;
      margin: 0;
      padding: 0;
      font-size: 16px;
      line-height: 22px;
      font-weight: 500;
      word-break: normal;
      overflow-wrap: anywhere;
    }
    .catalogue-card .favorite,
    .catalogue-card .duplicate-signal,
    .catalogue-card .edit-signal {
      position: static;
      grid-row: 1;
      align-self: center;
      justify-self: center;
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      min-height: 44px;
      margin: 0;
      padding: 10px;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--secondary-text-color);
    }
    .catalogue-card .favorite {
      grid-column: 3;
    }
    .catalogue-card .favorite[aria-pressed="true"] {
      color: var(--primary-color);
    }
    .catalogue-card .edit-signal {
      grid-column: 4;
    }
    .catalogue-card .duplicate-signal {
      grid-column: 5;
    }
    .catalogue-card :is(.favorite, .edit-signal, .duplicate-signal) ha-icon {
      display: block;
      --mdc-icon-size: 24px;
      width: 24px;
      height: 24px;
      margin: 0;
      padding: 0;
      line-height: 1;
    }
    .catalogue-intensity {
      grid-column: 2 / -1;
      margin: 0;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .catalogue-card .preview {
      grid-column: 2 / -1;
      grid-row: 2;
      align-self: start;
      min-width: 0;
      min-height: 0;
      margin: 0;
      padding: 0;
      font-size: 14px;
      line-height: 21px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    @media (max-width: 380px) {
      .signals > .catalogue-card {
        padding: 12px;
      }
      .catalogue-card-header {
        column-gap: 4px;
      }
    }
    .category-drop-target {
      outline: 2px solid var(--primary-color);
      outline-offset: 6px;
      border-radius: var(--ha-card-border-radius, 12px);
      background: color-mix(in srgb, var(--primary-color) 6%, transparent);
    }
    .category-drop-hint {
      padding: var(--ha-space-4, 16px) 12px;
      font-size: 13px;
      color: var(--secondary-text-color);
      border: 1px dashed var(--divider-color);
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .catalogue-card {
      cursor: grab;
      -webkit-user-select: none;
      user-select: none;
      -webkit-touch-callout: none;
    }
    .catalogue-card.dragging {
      cursor: grabbing;
      outline: 2px solid var(--primary-color);
      box-shadow: var(--ha-card-box-shadow, 0 4px 16px rgb(0 0 0 / 20%));
      opacity: 0.7;
    }

    /* Shared Home Assistant theme metrics for every panel and dialog. */
    :host {
      font-size: var(--ha-font-size-m, 14px);
      font-weight: var(--ha-font-weight-normal, 400);
      line-height: var(--ha-line-height-normal, 1.5);
      -webkit-font-smoothing: var(--ha-font-smoothing, antialiased);
      --telepath-space: var(--ha-space-4, 16px);
      --telepath-section-space: var(--ha-space-4, 16px);
    }
    h1 {
      font-size: var(--ha-font-size-l, 16px);
      line-height: var(--ha-line-height-normal, 1.5);
    }
    h3,
    .signal-section > h3 {
      font-size: var(--ha-font-size-l, 16px);
    }
    p {
      line-height: var(--ha-line-height-normal, 1.5);
    }
    main {
      padding: var(--telepath-section-space)
        max(var(--telepath-space), env(safe-area-inset-right, 0px))
        var(--telepath-section-space)
        max(var(--telepath-space), env(safe-area-inset-left, 0px));
    }
    .page-heading,
    .send-page-heading {
      padding-top: 0;
      margin-bottom: var(--telepath-section-space);
    }
    form,
    article,
    details,
    .metrics article,
    .categories-manager,
    .signals > .catalogue-card {
      padding: var(--telepath-space);
    }
    form {
      margin: var(--telepath-space) 0;
    }
    form label {
      gap: var(--ha-space-2, 8px);
      margin: var(--telepath-space) 0;
      font-size: var(--ha-font-size-m, 14px);
      color: var(--ha-color-text-secondary, var(--secondary-text-color));
    }
    form label:first-of-type {
      margin-top: 0;
    }
    .statistics label {
      margin: 0;
    }
    input:not([type="range"]),
    textarea,
    select {
      min-height: 56px;
      padding: var(--ha-space-4, 16px);
      font-size: var(--ha-font-size-l, 16px);
      line-height: var(--ha-line-height-normal, 1.5);
      color: var(--ha-color-text-primary, var(--primary-text-color));
      background: var(
        --ha-color-form-background,
        var(--input-fill-color, var(--secondary-background-color, #f2f2f2))
      );
      border: 1px solid
        var(
          --ha-color-border-neutral-normal,
          var(--input-outlined-idle-border-color, var(--divider-color))
        );
      border-radius: var(--ha-border-radius-sm, 8px);
    }
    :is(input:not([type="range"]), textarea, select):hover:not(:disabled) {
      background: var(
        --ha-color-form-background-hover,
        var(--input-fill-color, var(--secondary-background-color, #e6e6e6))
      );
    }
    :is(input:not([type="range"]), textarea, select):focus {
      border-color: var(--primary-color);
    }
    :is(input, textarea, select):disabled {
      background: var(
        --ha-color-form-background-disabled,
        var(--disabled-color)
      );
      color: var(--disabled-text-color);
      cursor: default;
    }
    textarea {
      min-height: 112px;
    }
    button {
      font-size: var(--ha-font-size-m, 14px);
      line-height: var(--ha-line-height-normal, 1.5);
      padding: var(--ha-space-2, 8px) var(--ha-space-4, 16px);
    }
    .dialog-heading {
      margin-bottom: var(--telepath-section-space);
    }
    .dialog-heading h2 {
      font-size: var(--ha-font-size-xl, 20px);
    }
    dialog form {
      padding: var(--telepath-section-space);
    }
    .dialog-actions {
      margin-top: var(--telepath-section-space);
    }
    .signals,
    .signal-section .signals,
    #panel-catalogue .signal-section .signals {
      gap: var(--ha-space-2, 8px);
      margin-block: var(--telepath-space);
    }
    .signal-section {
      margin-bottom: var(--telepath-section-space);
    }
    .send-row {
      padding: var(--ha-space-2, 8px) var(--telepath-space);
      gap: var(--telepath-space);
    }
    .send-label {
      font-size: var(--ha-font-size-m, 14px);
    }
    .send-row > ha-icon {
      display: grid;
      place-items: center;
      box-sizing: border-box;
      width: 40px;
      height: 40px;
      margin: 0;
      line-height: 1;
      --mdc-icon-size: 24px;
      padding: 8px;
      border-radius: 50%;
    }
    .feedback,
    .category-drop-hint {
      padding: var(--telepath-space);
      font-size: var(--ha-font-size-m, 14px);
    }
    .notice,
    .preview,
    .send-page-heading p,
    table {
      font-size: var(--ha-font-size-m, 14px);
    }
    th,
    td,
    caption {
      padding: var(--telepath-space);
    }
    .empty-state,
    .table-scroll {
      border-radius: var(--ha-card-border-radius, 12px);
    }
    @media (min-width: 700px) {
      main {
        padding-inline: var(--ha-space-8, 32px);
      }
    }
    .color-field {
      display: grid;
      gap: 8px;
      min-width: 0;
    }
    .color-controls {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .color-controls input[type="color"] {
      flex: 0 0 44px;
      width: 44px;
      height: 44px;
      padding: 4px;
      cursor: pointer;
    }
    .color-controls input[name="color"] {
      flex: 1;
      min-width: 0;
      width: 0;
    }
    .color-controls .clear-color {
      flex: 0 0 44px;
      width: 44px;
      height: 44px;
      padding: 0;
      display: grid;
      place-items: center;
    }
    .color-field small {
      color: var(--secondary-text-color);
    }
    .editor > ha-input,
    .editor > ha-textarea,
    .editor > ha-select,
    .editor > ha-icon-picker {
      width: 100%;
      min-width: 0;
      margin-block: 12px;
    }
    ha-input,
    ha-textarea,
    ha-select,
    ha-icon-picker {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      width: 100%;
      min-width: 0;
      max-width: 100%;
    }
    .editor > ha-icon-picker {
      display: block;
    }
    .statistics ha-select {
      justify-self: stretch;
    }
    .catalogue-card .signal-title {
      font-size: var(--ha-font-size-m, 14px);
      line-height: 20px;
    }
    .metrics strong {
      font-size: var(--ha-font-size-2xl, 24px);
    }
    button {
      min-height: 36px;
    }
    header button,
    nav button,
    .send-card .send,
    .catalogue-card :is(.favorite, .edit-signal, .duplicate-signal) {
      min-height: 44px;
    }
    .send-row {
      min-height: 56px;
      padding-block: 4px;
    }
    .editor .description-field {
      position: relative;
      display: block;
      margin-block: 12px;
    }
    .description-field > span {
      position: absolute;
      z-index: 1;
      inset-block-start: 8px;
      inset-inline: 16px;
      pointer-events: none;
      font-size: var(--ha-font-size-xs, 12px);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .description-field:focus-within > span {
      color: var(--primary-color);
    }
    .description-field textarea {
      display: block;
      min-height: 88px;
      padding: 28px 16px 8px;
      font-size: var(--ha-font-size-m, 14px);
      border: 0;
      border-bottom: 1px solid
        var(--ha-color-border-neutral-loud, var(--divider-color));
      border-radius: 4px 4px 0 0;
      outline: none;
    }
    .description-field textarea:focus {
      box-shadow: inset 0 -2px 0 var(--primary-color);
    }
    @media (prefers-reduced-motion: reduce) {
      button {
        transition: none;
      }
    }
  `;

  private get language(): Language {
    return language(this.hass?.locale?.language ?? this.hass?.language);
  }
  private t(key: string, values?: Record<string, string | number>) {
    return translate(this.language, key, values);
  }
  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("touchstart", this.startPanelTouch, {
      passive: true,
    });
    this.addEventListener("touchmove", this.movePanelTouch, { passive: false });
    this.addEventListener("wheel", this.wheelPanel, { passive: false });
    void this.loadFormControls();
    window.addEventListener("resize", this.updatePanelHeight);
    window.visualViewport?.addEventListener("resize", this.updatePanelHeight);
    if (typeof ResizeObserver !== "undefined" && this.parentElement) {
      this.panelResizeObserver = new ResizeObserver(this.updatePanelHeight);
      this.panelResizeObserver.observe(this.parentElement);
    }
    this.updatePanelHeight();
    if (this.hasUpdated) void this.refresh();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener("touchstart", this.startPanelTouch);
    this.removeEventListener("touchmove", this.movePanelTouch);
    this.removeEventListener("wheel", this.wheelPanel);
    this.touchPosition = undefined;
    window.removeEventListener("resize", this.updatePanelHeight);
    window.visualViewport?.removeEventListener(
      "resize",
      this.updatePanelHeight,
    );
    this.panelResizeObserver?.disconnect();
    this.panelResizeObserver = undefined;
    cancelAnimationFrame(this.heightFrame ?? 0);
    this.activeTab = "send";
    this.categoriesOpen = false;
    this.generation++;
    this.statistics = undefined;
    this.statisticsRequest++;
    this.statisticsMessage = "";
    this.statisticsBusy = false;
    this.cancelPendingDrag();
    this.drag = undefined;
    this.dropTarget = undefined;
    this.dropCategory = undefined;
    this.editing = undefined;
    this.categoryEditing = undefined;
    this.editorMessage = "";
    this.saving = false;
    this.status = "";
    this.busy = false;
    this.catalogue = [];
    this.categories = [];
    this.preferences = {
      favorites: [],
      send_category: "all",
      favorites_only: false,
    };
    this.preferencesBusy = false;
    this.preferencesMessage = "";
    this.feedback = {};
    this.intensities = {};
    this.debugOpen = false;
    this.debugBusy = false;
    this.debugMessage = "";
    this.participants = [];
    this.authorized = false;
  }
  protected willUpdate() {
    this.lang = this.language;
  }
  protected updated(changed: PropertyValues) {
    if (
      this.activeTab === "statistics" &&
      this.authorized &&
      (changed.has("activeTab") || changed.has("authorized"))
    )
      void this.loadStatistics();
    if (changed.has("editing") && this.editing !== undefined) {
      const scale = this.shadowRoot?.querySelector<HTMLSelectElement>(
        '[name="intensity_max"]',
      );
      if (scale)
        scale.value = String(this.editing?.intensity_max ?? "__none__");
    }
    const dialog = this.shadowRoot?.querySelector<HTMLDialogElement>("dialog");
    if (dialog && !dialog.open) {
      this.dialogTrigger ??= this.shadowRoot?.activeElement as
        | HTMLElement
        | undefined;
      dialog.showModal();
    } else if (!dialog && this.dialogTrigger) {
      this.dialogTrigger.focus({ preventScroll: true });
      this.dialogTrigger = undefined;
    }
    if (!changed.has("hass")) return;
    const previous = changed.get("hass") as HomeAssistant | undefined;
    if (
      previous?.connected !== this.hass?.connected ||
      previous?.connection !== this.hass?.connection ||
      previous?.user.id !== this.hass?.user.id
    )
      void this.refresh();
  }
  private async refresh() {
    this.categoriesOpen = false;
    const generation = ++this.generation;
    this.statistics = undefined;
    this.statisticsRequest++;
    this.statisticsMessage = "";
    this.statisticsBusy = false;
    const hass = this.hass;
    this.cancelPendingDrag();
    this.drag = undefined;
    this.dropTarget = undefined;
    this.dropCategory = undefined;
    this.editing = undefined;
    this.categoryEditing = undefined;
    this.editorMessage = "";
    this.saving = false;
    this.status = "";
    this.busy = false;
    this.catalogue = [];
    this.categories = [];
    this.preferences = {
      favorites: [],
      send_category: "all",
      favorites_only: false,
    };
    this.preferencesBusy = false;
    this.preferencesMessage = "";
    if (
      this.sessionConnection !== hass?.connection ||
      this.sessionUser !== hass?.user.id ||
      !hass?.connected
    ) {
      this.activeTab = "send";
      this.categoriesOpen = false;
      this.feedback = {};
      this.intensities = {};
    }
    this.sessionConnection = hass?.connection;
    this.sessionUser = hass?.user.id;
    this.debugOpen = false;
    this.debugBusy = false;
    this.debugMessage = "";
    this.participants = [];
    this.authorized = false;
    if (!this.isConnected || !hass?.connected) {
      this.status = "Disconnected from Home Assistant.";
      return;
    }
    this.busy = true;
    try {
      const result = await hass.callWS<Bootstrap>({
        type: "telepath/bootstrap",
      });
      if (generation !== this.generation) return;
      this.canSend = result.can_send !== false;
      this.participants = result.participants ?? [];
      this.catalogue = result.catalogue ?? [];
      this.categories = result.categories ?? [];
      this.preferences = result.preferences ?? {
        favorites: [],
        send_category: "all",
        favorites_only: false,
      };
      this.restoreTab();
      this.authorized = true;
      this.backupActive = result.backup_active;
      this.status = result.backup_active
        ? "Backup in progress."
        : result.storage_state === "ready"
          ? "Connected to Telepath."
          : "Telepath storage is unavailable.";
    } catch (error) {
      if (generation !== this.generation) return;
      const code = (error as { code?: string } | null)?.code;
      this.status =
        code === "unauthorized"
          ? "Access is restricted to the configured participants and administrators."
          : code === "not_loaded"
            ? "The Telepath integration is unavailable."
            : "Unable to connect to Telepath. Please try again.";
    } finally {
      if (generation === this.generation) this.busy = false;
    }
  }
  private async savePreferences(changes: Partial<Preferences>) {
    if (!this.hass?.connected || this.preferencesBusy || this.backupActive)
      return;
    const generation = this.generation;
    this.preferencesBusy = true;
    this.preferencesMessage = "";
    try {
      const result = await this.hass.callWS<Preferences>({
        type: "telepath/preferences",
        ...changes,
      });
      if (generation !== this.generation) return;
      this.preferences = result;
    } catch (error) {
      if (generation !== this.generation) return;
      if ((error as { code?: string })?.code === "unauthorized") {
        void this.refresh();
        return;
      }
      this.preferencesMessage = "Unable to save preferences. Please try again.";
    } finally {
      if (generation === this.generation) this.preferencesBusy = false;
    }
  }
  private showSendToast(message: string) {
    this.dispatchEvent(
      new CustomEvent("hass-notification", {
        detail: { message: this.t(message) },
        bubbles: true,
        composed: true,
      }),
    );
  }
  private async send(signal: Signal, recover = false) {
    const hass = this.hass;
    if (!hass?.connected || !this.authorized) return;
    const previous = this.feedback[signal.id];
    if (previous?.busy) return;
    const command: Command =
      recover && previous
        ? previous.command
        : {
            command_id: commandId(),
            signal_id: signal.id,
            version: signal.version,
            ...(this.intensities[signal.id] === undefined
              ? {}
              : { intensity: this.intensities[signal.id] }),
          };
    const generation = this.generation;
    this.feedback = {
      ...this.feedback,
      [signal.id]: {
        command,
        busy: true,
        uncertain: false,
        message: this.t("Sending…"),
      },
    };
    try {
      const result = await hass.callWS<SendResult>({
        type: "telepath/send",
        ...command,
      });
      if (generation !== this.generation) return;
      this.showResult(signal.id, command, result);
      this.intensities = { ...this.intensities, [signal.id]: undefined };
    } catch (error) {
      if (generation !== this.generation) return;
      const code = (error as { code?: string } | null)?.code;
      const known = [
        "unauthorized",
        "invalid_signal",
        "conflict",
        "busy",
        "storage_unavailable",
        "not_loaded",
      ].includes(code ?? "");
      const message =
        code === "unauthorized"
          ? this.t("Access denied.")
          : code === "storage_unavailable"
            ? this.t("Cannot send: storage unavailable or backup in progress.")
            : code === "busy"
              ? this.t("Too many pending sends. Please try again later.")
              : code === "invalid_signal"
                ? this.t("This signal has changed. Refresh the catalogue.")
                : code === "conflict"
                  ? this.t(
                      "This command conflicts with an existing command. Refresh the catalogue.",
                    )
                  : code === "not_loaded"
                    ? this.t(
                        "Telepath is unavailable. The send outcome is unknown.",
                      )
                    : this.t(
                        "Unknown outcome. Check the same command before sending again.",
                      );
      this.feedback = {
        ...this.feedback,
        [signal.id]: {
          command,
          busy: false,
          uncertain: !known || code === "not_loaded",
          message,
        },
      };
      this.showSendToast(message);
      if (code === "unauthorized") {
        this.catalogue = [];
        this.categories = [];
        this.preferences = {
          favorites: [],
          send_category: "all",
          favorites_only: false,
        };
        this.preferencesBusy = false;
        this.preferencesMessage = "";
        this.debugOpen = false;
        this.debugBusy = false;
        this.debugMessage = "";
        this.participants = [];
        this.authorized = false;
        this.status =
          "Access is restricted to the configured participants and administrators.";
      }
    }
  }
  private showResult(signalId: string, command: Command, result: SendResult) {
    const calls = Object.values(result.notifications);
    const called = calls.filter((value) => value === "called").length;
    const unknown = calls.filter(
      (value) => value === "unknown" || value === "timeout",
    ).length;
    const persistence =
      result.persistence === "persisted"
        ? this.t("Signal saved.")
        : this.t("History pending: it may be lost in a failure.");
    const delivery = result.error
      ? this.t("Unable to complete the send.")
      : `${this.t("{called}/{total} notification call(s) succeeded.", { called, total: calls.length })}${unknown ? this.t(" Some outcomes are unknown.") : ""}`;
    this.showSendToast(`${persistence} ${delivery}`);
    this.feedback = {
      ...this.feedback,
      [signalId]: {
        command,
        busy: false,
        uncertain: false,
        result,
        message: `${persistence} ${delivery}`,
      },
    };
  }
  private async checkStatus(signal: Signal) {
    const entry = this.feedback[signal.id];
    if (!entry || entry.busy || !this.hass?.connected) return;
    const generation = this.generation;
    this.feedback = { ...this.feedback, [signal.id]: { ...entry, busy: true } };
    try {
      const result = await this.hass.callWS<SendResult | null>({
        type: "telepath/command",
        ...entry.command,
      });
      if (generation !== this.generation) return;
      if (result) this.showResult(signal.id, entry.command, result);
      else {
        this.showSendToast(
          this.t("Command not found. You can retry the same send."),
        );
        this.feedback = {
          ...this.feedback,
          [signal.id]: {
            ...entry,
            busy: false,
            uncertain: true,
            message: this.t("Command not found. You can retry the same send."),
          },
        };
      }
    } catch (error) {
      if (generation !== this.generation) return;
      if ((error as { code?: string } | null)?.code === "unauthorized") {
        this.catalogue = [];
        this.categories = [];
        this.preferences = {
          favorites: [],
          send_category: "all",
          favorites_only: false,
        };
        this.preferencesBusy = false;
        this.preferencesMessage = "";
        this.feedback = {};
        this.intensities = {};
        this.debugOpen = false;
        this.debugBusy = false;
        this.debugMessage = "";
        this.participants = [];
        this.authorized = false;
        this.status =
          "Access is restricted to the configured participants and administrators.";
        return;
      }
      this.showSendToast(this.t("Unable to check. No new signal was sent."));
      if (generation === this.generation)
        this.feedback = {
          ...this.feedback,
          [signal.id]: {
            ...entry,
            busy: false,
            message: this.t("Unable to check. No new signal was sent."),
          },
        };
    }
  }
  private async loadFormControls() {
    if (
      ["ha-input", "ha-textarea", "ha-select", "ha-icon-picker"].every((tag) =>
        customElements.get(tag),
      )
    )
      return;
    const loader = (
      window as Window & {
        loadCardHelpers?: () => Promise<{
          createCardElement: (config: object) => HTMLElement;
        }>;
      }
    ).loadCardHelpers;
    if (!loader) return;
    let probe: HTMLElement | undefined;
    try {
      // HA lazy-loads form controls. Load its own editor and form schemas so a
      // direct visit to this panel works before opening any HA settings page.
      const helpers = await loader();
      const card = helpers.createCardElement({
        type: "entities",
        entities: [],
      });
      await (
        card.constructor as typeof HTMLElement & {
          getConfigElement: () => Promise<HTMLElement>;
        }
      ).getConfigElement();
      if (!this.isConnected) return;
      probe = document.createElement("ha-form");
      Object.assign(probe, {
        hass: this.hass,
        data: {},
        schema: [
          { name: "text", type: "string" },
          { name: "icon", selector: { icon: {} } },
          { name: "message", selector: { text: { multiline: true } } },
          { name: "choice", type: "select", options: [["value", "Value"]] },
        ],
      });
      probe.hidden = true;
      this.shadowRoot!.append(probe);
      await Promise.all(
        ["ha-input", "ha-textarea", "ha-select", "ha-icon-picker"].map((tag) =>
          customElements.whenDefined(tag),
        ),
      );
    } catch (error) {
      console.warn(
        "Telepath: unable to load Home Assistant form controls",
        error,
      );
    } finally {
      probe?.remove();
    }
  }
  private renderIconPicker(value: string) {
    return html`<ha-icon-picker
      name="icon"
      label=${this.t("Icon")}
      required
      .value=${value}
      ?disabled=${this.saving || this.backupActive}
      @value-changed=${(event: CustomEvent<{ value: string }>) => {
        const picker = event.currentTarget as HTMLElement & {
          value: string;
          invalid: boolean;
        };
        picker.value = event.detail.value ?? "";
        picker.invalid =
          !/^mdi:[a-z0-9-]+$/.test(picker.value) || picker.value.length > 80;
      }}
    ></ha-icon-picker>`;
  }
  private renderSelect(
    name: string,
    label: string,
    value: string,
    options: { value: string; label: string }[],
    onSelected?: () => void,
  ) {
    return html`<ha-select
      name=${name}
      .label=${label}
      .value=${value || "__none__"}
      .options=${options.map((option) => ({
        ...option,
        value: option.value || "__none__",
      }))}
      @selected=${(event: CustomEvent<{ value: string }>) => {
        (event.currentTarget as HTMLElement & { value: string }).value =
          event.detail.value;
        onSelected?.();
      }}
    ></ha-select>`;
  }
  private signalColor(signal: Signal) {
    return signal.color || this.categories.find((c) => c.id === signal.category_id)?.color || "var(--secondary-text-color, #727272)";
  }
  private renderColorPicker(color?: string | null, signal = false) {
    return html`<div class="color-field">
      <span>${this.t("Icon color")}</span>
      <div class="color-controls">
      <input type="color" aria-label=${this.t("Icon color")} .value=${color || "#727272"}
        @input=${(event: Event) => {
          const input = event.target as HTMLInputElement;
          const field = input.closest(".color-field")!.querySelector<HTMLInputElement>('input[name="color"]')!;
          field.value = input.value;
        }}>
      <input type="text" name="color" aria-label=${this.t("Custom color")}
        pattern="#[0-9a-fA-F]{6}" placeholder=${this.t("Automatic")}
        .value=${color ?? ""}>
      <button type="button" class="clear-color" aria-label=${this.t("Clear color")} title=${this.t("Clear color")} @click=${(event: Event) => {
        const field = (event.currentTarget as HTMLElement).closest(".color-field")!;
        field.querySelector<HTMLInputElement>('input[name="color"]')!.value = "";
        field.querySelector<HTMLInputElement>('input[type="color"]')!.value = "#727272";
      }}>✕</button>
      </div>
      <small>${this.t(signal ? "Leave empty to use the category color." : "Leave empty to use the theme color.")}</small>
    </div>`;
  }
  private formValues(form: HTMLFormElement) {
    // HA controls live in shadow DOM and are not all form-associated.
    const values = new FormData(form);
    for (const field of Array.from(
      form.querySelectorAll<HTMLElement & { value: string }>(
        "ha-input[name], ha-textarea[name], ha-select[name], ha-icon-picker[name]",
      ),
    )) {
      values.set(
        field.getAttribute("name")!,
        field.value === "__none__" ? "" : (field.value ?? ""),
      );
    }
    return values;
  }
  private validateForm(form: HTMLFormElement) {
    if (!form.reportValidity()) return false;
    for (const field of Array.from(
      form.querySelectorAll<HTMLElement & { reportValidity?: () => boolean }>(
        "ha-input, ha-textarea",
      ),
    )) {
      if (field.reportValidity && !field.reportValidity()) {
        field.focus();
        return false;
      }
    }
    const picker = form.querySelector<
      HTMLElement & { value: string; invalid: boolean; errorMessage: string }
    >("ha-icon-picker");
    if (
      picker &&
      (!/^mdi:[a-z0-9-]+$/.test(picker.value ?? "") || picker.value.length > 80)
    ) {
      picker.invalid = true;
      picker.errorMessage = this.t("Choose a valid MDI icon.");
      picker.focus();
      return false;
    }
    return true;
  }
  private async saveDefinition(event: Event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    if (!this.validateForm(form)) return;
    const values = this.formValues(form);
    const maximum = String(values.get("intensity_max") ?? "");
    await this.editCatalogue({
      ...(this.editing && !this.duplicating
        ? { signal_id: this.editing.id, version: this.editing.version }
        : {}),
      category_id: values.get("category_id") || null,
      label: values.get("label"),
      message: values.get("message"),
      icon: values.get("icon"),
      ...(values.get("color") || this.editing?.color ? { color: values.get("color") || null } : {}),
      intensity_min: maximum ? 1 : null,
      intensity_max: maximum ? Number(maximum) : null,
    });
  }
  private startDrag(event: PointerEvent, signal: Signal) {
    if (
      event.button !== 0 ||
      event.isPrimary === false ||
      this.saving ||
      this.backupActive ||
      !this.hass?.connected ||
      this.drag ||
      this.pendingDrag
    )
      return;
    if ((event.target as Element).closest("button, input, select, textarea, a"))
      return;
    const card = event.currentTarget as HTMLElement;
    const generation = this.generation;
    card.setPointerCapture(event.pointerId);
    const timer = setTimeout(() => {
      this.pendingDrag = undefined;
      if (
        generation !== this.generation ||
        !this.isConnected ||
        this.saving ||
        this.backupActive ||
        !this.hass?.connected
      )
        return;
      this.drag = {
        pointer: event.pointerId,
        source: signal,
        catalogue: [...this.catalogue],
        generation,
      };
      this.dropTarget = undefined;
      this.dropCategory = undefined;
    }, 450);
    this.pendingDrag = {
      timer,
      pointer: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
  }
  private updateDrag(event: PointerEvent) {
    const pending = this.pendingDrag;
    if (
      pending?.pointer === event.pointerId &&
      Math.hypot(event.clientX - pending.x, event.clientY - pending.y) > 8
    )
      this.cancelPendingDrag();
    if (this.drag?.pointer !== event.pointerId) return;
    event.preventDefault();
    const element = this.shadowRoot?.elementFromPoint(
      event.clientX,
      event.clientY,
    );
    const section = element?.closest<HTMLElement>(
      "#panel-catalogue .signal-section[data-category]",
    );
    const category = section?.dataset.category;
    const allowed =
      category === "" ||
      this.categories.some((item) => item.id === category && !item.archived) ||
      category === (this.drag.source.category_id ?? "");
    this.dropCategory = allowed ? category : undefined;
    const id = section
      ? element?.closest<HTMLElement>("article[data-signal]")?.dataset.signal
      : undefined;
    this.dropTarget = id !== this.drag.source.id ? id : undefined;
  }
  private finishDrag(event: PointerEvent, cancelled = false) {
    if (this.pendingDrag?.pointer === event.pointerId) this.cancelPendingDrag();
    const drag = this.drag;
    if (!drag || drag.pointer !== event.pointerId) return;
    const target = drag.catalogue.find(
      (signal) => signal.id === this.dropTarget,
    );
    const category = this.dropCategory;
    this.cancelPendingDrag();
    this.drag = undefined;
    this.dropTarget = undefined;
    this.dropCategory = undefined;
    if (
      cancelled ||
      category === undefined ||
      drag.generation !== this.generation ||
      this.backupActive
    )
      return;
    const source = drag.source;
    if (category !== (source.category_id ?? "")) {
      void this.editCatalogue({
        signal_id: source.id,
        version: source.version,
        label: source.label,
        message: source.message,
        icon: source.icon,
        ...(source.color ? { color: source.color } : {}),
        intensity_min: source.intensity_min ?? null,
        intensity_max: source.intensity_max ?? null,
        category_id: category || null,
      });
    } else if (target) {
      void this.editCatalogue({
        signal_id: source.id,
        version: source.version,
        move_to: target.id,
        target_version: target.version,
      });
    }
  }
  private async editCatalogue(payload: Record<string, unknown>) {
    if (this.saving || !this.hass?.connected || !this.authorized) return;
    const generation = this.generation;
    this.saving = true;
    this.editorMessage = "";
    try {
      const result = await this.hass.callWS<{ catalogue: Signal[] }>({
        type: "telepath/catalogue/edit",
        ...payload,
      });
      if (generation !== this.generation) return;
      this.catalogue = result.catalogue;
      this.editing = undefined;
      this.categoryEditing = undefined;
      this.intensities = {};
      this.editorMessage = "Catalogue saved.";
    } catch (error) {
      if (generation !== this.generation) return;
      const code = (error as { code?: string } | null)?.code;
      this.editorMessage =
        code === "conflict"
          ? "This signal was changed elsewhere. Refresh the catalogue before trying again."
          : code === "invalid_signal"
            ? "Invalid definition or archived signal. Check the fields or refresh the catalogue."
            : "Save not confirmed. Refresh the catalogue before trying again.";
      if (code === "unauthorized") {
        this.catalogue = [];
        this.categories = [];
        this.preferences = {
          favorites: [],
          send_category: "all",
          favorites_only: false,
        };
        this.preferencesBusy = false;
        this.preferencesMessage = "";
        this.feedback = {};
        this.intensities = {};
        this.editing = undefined;
        this.categoryEditing = undefined;
        this.debugOpen = false;
        this.debugBusy = false;
        this.debugMessage = "";
        this.participants = [];
        this.authorized = false;
        this.status =
          "Access is restricted to the configured participants and administrators.";
      }
    } finally {
      if (generation === this.generation) this.saving = false;
    }
  }
  private async saveCategory(event: Event, category?: Category) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    if (
      !this.validateForm(form) ||
      this.saving ||
      !this.authorized ||
      !this.hass?.connected
    )
      return;
    const generation = this.generation;
    this.saving = true;
    this.editorMessage = "";
    try {
      const result = await this.hass.callWS<{
        categories: Category[];
        catalogue: Signal[];
      }>({
        type: "telepath/category/edit",
        label: this.formValues(form).get("label"),
        icon: this.formValues(form).get("icon"),
        ...(this.formValues(form).get("color") || category?.color
          ? { color: this.formValues(form).get("color") || null } : {}),
        ...(category
          ? {
              category_id: category.id,
              version: category.version,
              archived:
                (event as SubmitEvent).submitter?.getAttribute("name") ===
                "toggle-archive"
                  ? !category.archived
                  : !!category.archived,
            }
          : {}),
      });
      if (generation !== this.generation) return;
      this.categories = result.categories;
      this.catalogue = result.catalogue;
      this.editing = undefined;
      this.categoryEditing = undefined;
      this.editorMessage = "Category saved.";
      if (!category) form.reset();
    } catch (error) {
      if (generation !== this.generation) return;
      this.editorMessage =
        "Save not confirmed. Refresh the catalogue before trying again.";
      if ((error as { code?: string })?.code === "unauthorized") {
        this.debugOpen = false;
        this.debugBusy = false;
        this.debugMessage = "";
        this.participants = [];
        this.authorized = false;
        this.catalogue = [];
        this.categories = [];
        this.statistics = undefined;
      }
    } finally {
      if (generation === this.generation) this.saving = false;
    }
  }
  private closeEditor() {
    if (this.saving) return;
    this.editing = undefined;
    this.categoryEditing = undefined;
    this.editorMessage = "";
  }
  private renderCategories() {
    if (!this.categoriesOpen || this.categoryEditing !== undefined) return "";
    return html`<dialog
      class="categories"
      aria-labelledby="categories-dialog-title"
      @cancel=${(event: Event) => {
        event.preventDefault();
        this.categoriesOpen = false;
      }}
    >
      <div class="categories-manager">
        <div class="dialog-heading">
          <h2 id="categories-dialog-title">${this.t("Categories")}</h2>
          <button
            aria-label=${this.t("Close")}
            @click=${() => {
              this.categoriesOpen = false;
            }}
          >
            ✕
          </button>
        </div>
        <p class="preview">
          ${this.t("Organize shared signals. Their history is preserved.")}
        </p>
        <button
          @click=${() => {
            this.categoryEditing = null;
            this.editorMessage = "";
          }}
          ?disabled=${this.saving || this.backupActive}
        >
          ${this.t("Add a category")}
        </button>
        <div class="category-list">
          ${this.categories.map(
            (category) =>
              html`<div class="category-row">
                <ha-icon
                  style=${`color: ${category.color || "var(--secondary-text-color, #727272)"}`}
                  .icon=${category.icon ?? "mdi:folder-outline"}
                  aria-hidden="true"
                ></ha-icon>
                <span
                  >${category.label}<small
                    >${category.archived
                      ? this.t("Archived")
                      : this.t("{count} signal(s)", {
                          count: this.catalogue.filter(
                            (s) => !s.archived && s.category_id === category.id,
                          ).length,
                        })}</small
                  ></span
                >
                <button
                  aria-label=${this.t("Edit category {name}", {
                    name: category.label,
                  })}
                  @click=${() => {
                    this.categoryEditing = category;
                    this.editorMessage = "";
                  }}
                  ?disabled=${this.saving || this.backupActive}
                >
                  ${this.t("Edit")}
                </button>
              </div>`,
          )}
        </div>
      </div>
    </dialog>`;
  }
  private renderCategoryEditor() {
    if (this.categoryEditing === undefined) return "";
    const category = this.categoryEditing;
    return html`<dialog
      aria-labelledby="category-dialog-title"
      @cancel=${(event: Event) => {
        event.preventDefault();
        this.closeEditor();
      }}
    >
      <form
        class="editor"
        @submit=${(event: Event) =>
          this.saveCategory(event, category ?? undefined)}
      >
        <div class="dialog-heading">
          <h2 id="category-dialog-title">
            ${category ? this.t("Edit category") : this.t("Add a category")}
          </h2>
          <button
            type="button"
            aria-label=${this.t("Close")}
            ?disabled=${this.saving}
            @click=${this.closeEditor}
          >
            ✕
          </button>
        </div>
        <ha-input
          label=${this.t("Name")}
          autofocus
          name="label"
          required
          maxlength="80"
          .value=${category?.label ?? ""}
        ></ha-input>
        ${this.renderIconPicker(category?.icon ?? "mdi:folder-outline")}
        ${this.renderColorPicker(category?.color)}
        <p class="preview">
          ${this.t("Archiving preserves associated signals and their history.")}
        </p>
        <p role="status">${this.t(this.editorMessage)}</p>
        <p role="status">${this.historyMessage}</p>
        <div class="dialog-actions">
          <div class="dialog-destructive-actions">
          ${category ? this.renderDeleteButton("category", category) : ""}
          ${category
            ? html`<button
                type="submit"
                class="archive-action"
                name="toggle-archive"
                aria-label=${category.archived ? this.t("Restore category") : this.t("Archive category")}
                title=${category.archived ? this.t("Restore category") : this.t("Archive category")}
                ?disabled=${this.saving || this.backupActive}
              >
                <ha-icon
                  icon=${category.archived ? "mdi:archive-arrow-up-outline" : "mdi:archive-outline"}
                  aria-hidden="true"
                ></ha-icon>
                <span class="sr-only">
                ${category.archived
                  ? this.t("Restore category")
                  : this.t("Archive category")}
                </span>
              </button>`
            : ""}
          </div>
          <button
            type="button"
            ?disabled=${this.saving}
            @click=${this.closeEditor}
          >
            ${this.t("Cancel")}
          </button>
          <button class="primary" ?disabled=${this.saving || this.backupActive}>
            ${this.saving ? this.t("Saving…") : this.t("Save")}
          </button>
        </div>
      </form>
    </dialog>`;
  }
  private renderDescription(signal: Signal | null) {
    if (customElements.get("ha-textarea")) {
      return html`<ha-textarea
        label=${this.t("Description / notification message")}
        name="message"
        required
        maxlength="500"
        rows="2"
        resize="auto"
        .value=${signal?.message ?? ""}
      ></ha-textarea>`;
    }
    // Custom panels can be opened before HA has registered its lazy controls.
    // Keep this field editable even when loadCardHelpers is unavailable.
    return html`<label class="description-field"
      ><span>${this.t("Description / notification message")}</span>
      <textarea
        name="message"
        required
        maxlength="500"
        rows="2"
        .value=${signal?.message ?? ""}
      ></textarea>
    </label>`;
  }
  private renderEditor() {
    if (this.editing === undefined) return "";
    const signal = this.editing;
    return html`<dialog
      aria-labelledby="signal-dialog-title"
      @cancel=${(event: Event) => {
        event.preventDefault();
        this.closeEditor();
      }}
    >
      <form class="editor" @submit=${this.saveDefinition}>
        <div class="dialog-heading">
          <h2 id="signal-dialog-title">
            ${signal && !this.duplicating ? this.t("Edit signal") : this.t("Create a pulse signal")}
          </h2>
          <button
            type="button"
            aria-label=${this.t("Close")}
            ?disabled=${this.saving}
            @click=${this.closeEditor}
          >
            ✕
          </button>
        </div>
        <ha-input
          label=${this.t("Name")}
          autofocus
          name="label"
          required
          maxlength="80"
          .value=${signal?.label ?? ""}
        ></ha-input>
        ${this.renderDescription(signal)}
        ${this.renderIconPicker(signal?.icon ?? "mdi:signal-variant")}
        ${this.renderColorPicker(signal?.color, true)}
        ${this.renderSelect(
          "category_id",
          this.t("Category"),
          signal?.category_id ?? "",
          [
            { value: "", label: this.t("Uncategorized") },
            ...this.categories
              .filter((c) => !c.archived || c.id === signal?.category_id)
              .map((c) => ({
                value: c.id,
                label: `${c.label}${c.archived ? this.t(" (archived)") : ""}`,
              })),
          ],
        )}
        ${this.renderSelect(
          "intensity_max",
          this.t("Optional scale"),
          String(signal?.intensity_max ?? ""),
          [
            { value: "", label: this.t("No intensity") },
            ...[1, 2, 3, 4, 5].map((max) => ({
              value: String(max),
              label: this.t("1 to {max}", { max }),
            })),
          ],
        )}
        <p class="preview">
          ${this.t(
            "The name, icon and message appear on the button and in the notification. Past emissions keep their original definition.",
          )}
        </p>
        <p role="status">${this.t(this.editorMessage)}</p>
        <p role="status">${this.historyMessage}</p>
        <div class="dialog-actions">
          <div class="dialog-destructive-actions">
          ${signal && !this.duplicating ? this.renderDeleteButton("signal", signal) : ""}
          ${signal && !this.duplicating
            ? html`<button
                class="archive-action"
                type="button"
                aria-label=${this.t("Archive")}
                title=${this.t("Archive")}
                ?disabled=${this.saving || this.backupActive}
                @click=${() =>
                  this.editCatalogue({
                    signal_id: signal.id,
                    version: signal.version,
                    archived: true,
                  })}
              >
                <ha-icon icon="mdi:archive-outline" aria-hidden="true"></ha-icon
                ><span class="sr-only">${this.t("Archive")}</span>
              </button>`
            : ""}
          </div>
          <button
            class="primary"
            type="submit"
            ?disabled=${this.saving || this.backupActive}
          >
            ${this.saving ? this.t("Saving…") : this.t("Save")}
          </button>
          <button
            type="button"
            ?disabled=${this.saving}
            @click=${this.closeEditor}
          >
            ${this.t("Cancel")}
          </button>
        </div>
      </form>
    </dialog>`;
  }
  private async loadStatistics() {
    if (!this.authorized || !this.hass?.connected) return;
    const form =
      this.shadowRoot?.querySelector<HTMLFormElement>("form.statistics");
    if (!form) return;
    const values = this.formValues(form);
    const days = Number(values.get("days"));
    const end = Math.floor(Date.now() / 1000) + 1;
    const generation = this.generation;
    const request = ++this.statisticsRequest;
    this.statistics = undefined;
    this.statisticsBusy = true;
    this.statisticsMessage = "";
    try {
      const result = await this.hass.callWS<PulseStatistics>({
        type: "telepath/statistics",
        start: Math.max(0, end - days * 86400),
        end,
        direction: values.get("direction"),
        ...(values.get("category_id") === "all"
          ? {}
          : { category_id: values.get("category_id") || null }),
      });
      if (generation === this.generation && request === this.statisticsRequest)
        this.statistics = result;
    } catch (error) {
      if (generation !== this.generation || request !== this.statisticsRequest)
        return;
      const code = (error as { code?: string })?.code;
      this.statisticsMessage =
        code === "statistics_limit"
          ? "More than 10,000 emissions: select a shorter period."
          : "Statistics unavailable. Please try again.";
      if (code === "unauthorized") {
        this.debugOpen = false;
        this.debugBusy = false;
        this.debugMessage = "";
        this.participants = [];
        this.authorized = false;
        this.catalogue = [];
        this.categories = [];
        this.preferences = {
          favorites: [],
          send_category: "all",
          favorites_only: false,
        };
        this.preferencesBusy = false;
        this.preferencesMessage = "";
        this.feedback = {};
        this.intensities = {};
        this.status =
          "Access is restricted to the configured participants and administrators.";
      }
    } finally {
      if (generation === this.generation && request === this.statisticsRequest)
        this.statisticsBusy = false;
    }
  }
  private renderStatistics() {
    const stats = this.statistics;
    return html`<div class="statistics-content">
      <form
        class="statistics"
        @submit=${(event: Event) => event.preventDefault()}
      >
        ${this.renderSelect(
          "days",
          this.t("Rolling period"),
          "30",
          [7, 30, 90, 366].map((days) => ({
            value: String(days),
            label: this.t("{days} days", { days }),
          })),
          () => void this.loadStatistics(),
        )}
        ${this.renderSelect(
          "direction",
          this.t("Direction"),
          "both",
          [
            { value: "both", label: this.t("Both directions") },
            { value: "sent", label: this.t("Sent by me") },
            { value: "received", label: this.t("Received by me") },
          ],
          () => void this.loadStatistics(),
        )}
        ${this.renderSelect(
          "category_id",
          this.t("Historical category"),
          "all",
          [
            { value: "all", label: this.t("All categories") },
            { value: "", label: this.t("Uncategorized") },
            ...this.categories.map((c) => ({
              value: c.id,
              label: `${c.label}${c.archived ? this.t(" (archived)") : ""}`,
            })),
          ],
          () => void this.loadStatistics(),
        )}
      </form>
      <p role="status">
        ${this.statisticsBusy
          ? this.t("Loading…")
          : this.t(this.statisticsMessage)}
      </p>
      ${stats
        ? html`<div class="metrics">
              <article>
                <span>${this.t("Total emissions")}</span
                ><strong>${stats.total}</strong>
              </article>
              <article>
                <span>${this.t("Sent")}</span><strong>${stats.sent}</strong>
              </article>
              <article>
                <span>${this.t("Received")}</span
                ><strong>${stats.received}</strong>
              </article>
            </div>
            <p class="notice">
              ${this.t(
                "{total} recorded emission(s): {sent} sent, {received} received. Time zone: {zone}. Notifications and unpersisted emissions are not counted.",
                {
                  total: stats.total,
                  sent: stats.sent,
                  received: stats.received,
                  zone: stats.time_zone,
                },
              )}
            </p>
            ${stats.total === 0
              ? html`<p>
                  ${this.t("No emissions recorded for these filters.")}
                </p>`
              : ""}
            ${this.activeTab === "statistics"
              ? html`<telepath-statistics-charts
                  .data=${stats}
                  .theme=${this.hass?.themes}
                  .language=${this.language}
                ></telepath-statistics-charts>`
              : ""}
            <details class="statistics-details">
              <summary>${this.t("View detailed data")}</summary>
              <h3>${this.t("Ranking by historical definition")}</h3>
              <div
                class="table-scroll"
                role="region"
                aria-label=${this.t("Signal ranking")}
                tabindex="0"
              >
                <table>
                  <caption>
                    ${this.t("Each version keeps its label and scale.")}
                  </caption>
                  <thead>
                    <tr>
                      <th>${this.t("Signal")}</th>
                      <th>${this.t("Emissions")}</th>
                      <th>${this.t("Average intensity")}</th>
                      <th>${this.t("Provided / missing values")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${stats.signals.map(
                      (row) =>
                        html`<tr>
                          <th scope="row">
                            ${row.label} (v${row.version})<br /><small
                              >${row.category_label ??
                              this.t("Uncategorized")}</small
                            >
                          </th>
                          <td>${row.count}</td>
                          <td>
                            ${row.intensity_min === null
                              ? this.t("No scale")
                              : `${row.intensity_mean?.toLocaleString(this.language, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) ?? this.t("Unavailable")} [${row.intensity_min}–${row.intensity_max}]`}
                          </td>
                          <td>
                            ${row.intensity_count} / ${row.intensity_missing}
                          </td>
                        </tr>`,
                    )}
                  </tbody>
                </table>
              </div>
              <h3>${this.t("Emissions per day")}</h3>
              <div
                class="table-scroll daily-table"
                role="region"
                aria-label=${this.t("Emissions per day")}
                tabindex="0"
              >
                <table>
                  <thead>
                    <tr>
                      <th>Date (${stats.time_zone})</th>
                      <th>${this.t("Emissions")}</th>
                      <th>${this.t("Histogram")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${stats.daily.map(
                      (day) =>
                        html`<tr>
                          <th scope="row">${day.date}</th>
                          <td>${day.count}</td>
                          <td>
                            <meter
                              aria-label=${day.date}
                              min="0"
                              max=${Math.max(
                                1,
                                ...stats.daily.map((d) => d.count),
                              )}
                              value=${day.count}
                            >
                              ${day.count}
                            </meter>
                          </td>
                        </tr>`,
                    )}
                  </tbody>
                </table>
              </div>
              <h3>${this.t("Distribution by day and hour")}</h3>
              <p>
                ${this.t(
                  "Counts in local time ({zone}). Repeated hours are added to the same cell.",
                  { zone: stats.time_zone },
                )}
              </p>
              <div
                class="table-scroll"
                role="region"
                aria-label=${this.t("Hourly distribution")}
                tabindex="0"
              >
                <table>
                  <caption>
                    ${this.t("Number of emissions by weekday and hour")}
                  </caption>
                  <thead>
                    <tr>
                      <th>${this.t("Day")}</th>
                      ${Array.from(
                        { length: 24 },
                        (_, hour) => html`<th scope="col">${hour} h</th>`,
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    ${[
                      this.t("Monday"),
                      this.t("Tuesday"),
                      this.t("Wednesday"),
                      this.t("Thursday"),
                      this.t("Friday"),
                      this.t("Saturday"),
                      this.t("Sunday"),
                    ].map(
                      (day, index) =>
                        html`<tr>
                          <th scope="row">${day}</th>
                          ${(stats.heatmap ?? [])
                            .filter((cell) => cell.weekday === index + 1)
                            .map(
                              (cell) =>
                                html`<td
                                  style=${`background-color: color-mix(in srgb, var(--primary-color, #6750a4) ${Math.round((cell.count / Math.max(1, ...(stats.heatmap ?? []).map((c) => c.count))) * 55)}%, transparent)`}
                                >
                                  ${cell.count}
                                </td>`,
                            )}
                        </tr>`,
                    )}
                  </tbody>
                </table>
              </div>
              <h3>${this.t("Emission timeline")}</h3>
              <div
                class="table-scroll"
                role="region"
                aria-label=${this.t("Emission timeline")}
                tabindex="0"
              >
                <table>
                  <caption>
                    ${this.t(
                      "Chronological order; UTC offsets distinguish repeated hours. Showing the latest {count} emission(s) of {total}.",
                      {
                        count: stats.timeline?.length ?? 0,
                        total: stats.total,
                      },
                    )}
                  </caption>
                  <thead>
                    <tr>
                      <th>${this.t("Local date")}</th>
                      <th>${this.t("Historical signal")}</th>
                      <th>${this.t("Direction")}</th>
                      <th>${this.t("Intensity")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${(stats.timeline ?? []).slice(-200).map(
                      (event) =>
                        html`<tr>
                          <td>${event.local_time}</td>
                          <th scope="row">
                            ${event.label} (v${event.version})
                          </th>
                          <td>
                            ${event.direction === "sent"
                              ? this.t("Sent emission")
                              : this.t("Received emission")}
                          </td>
                          <td>
                            ${event.intensity === null
                              ? this.t("Not provided")
                              : `${event.intensity} [${event.intensity_min}–${event.intensity_max}]`}
                          </td>
                        </tr>`,
                    )}
                  </tbody>
                </table>
              </div>
            </details>`
        : ""}
    </div>`;
  }
  private openMenu() {
    this.dispatchEvent(
      new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }),
    );
  }
  private availableTabs() {
    return this.canSend
      ? ["send", "catalogue", "statistics", "advanced"]
      : ["catalogue", "statistics", "advanced"];
  }
  private restoreTab() {
    this.activeTab = this.availableTabs()[0];
    try {
      const tab = localStorage.getItem(
        `telepath:last-tab:${this.hass?.user.id}`,
      );
      this.activeTab =
        tab && this.availableTabs().includes(tab)
          ? tab
          : this.availableTabs()[0];
    } catch {
      // Storage can be disabled in embedded browsers; navigation still works.
    }
  }
  private selectTab(tab: string) {
    if (!this.availableTabs().includes(tab)) return;
    this.activeTab = tab;
    if (this.authorized && this.hass?.user.id) {
      try {
        localStorage.setItem(`telepath:last-tab:${this.hass.user.id}`, tab);
      } catch {
        // Persistence is optional when browser storage is unavailable.
      }
    }
    this.cancelPendingDrag();
    this.drag = undefined;
    this.dropTarget = undefined;
    this.dropCategory = undefined;
  }
  private tabKeydown(event: KeyboardEvent) {
    const tabs = this.availableTabs();
    const index = tabs.indexOf(this.activeTab);
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : event.key === "ArrowLeft"
          ? (index + tabs.length - 1) % tabs.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? tabs.length - 1
              : -1;
    if (next < 0) return;
    event.preventDefault();
    this.selectTab(tabs[next]);
    void this.updateComplete.then(() =>
      this.shadowRoot
        ?.querySelector<HTMLButtonElement>(`#tab-${tabs[next]}`)
        ?.focus(),
    );
  }
  private intensityColor(value: number) {
    return (
      [
        "var(--disabled-text-color, #9e9e9e)",
        "var(--green-color, #4caf50)",
        "var(--light-green-color, #8bc34a)",
        "var(--yellow-color, #ffeb3b)",
        "var(--orange-color, #ff9800)",
        "var(--red-color, #f44336)",
      ][value] ?? "var(--red-color, #f44336)"
    );
  }
  private intensityStyle(signal: Signal) {
    const maximum = signal.intensity_max!;
    const stops = Array.from(
      { length: maximum + 1 },
      (_, value) => `${this.intensityColor(value)} ${(value / maximum) * 100}%`,
    );
    return `--intensity-color: ${this.intensityColor(this.intensities[signal.id] ?? 0)}; --intensity-gradient: linear-gradient(to right, ${stops.join(", ")});`;
  }
  private renderSignals(
    manage: boolean,
    signals?: Signal[],
    label = this.t("Pulse signals"),
  ) {
    return html`
      <section class="signals" aria-label=${label}>
        ${(signals ?? this.catalogue.filter((signal) => !signal.archived)).map(
          (signal) => {
            const feedback = this.feedback[signal.id];
            return html`<article
              data-signal=${signal.id}
              class=${manage
                ? `catalogue-card ${this.dropTarget === signal.id ? "drop-target" : ""} ${this.drag?.source.id === signal.id ? "dragging" : ""}`
                : "send-card"}
              @pointerdown=${(event: PointerEvent) => {
                if (manage) this.startDrag(event, signal);
              }}
              @pointermove=${this.updateDrag}
              @pointerup=${this.finishDrag}
              @pointercancel=${(event: PointerEvent) =>
                this.finishDrag(event, true)}
              @lostpointercapture=${(event: PointerEvent) =>
                this.finishDrag(event, true)}
              @touchmove=${this.dragTouchMove}
              @contextmenu=${(event: Event) => {
                if (manage) event.preventDefault();
              }}
            >
              ${manage
                ? html`<div class="catalogue-card-header">
                    <div class="signal-heading">
                      <ha-icon style=${`color: ${this.signalColor(signal)}`} .icon=${signal.icon}></ha-icon>
                      <h3 class="signal-title">${signal.label}</h3>
                    </div>
                    <button
                      class="favorite"
                      title=${this.t("Add or remove from favorites")}
                      aria-label=${this.t("Favorite: {name}", {
                        name: signal.label,
                      })}
                      aria-pressed=${this.preferences.favorites.includes(
                        signal.id,
                      )}
                      ?disabled=${this.preferencesBusy ||
                      this.backupActive ||
                      !this.hass?.connected}
                      @click=${() =>
                        this.savePreferences({
                          favorites: this.preferences.favorites.includes(
                            signal.id,
                          )
                            ? this.preferences.favorites.filter(
                                (id) => id !== signal.id,
                              )
                            : [...this.preferences.favorites, signal.id],
                        })}
                    >
                      <ha-icon
                        .icon=${this.preferences.favorites.includes(signal.id)
                          ? "mdi:star"
                          : "mdi:star-outline"}
                        aria-hidden="true"
                      ></ha-icon>
                    </button>
                    <button
                      class="edit-signal"
                      aria-label=${this.t("Edit: {name}", {
                        name: signal.label,
                      })}
                      title=${this.t("Edit")}
                      ?disabled=${this.saving || this.backupActive}
                      @click=${() => {
                        this.duplicating = false;
                        this.editing = signal;
                        this.editorMessage = "";
                      }}
                    >
                      <ha-icon icon="mdi:pencil" aria-hidden="true"></ha-icon
                      ><span class="sr-only">${this.t("Edit")}</span>
                    </button>
                    <button
                      class="duplicate-signal"
                      aria-label=${this.t("Duplicate: {name}", { name: signal.label })}
                      title=${this.t("Duplicate")}
                      ?disabled=${this.saving || this.backupActive}
                      @click=${() => {
                        this.duplicating = true;
                        this.editing = { ...signal };
                        this.editorMessage = "";
                      }}
                    >
                      <ha-icon icon="mdi:content-copy" aria-hidden="true"></ha-icon>
                      <span class="sr-only">${this.t("Duplicate")}</span>
                    </button>
                    <p class="preview">${signal.message}</p>
                    ${signal.intensity_min != null &&
                    signal.intensity_max != null
                      ? html`<p class="catalogue-intensity">
                          ${this.t("Intensity: {min} to {max}", {
                            min: signal.intensity_min!,
                            max: signal.intensity_max!,
                          })}
                        </p>`
                      : ""}
                  </div>`
                : html`<div class="send-row">
                    <ha-icon style=${`color: ${this.signalColor(signal)}`} .icon=${signal.icon} aria-hidden="true"></ha-icon
                    ><span class="send-label">${signal.label}</span
                    ><button
                      class="send send-action"
                      title=${this.t("Send: {name}", { name: signal.label })}
                      aria-label=${this.t("Send: {name}", {
                        name: signal.label,
                      })}
                      ?disabled=${!this.hass?.connected ||
                      this.backupActive ||
                      !!feedback?.busy ||
                      !!feedback?.uncertain}
                      @click=${() => this.send(signal)}
                    >
                      <ha-icon icon="mdi:send" aria-hidden="true"></ha-icon>
                    </button>
                  </div>`}
              ${!manage &&
              signal.intensity_min != null &&
              signal.intensity_max != null
                ? html` <label
                    class="send-intensity"
                    style=${this.intensityStyle(signal)}
                  >
                    <span class="intensity-heading"
                      ><span>${this.t("Intensity")}</span
                      ><output
                        >${this.intensities[signal.id] === undefined
                          ? this.t("No intensity")
                          : `${this.intensities[signal.id]} / ${signal.intensity_max}`}</output
                      ></span
                    >
                    <input
                      type="range"
                      min="0"
                      max=${signal.intensity_max}
                      step="1"
                      aria-label=${this.t("Intensity for {name}", {
                        name: signal.label,
                      })}
                      aria-valuetext=${this.intensities[signal.id] === undefined
                        ? this.t("No intensity")
                        : this.t("{value} out of {max}", {
                            value: this.intensities[signal.id]!,
                            max: signal.intensity_max,
                          })}
                      ?disabled=${!this.hass?.connected ||
                      this.backupActive ||
                      !!feedback?.busy ||
                      !!feedback?.uncertain}
                      .value=${String(this.intensities[signal.id] ?? 0)}
                      @input=${(event: Event) => {
                        const value = Number(
                          (event.target as HTMLInputElement).value,
                        );
                        this.intensities = {
                          ...this.intensities,
                          [signal.id]: value === 0 ? undefined : value,
                        };
                      }}
                    />
                    <span class="intensity-graduations" aria-hidden="true"
                      >${Array.from(
                        { length: signal.intensity_max + 1 },
                        (_, value) =>
                          html`<span
                            class=${(this.intensities[signal.id] ?? 0) === value
                              ? "selected"
                              : ""}
                            style=${`--tick-color: ${this.intensityColor(value)}`}
                            >${value}</span
                          >`,
                      )}</span
                    >
                  </label>`
                : ""}
              ${!manage && feedback
                ? html`${feedback.uncertain
                    ? html`<button
                        ?disabled=${feedback.busy || !this.hass?.connected}
                        @click=${() => this.send(signal, true)}
                      >
                        ${this.t("Retry the same send")}
                      </button>`
                    : ""}
                  ${feedback.result?.persistence === "pending"
                    ? html`<button
                        ?disabled=${feedback.busy || !this.hass?.connected}
                        @click=${() => this.checkStatus(signal)}
                      >
                        ${this.t("Check persistence")}
                      </button>`
                    : ""}`
                : ""}
            </article>`;
          },
        )}
      </section>
      ${!signals && !this.catalogue.some((signal) => !signal.archived)
        ? html`<div class="empty-state">
            <ha-icon icon="mdi:message-outline"></ha-icon>
            <h3>${this.t("No signals available")}</h3>
            <p>
              ${this.t(
                "Create or restore a signal in the catalogue to get started.",
              )}
            </p>
          </div>`
        : ""}
    `;
  }
  private renderCategorySections(manage = false) {
    const active = this.catalogue.filter((signal) => !signal.archived);
    if (!active.length && !manage)
      return html`<div class="empty-state">
        <ha-icon icon="mdi:message-outline"></ha-icon>
        <h3>${this.t("No signals available")}</h3>
        <p>
          ${this.t(
            "Create or restore a signal in the catalogue to get started.",
          )}
        </p>
      </div>`;
    // Include categories referenced by signals even when archived or absent from bootstrap.
    const ids = [
      ...new Set([
        ...this.categories.map((category) => category.id),
        ...active.map((signal) => signal.category_id ?? ""),
        ...(manage ? [""] : []),
      ]),
    ];
    return ids.map((id, index) => {
      const signals = active.filter(
        (signal) => (signal.category_id ?? "") === id,
      );
      const category = this.categories.find((category) => category.id === id);
      if (!signals.length && (!manage || category?.archived)) return "";
      const label = id
        ? (category?.label ??
          signals[0]?.category_label ??
          this.t("Other signals"))
        : this.t("Uncategorized");
      return html`<section
        class=${`signal-section ${manage && this.dropCategory === id ? "category-drop-target" : ""}`}
        data-category=${id}
        aria-labelledby=${`${manage ? "catalogue" : "send"}-category-${index}`}
      >
        <h3 id=${`${manage ? "catalogue" : "send"}-category-${index}`}>
          <ha-icon
            style=${`color: ${category?.color || "var(--secondary-text-color, #727272)"}`}
            .icon=${category?.icon ?? "mdi:folder-outline"}
            aria-hidden="true"
          ></ha-icon
          >${label}<span class="section-count">${signals.length}</span>
        </h3>
        ${signals.length
          ? this.renderSignals(manage, signals, label)
          : html`<p class="category-drop-hint">
              ${this.t("Drop a signal here to assign it to this category.")}
            </p>`}
      </section>`;
    });
  }
  private async debugNotify(event: Event) {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const data = new FormData(form);
    const signal = this.catalogue.find(
      (item) => item.id === data.get("signal_id"),
    );
    const hass = this.hass;
    if (!signal || !hass?.connected || this.debugBusy || this.backupActive)
      return;
    const generation = this.generation;
    this.debugBusy = true;
    this.debugMessage = "";
    try {
      const result = await hass.callWS<{
        notifications: Record<string, string>;
      }>({
        type: "telepath/debug/notify",
        recipient_id: data.get("recipient_id"),
        signal_id: signal.id,
        version: signal.version,
        ...(signal.intensity_min != null
          ? { intensity: signal.intensity_min }
          : {}),
      });
      if (generation !== this.generation) return;
      this.debugMessage = Object.entries(result.notifications)
        .map(([target, status]) => `${target}: ${this.t(status)}`)
        .join(" · ");
    } catch {
      if (generation !== this.generation) return;
      this.debugMessage = this.t(
        "Test outcome unknown. Check the phone before trying again.",
      );
    } finally {
      if (generation === this.generation) this.debugBusy = false;
    }
  }

  private renderDeleteButton(kind: "signal" | "category", item: Signal | Category) {
    if (!this.hass?.user.is_admin) return "";
    return html`<button
      type="button"
      class="archive-action delete-definition catalogue-delete"
      aria-label=${`${this.t("Delete")}: ${item.label}`}
      title=${this.t("Delete")}
      ?disabled=${this.historyBusy || this.saving || this.backupActive || !this.hass.connected}
      @click=${() => this.deleteDefinition(kind, item)}
    ><ha-icon icon="mdi:trash-can-outline" aria-hidden="true"></ha-icon>
      <span class="sr-only">${this.t("Delete")}</span></button>`;
  }

  private async deleteDefinition(kind: "signal" | "category", item: Signal | Category) {
    const hass = this.hass;
    if (!hass?.user.is_admin || !hass.connected || this.historyBusy || this.backupActive ||
      !window.confirm(`${this.t("Permanently delete this item? History is preserved. Category signals become uncategorized.")}\n${item.label}`)) return;
    const generation = this.generation;
    this.historyBusy = true;
    this.historyMessage = "";
    try {
      const result = await hass.callWS<{ catalogue: Signal[]; categories: Category[] }>({
        type: "telepath/definition/delete", kind, definition_id: item.id,
        version: item.version, confirmed: true,
      });
      if (generation !== this.generation) return;
      this.catalogue = result.catalogue;
      this.categories = result.categories;
      this.editing = undefined;
      this.categoryEditing = undefined;
      this.historyMessage = this.t("Item deleted.");
    } catch {
      if (generation === this.generation)
        this.historyMessage = this.t("Deletion not confirmed. Please refresh and try again.");
    } finally {
      if (generation === this.generation) this.historyBusy = false;
    }
  }

  private async clearHistory() {
    const hass = this.hass;
    if (
      !hass?.connected ||
      this.historyBusy ||
      this.backupActive ||
      !window.confirm(
        this.t(
          "Permanently delete all shared exchange history? This cannot be undone.",
        ),
      )
    )
      return;
    const generation = this.generation;
    this.historyBusy = true;
    this.historyMessage = "";
    try {
      await hass.callWS({ type: "telepath/history/clear", confirmed: true });
      if (generation !== this.generation) return;
      ++this.statisticsRequest;
      this.statisticsBusy = false;
      this.statistics = undefined;
      this.feedback = {};
      this.historyMessage = this.t("History deleted.");
    } catch (error) {
      if (generation !== this.generation) return;
      this.historyMessage = this.t(
        (error as { code?: string })?.code === "busy"
          ? "A send is in progress. Try again once it has finished."
          : "Deletion not confirmed. Please try again.",
      );
    } finally {
      this.historyBusy = false;
    }
  }

  private renderDebug() {
    return html`<details
      ?open=${this.debugOpen}
      @toggle=${(event: Event) => {
        this.debugOpen = (event.currentTarget as HTMLDetailsElement).open;
      }}
    >
      <summary>Debug</summary>
      <p>
        ${this.t(
          "Send a TEST notification without adding it to history. A successful call does not confirm delivery. Scaled signals use their minimum intensity.",
        )}
      </p>
      <form @submit=${this.debugNotify}>
        <label
          >${this.t("Recipient")}<select
            name="recipient_id"
            required
            ?disabled=${this.debugBusy}
          >
            ${this.participants.map(
              (person) =>
                html`<option value=${person.id}>${person.name}</option>`,
            )}
          </select></label
        >
        <label
          >${this.t("Signal")}<select
            name="signal_id"
            required
            ?disabled=${this.debugBusy}
          >
            ${this.catalogue
              .filter((signal) => !signal.archived)
              .map(
                (signal) =>
                  html`<option value=${signal.id}>${signal.label}</option>`,
              )}
          </select></label
        >
        <button
          type="submit"
          ?disabled=${this.debugBusy ||
          this.backupActive ||
          !this.catalogue.some((signal) => !signal.archived)}
        >
          ${this.t("Send test notification")}
        </button>
      </form>
      <p role="status">${this.debugMessage}</p>
    </details>`;
  }

  render() {
    const favorites = this.catalogue.filter(
      (signal) =>
        !signal.archived && this.preferences.favorites.includes(signal.id),
    );
    const tabs = [
      {
        id: "send",
        label: this.t("Send"),
        path: "M22 2 9 15 M22 2 15 22 9 15 2 9Z",
      },
      {
        id: "catalogue",
        label: this.t("Catalogue"),
        path: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
      },
      {
        id: "statistics",
        label: this.t("Statistics"),
        path: "M3 3v18h18 M7 16v-5 M12 16V7 M17 16v-8",
      },
      {
        id: "advanced",
        label: this.t("Advanced"),
        path: "M4 7h16 M4 17h16 M9 4v6 M15 14v6",
      },
    ].filter((tab) => this.availableTabs().includes(tab.id));
    return html` <header>
        <button
          class="menu-button"
          aria-label=${this.t("Open the Home Assistant menu")}
          @click=${this.openMenu}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M3 6h18v2H3V6m0 5h18v2H3v-2m0 5h18v2H3v-2"></path>
          </svg>
        </button>
        <div><h1>Telepath</h1></div>
        <div class="header-actions">
          <div
            class="connection-indicator"
            role="status"
            aria-live="polite"
            title=${this.busy
              ? this.t("Connecting to Telepath…")
              : this.t(this.status)}
          >
            <span
              class="status-dot"
              aria-hidden="true"
              data-ready=${!this.busy &&
              this.authorized &&
              this.status === "Connected to Telepath."}
            ></span>
            <span class="sr-only"
              >${this.busy
                ? this.t("Connecting to Telepath…")
                : this.t(this.status)}</span
            >
          </div>
          <button
            class="refresh"
            aria-label=${this.t("Refresh connection and catalogue")}
            title=${this.t("Refresh connection and catalogue")}
            ?disabled=${this.busy ||
            !this.hass?.connected ||
            Object.values(this.feedback).some((entry) => entry.busy)}
            @click=${this.refresh}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                d="M20 7v5h-5 M4 17v-5h5 M6.1 6.1A8 8 0 0 1 20 12 M4 12a8 8 0 0 0 13.9 5.9"
              ></path>
            </svg>
          </button>
        </div>
      </header>
      <main>
        ${!this.authorized
          ? html`<div class="empty-state" role="status">
              <ha-icon icon="mdi:message-outline" aria-hidden="true"></ha-icon>
              <h2>Telepath</h2>
              <p>
                ${this.busy
                  ? this.t("Connecting to Telepath…")
                  : this.t(this.status)}
              </p>
            </div>`
          : ""}
        ${this.authorized
          ? html`
              <section
                role="tabpanel"
                tabindex="0"
                id="panel-send"
                aria-labelledby="tab-send"
                ?hidden=${!this.canSend || this.activeTab !== "send"}
              >
                <div class="page-heading send-page-heading">
                  <h2>${this.t("Send")}</h2>
                  <p>${this.t("Choose a signal to send.")}</p>
                </div>
                ${favorites.length
                  ? html`<section
                      class="signal-section favorites-section"
                      aria-labelledby="favorites-heading"
                    >
                      <h3 id="favorites-heading">
                        <ha-icon icon="mdi:star" aria-hidden="true"></ha-icon
                        >${this.t("Favorites")}<span class="section-count"
                          >${favorites.length}</span
                        >
                      </h3>
                      ${this.renderSignals(
                        false,
                        favorites,
                        this.t("Favorite signals"),
                      )}
                    </section>`
                  : ""}
                ${this.renderCategorySections()}
                <p class="notice">
                  ${this.t(
                    "A successful call does not guarantee delivery or reading.",
                  )}
                </p>
              </section>
              <section
                role="tabpanel"
                tabindex="0"
                id="panel-catalogue"
                aria-labelledby="tab-catalogue"
                ?hidden=${this.activeTab !== "catalogue"}
              >
                <div class="page-heading heading-actions">
                  <div>
                    <span class="eyebrow">${this.t("Your own words")}</span>
                    <h2>${this.t("The shared catalogue")}</h2>
                    <p>
                      ${this.t(
                        "Create your signals and arrange their display order.",
                      )}
                    </p>
                  </div>
                  <div class="catalogue-toolbar">
                    <button
                      @click=${() => {
                        this.categoriesOpen = true;
                      }}
                    >
                      ${this.t("Manage categories")}</button
                    ><button
                      class="primary"
                      ?disabled=${this.saving || this.backupActive}
                      @click=${() => {
                        this.duplicating = false;
                        this.editing = null;
                        this.editorMessage = "";
                      }}
                    >
                      ${this.t("Create a signal")}
                    </button>
                  </div>
                </div>
                <p class="notice">
                  ${this.t("Stars mark your personal favorites in Send.")}
                </p>
                <p role="status">${this.t(this.preferencesMessage)}</p>

                <p role="status" aria-live="polite">
                  ${this.t(this.editorMessage)}
                </p>
                <p role="status" aria-live="polite">${this.historyMessage}</p>
                ${this.renderCategorySections(true)}
                <details>
                  <summary>
                    ${this.t("Archived signals ·")}
                    ${this.catalogue.filter((signal) => signal.archived).length}
                  </summary>
                  <p>
                    ${this.t(
                      "Restoring makes the signal available for new sends and preserves its history.",
                    )}
                  </p>
                  ${this.catalogue
                    .filter((signal) => signal.archived)
                    .map(
                      (signal) =>
                        html`<article>
                          <h3>${signal.label}</h3>
                          <button
                      class="duplicate-signal"
                      aria-label=${this.t("Duplicate: {name}", { name: signal.label })}
                      title=${this.t("Duplicate")}
                      ?disabled=${this.saving || this.backupActive}
                      @click=${() => {
                        this.duplicating = true;
                        this.editing = { ...signal };
                        this.editorMessage = "";
                      }}
                    >
                      <ha-icon icon="mdi:content-copy" aria-hidden="true"></ha-icon>
                      <span class="sr-only">${this.t("Duplicate")}</span>
                    </button>
                    <p class="preview">${signal.message}</p>
                          <small
                            >${signal.category_label ??
                            this.t("Uncategorized")}</small
                          >
                          <button
                            ?disabled=${this.saving || this.backupActive}
                            @click=${() =>
                              this.editCatalogue({
                                signal_id: signal.id,
                                version: signal.version,
                                restore: true,
                              })}
                          >
                            ${this.t("Restore")}
                          </button>
                        </article>`,
                    )}
                </details>
              </section>
              <section
                role="tabpanel"
                tabindex="0"
                id="panel-statistics"
                aria-labelledby="tab-statistics"
                ?hidden=${this.activeTab !== "statistics"}
              >
                <div class="page-heading">
                  <span class="eyebrow">${this.t("Take a step back")}</span>
                  <h2>${this.t("Your exchanges in perspective")}</h2>
                  <p>${this.t("Explore shared signals at your own pace.")}</p>
                </div>
                ${this.renderStatistics()}
              </section>
              <section
                role="tabpanel"
                tabindex="0"
                id="panel-advanced"
                aria-labelledby="tab-advanced"
                ?hidden=${this.activeTab !== "advanced"}
              >
                <div class="page-heading"><h2>${this.t("Advanced")}</h2></div>
                ${this.renderDebug()}
                ${this.hass?.user.is_admin
                  ? html`<section>
                      <h3>${this.t("Delete a signal or category")}</h3>
                      <p>${this.t("History is preserved. Deleting a category leaves its signals uncategorized.")}</p>
                      ${(["signal", "category"] as const).map((kind) => html`
                        <h4>${this.t(kind === "signal" ? "Signal" : "Category")}</h4>
                        <div class="signals deletion-tiles">
                          ${(kind === "signal" ? this.catalogue : this.categories).map((item) => html`
                            <article class="catalogue-card deletion-card">
                              <div class="catalogue-card-header">
                                <div class="signal-heading">
                                  <ha-icon style=${`color: ${item.color || "var(--secondary-text-color, #727272)"}`} .icon=${item.icon ?? "mdi:folder-outline"} aria-hidden="true"></ha-icon>
                                  <h3 class="signal-title">${item.label}</h3>
                                </div>
                                <button class="archive-action delete-definition"
                                  aria-label=${`${this.t("Delete")} : ${item.label}`}
                                  title=${this.t("Delete")}
                                  ?disabled=${this.historyBusy || this.saving || this.backupActive || !this.hass?.connected}
                                  @click=${() => this.deleteDefinition(kind, item)}>
                                  <ha-icon icon="mdi:trash-can-outline" aria-hidden="true"></ha-icon>
                                  <span class="sr-only">${this.t("Delete")}</span>
                                </button>
                                ${"message" in item ? html`<p class="preview">${item.message}</p>` : ""}
                                ${item.archived ? html`<small class="catalogue-intensity">${this.t("Archived")}</small>` : ""}
                              </div>
                            </article>`)}
                        </div>
                      `)}
                      <h3>${this.t("History")}</h3>
                      <p>
                        ${this.t(
                          "Permanently deletes exchange history for both participants. Signals, categories and preferences are preserved.",
                        )}
                      </p>
                      <button
                        class="clear-history"
                        ?disabled=${this.historyBusy ||
                        this.backupActive ||
                        !this.hass?.connected}
                        @click=${this.clearHistory}
                      >
                        ${this.t("Delete all history")}
                      </button>
                      <p role="status">${this.historyMessage}</p>
                    </section>`
                  : ""}
              </section>
            `
          : ""}
      </main>
      ${this.authorized ? this.renderEditor() : ""}
      ${this.authorized ? this.renderCategoryEditor() : ""}
      ${this.authorized ? this.renderCategories() : ""}
      ${this.authorized
        ? html`
            <nav
              role="tablist"
              aria-label=${this.t("Telepath navigation")}
              @keydown=${this.tabKeydown}
            >
              ${tabs.map(
                (tab) =>
                  html`<button
                    role="tab"
                    id=${`tab-${tab.id}`}
                    aria-controls=${`panel-${tab.id}`}
                    aria-selected=${this.activeTab === tab.id}
                    tabindex=${this.activeTab === tab.id ? 0 : -1}
                    @click=${() => this.selectTab(tab.id)}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d=${tab.path}></path></svg
                    ><span>${tab.label}</span>
                  </button>`,
              )}
            </nav>
          `
        : ""}`;
  }
}
if (!customElements.get("telepath-panel"))
  customElements.define("telepath-panel", TelepathPanel);
