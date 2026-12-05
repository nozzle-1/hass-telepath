import { afterEach, describe, expect, it, vi } from "vitest";
import { TelepathPanel } from "../src/telepath-panel";

const ready = { storage_state: "ready", backup_active: false,
  total: 0, sent: 0, received: 0, time_zone: "UTC", daily: [], signals: [] };
const deferred = () => {
  let resolve!: (value: typeof ready) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<typeof ready>((yes, no) => {
    resolve = yes;
    reject = no;
  });
  return { promise, resolve, reject };
};
const session = (callWS = vi.fn().mockResolvedValue(ready), id = "a") => ({
  language: "fr",
  connected: true,
  connection: {},
  user: { id },
  callWS,
});
async function settle(panel: TelepathPanel) {
  await panel.updateComplete;
  await Promise.resolve();
  await panel.updateComplete;
}
const toasts = new WeakMap<TelepathPanel, CustomEvent[]>();
async function mount(hass = session()) {
  const panel = new TelepathPanel();
  toasts.set(panel, []);
  panel.addEventListener("hass-notification", (event) => {
    toasts.get(panel)!.push(event as CustomEvent);
  });
  panel.hass = hass;
  document.body.append(panel);
  await settle(panel);
  return panel;
}
const status = (panel: TelepathPanel) =>
  panel.shadowRoot!.querySelector('[role="status"]')!.textContent;
const retry = (panel: TelepathPanel) =>
  panel.shadowRoot!.querySelector("header .refresh") as HTMLButtonElement;

afterEach(() => {
  vi.useRealTimers();
  document.body.replaceChildren();
  localStorage.clear();
});

describe("panel height", () => {
  it("blocks outer WebView scrolling while allowing content and nested scrollers", async () => {
    const panel = await mount();
    const main = panel.shadowRoot!.querySelector("main")!;
    main.style.overflowY = "scroll";
    Object.defineProperties(main, {
      clientHeight: { configurable: true, value: 400 },
      scrollHeight: { configurable: true, value: 400 },
    });
    const wheel = (target: Element, deltaY: number) => {
      const event = new WheelEvent("wheel", {
        deltaY, bubbles: true, composed: true, cancelable: true,
      });
      target.dispatchEvent(event);
      return event.defaultPrevented;
    };
    expect(wheel(main, 80)).toBe(true);
    expect(wheel(main, -80)).toBe(true);
    expect(wheel(panel.shadowRoot!.querySelector("header")!, 80)).toBe(true);
    Object.defineProperty(main, "scrollHeight", { value: 900 });
    expect(wheel(main, 80)).toBe(false);
    expect(wheel(main, -80)).toBe(true);
    main.scrollTop = 500;
    expect(wheel(main, 80)).toBe(true);
    expect(wheel(main, -80)).toBe(false);
    const nested = document.createElement("div");
    nested.style.overflowY = "auto";
    Object.defineProperties(nested, {
      clientHeight: { value: 100 }, scrollHeight: { value: 300 },
    });
    main.append(nested);
    expect(wheel(nested, 80)).toBe(false);
    const touch = (type: string, y: number) => {
      const event = new Event(type, { bubbles: true, composed: true, cancelable: true });
      Object.defineProperty(event, "touches", { value: [{ clientX: 20, clientY: y }] });
      main.dispatchEvent(event);
      return event.defaultPrevented;
    };
    touch("touchstart", 200);
    expect(touch("touchmove", 100)).toBe(true);
    expect(touch("touchmove", 200)).toBe(false);
  });

  it("fills the visible space below its offset and follows viewport changes", async () => {
    let frame: FrameRequestCallback | undefined;
    const raf = vi
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((callback) => {
        frame = callback;
        return 1;
      });
    const viewport = Object.assign(new EventTarget(), {
      height: 700,
      offsetTop: 0,
    });
    vi.stubGlobal("visualViewport", viewport);
    try {
      const panel = await mount();
      vi.spyOn(panel, "getBoundingClientRect").mockReturnValue({
        top: 56,
      } as DOMRect);
      frame!(0);
      expect(panel.style.getPropertyValue("--telepath-panel-height")).toBe(
        "644px",
      );
      // Companion may scroll/pan the document while keeping the same layout.
      vi.stubGlobal("scrollY", 120);
      vi.mocked(panel.getBoundingClientRect).mockReturnValue({ top: -64 } as DOMRect);
      viewport.offsetTop = 120;
      viewport.dispatchEvent(new Event("resize"));
      frame!(0);
      expect(panel.style.getPropertyValue("--telepath-panel-height")).toBe("644px");
      viewport.height = 500;
      viewport.dispatchEvent(new Event("resize"));
      frame!(0);
      expect(panel.style.getPropertyValue("--telepath-panel-height")).toBe(
        "444px",
      );
      panel.remove();
      raf.mockClear();
      viewport.dispatchEvent(new Event("resize"));
      window.dispatchEvent(new Event("resize"));
      expect(raf).not.toHaveBeenCalled();
    } finally {
      document.body.replaceChildren();
      vi.unstubAllGlobals();
      raf.mockRestore();
    }
  });
});

describe("qualification panel session boundary", () => {
  it("uses the authenticated HA API and renders a successful connection", async () => {
    const hass = session();
    const panel = await mount(hass);
    expect(hass.callWS).toHaveBeenCalledExactlyOnceWith({
      type: "telepath/bootstrap",
    });
    expect(status(panel)).toContain("Connexion à Telepath établie");
    expect(panel.shadowRoot!.textContent).not.toContain("recipient_id");
  });

  it.each([
    ["unauthorized", "Accès réservé"],
    ["not_loaded", "L’intégration Telepath est indisponible"],
    ["unknown", "Vous pouvez réessayer"],
  ])(
    "renders %s errors without exposing the server payload",
    async (code, message) => {
      const panel = await mount(
        session(vi.fn().mockRejectedValue({ code, message: "SECRET" })),
      );
      expect(status(panel)).toContain(message);
      expect(panel.shadowRoot!.textContent).not.toContain("SECRET");
      expect(retry(panel).disabled).toBe(false);
    },
  );

  it("ignores a late response after changing accounts", async () => {
    const old = deferred();
    const panel = await mount(session(vi.fn().mockReturnValue(old.promise)));
    panel.hass = session(
      vi.fn().mockRejectedValue({ code: "unauthorized" }),
      "third-party",
    );
    await settle(panel);
    old.resolve(ready);
    await settle(panel);
    expect(status(panel)).toContain("Accès réservé");
  });

  it("disables retry while offline and ignores a late failure after reconnecting", async () => {
    const old = deferred();
    const hass = session(vi.fn().mockReturnValue(old.promise));
    const panel = await mount(hass);
    panel.hass = { ...hass, connected: false };
    await settle(panel);
    expect(status(panel)).toContain("interrompue");
    expect(retry(panel).disabled).toBe(true);
    panel.hass = session();
    await settle(panel);
    old.reject({ code: "unauthorized" });
    await settle(panel);
    expect(status(panel)).toContain("Connexion à Telepath établie");
  });

  it("refreshes after removal and reattachment without accepting the old response", async () => {
    const old = deferred();
    const callWS = vi
      .fn()
      .mockReturnValueOnce(old.promise)
      .mockResolvedValue(ready);
    const panel = await mount(session(callWS));
    panel.remove();
    document.body.append(panel);
    await settle(panel);
    old.reject({ code: "unauthorized" });
    await settle(panel);
    expect(callWS).toHaveBeenCalledTimes(2);
    expect(status(panel)).toContain("Connexion à Telepath établie");
  });

  it("does not request bootstrap on unrelated HA state updates", async () => {
    const hass = session();
    const panel = await mount(hass);
    panel.hass = { ...hass };
    await settle(panel);
    expect(hass.callWS).toHaveBeenCalledTimes(1);
  });

  it("allows explicit retry after a transient error", async () => {
    const callWS = vi
      .fn()
      .mockRejectedValueOnce({ code: "unknown" })
      .mockResolvedValue(ready);
    const panel = await mount(session(callWS));
    retry(panel).click();
    await settle(panel);
    expect(callWS).toHaveBeenCalledTimes(2);
    expect(status(panel)).toContain("Connexion à Telepath établie");
  });

  it.each([
    [{ ...ready, backup_active: true }, "Sauvegarde en cours"],
    [
      { ...ready, storage_state: "failed" },
      "stockage Telepath est indisponible",
    ],
  ])("distinguishes technical availability: %j", async (result, message) => {
    const panel = await mount(session(vi.fn().mockResolvedValue(result)));
    expect(status(panel)).toContain(message);
  });
});

const signal = {
  id: "opaque-signal",
  version: 1,
  label: "Affection",
  message: "Je ressens une vague d’affection.",
  icon: "mdi:heart-outline",
  kind: "pulse",
};
const catalogueReady = { ...ready, catalogue: [signal] };
const sent = {
  instance_id: "opaque-instance",
  persistence: "persisted",
  notifications: { "notify.mobile_app_peer": "called" },
};
const sendButton = (panel: TelepathPanel) =>
  panel.shadowRoot!.querySelector(".send") as HTMLButtonElement;
const feedbackText = (panel: TelepathPanel) =>
  toasts.get(panel)?.at(-1)?.detail.message;

describe("pulse communication", () => {
  it("sends one server-defined signal without supplying identity, content or target", async () => {
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(catalogueReady)
      .mockResolvedValue(sent);
    const panel = await mount(session(callWS));
    expect(sendButton(panel).getAttribute("aria-label")).toContain("Affection");
    sendButton(panel).click();
    sendButton(panel).click();
    await settle(panel);
    expect(callWS).toHaveBeenCalledTimes(2);
    const payload = callWS.mock.calls[1][0];
    expect(payload).toEqual({
      type: "telepath/send",
      command_id: expect.any(String),
      signal_id: signal.id,
      version: 1,
    });
    expect(payload.command_id).toMatch(/^[0-9a-f-]{36}$/);
    expect(panel.shadowRoot!.querySelector(".feedback")).toBeNull();
    expect(toasts.get(panel)?.at(-1)).toMatchObject({ bubbles: true, composed: true });
    expect(feedbackText(panel)).toContain("Signal enregistré");
    expect(feedbackText(panel)).toContain("1/1 appel");
    expect(panel.shadowRoot!.textContent).not.toContain(
      "notify.mobile_app_peer",
    );
  });

  it("recovers an ambiguous result with the same command ID", async () => {
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(catalogueReady)
      .mockRejectedValueOnce({ code: "unknown", message: "SECRET" })
      .mockResolvedValue(sent);
    const panel = await mount(session(callWS));
    sendButton(panel).click();
    await settle(panel);
    expect(sendButton(panel).disabled).toBe(true);
    expect(feedbackText(panel)).toContain("Résultat inconnu");
    expect(feedbackText(panel)).not.toContain("SECRET");
    const resume = [
      ...panel.shadowRoot!.querySelectorAll("article button"),
    ].find((button) =>
      button.textContent?.includes("Reprendre"),
    ) as HTMLButtonElement;
    resume.click();
    await settle(panel);
    expect(callWS.mock.calls[2][0]).toEqual(callWS.mock.calls[1][0]);
    expect(feedbackText(panel)).toContain("Signal enregistré");
  });

  it("keeps an ambiguous command when explicitly refreshing the catalogue", async () => {
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(catalogueReady)
      .mockRejectedValueOnce({ code: "unknown" })
      .mockResolvedValue(catalogueReady);
    const panel = await mount(session(callWS));
    sendButton(panel).click();
    await settle(panel);
    retry(panel).click();
    await settle(panel);
    expect(sendButton(panel).disabled).toBe(true);
    expect(feedbackText(panel)).toContain("Résultat inconnu");
  });

  it("checks pending durability without resending the notification", async () => {
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(catalogueReady)
      .mockResolvedValueOnce({ ...sent, persistence: "pending" })
      .mockResolvedValue(sent);
    const panel = await mount(session(callWS));
    sendButton(panel).click();
    await settle(panel);
    expect(feedbackText(panel)).toContain("conservation non garantie");
    const check = [
      ...panel.shadowRoot!.querySelectorAll("article button"),
    ].find((button) =>
      button.textContent?.includes("Vérifier"),
    ) as HTMLButtonElement;
    check.click();
    await settle(panel);
    expect(callWS.mock.calls[2][0]).toEqual({
      ...callWS.mock.calls[1][0],
      type: "telepath/command",
    });
    expect(feedbackText(panel)).toContain("Signal enregistré");
  });

  it("does not render a late send result under a different account", async () => {
    let resolve!: (value: typeof sent) => void;
    const pending = new Promise<typeof sent>((yes) => {
      resolve = yes;
    });
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(catalogueReady)
      .mockReturnValueOnce(pending);
    const panel = await mount(session(callWS));
    sendButton(panel).click();
    await settle(panel);
    panel.hass = session(
      vi.fn().mockRejectedValue({ code: "unauthorized" }),
      "third",
    );
    await settle(panel);
    resolve(sent);
    await settle(panel);
    expect(sendButton(panel)).toBeNull();
    expect(feedbackText(panel)).toBeUndefined();
    expect(status(panel)).toContain("Accès réservé");
  });

  it("shows partial notification failure without claiming delivery", async () => {
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(catalogueReady)
      .mockResolvedValue({
        ...sent,
        notifications: { first: "called", second: "failed", third: "timeout" },
      });
    const panel = await mount(session(callWS));
    sendButton(panel).click();
    await settle(panel);
    expect(feedbackText(panel)).toContain("1/3 appel");
    expect(feedbackText(panel)).toContain("résultats sont inconnus");
  });

  it("disables new sends during a reported backup", async () => {
    const panel = await mount(
      session(
        vi.fn().mockResolvedValue({ ...catalogueReady, backup_active: true }),
      ),
    );
    expect(sendButton(panel).disabled).toBe(true);
  });
});

describe("optional intensity", () => {
  const scaled = {
    ...ready,
    catalogue: [{ ...signal, intensity_min: 1, intensity_max: 5 }],
  };
  it("starts without a declaration, sends the chosen value and resets after success", async () => {
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(scaled)
      .mockResolvedValue(sent);
    const panel = await mount(session(callWS));
    const select = panel.shadowRoot!.querySelector<HTMLInputElement>(
      'article input[type="range"]',
    )!;
    expect(select.value).toBe("0");
    expect(select.min).toBe("0");
    expect(select.max).toBe("5");
    expect(select.getAttribute("aria-valuetext")).toBe("Sans intensité");
    select.value = "3";
    select.dispatchEvent(new Event("input"));
    await settle(panel);
    sendButton(panel).click();
    await settle(panel);
    expect(callWS.mock.calls[1][0].intensity).toBe(3);
    expect(select.value).toBe("0");
    sendButton(panel).click();
    await settle(panel);
    expect(callWS.mock.calls[2][0]).not.toHaveProperty("intensity");
  });

  it("keeps the original declaration for recovery after an ambiguous failure", async () => {
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(scaled)
      .mockRejectedValueOnce({ code: "unknown" })
      .mockResolvedValue(sent);
    const panel = await mount(session(callWS));
    const select = panel.shadowRoot!.querySelector<HTMLInputElement>(
      'article input[type="range"]',
    )!;
    select.value = "5";
    select.dispatchEvent(new Event("input"));
    await settle(panel);
    sendButton(panel).click();
    await settle(panel);
    expect(select.disabled).toBe(true);
    const resume = [
      ...panel.shadowRoot!.querySelectorAll("article button"),
    ].find((button) =>
      button.textContent?.includes("Reprendre"),
    ) as HTMLButtonElement;
    resume.click();
    await settle(panel);
    expect(callWS.mock.calls[2][0]).toEqual(callWS.mock.calls[1][0]);
    expect(callWS.mock.calls[2][0].intensity).toBe(5);
  });

  it("does not offer an intensity on a signal without a scale", async () => {
    const panel = await mount(
      session(vi.fn().mockResolvedValue(catalogueReady)),
    );
    expect(
      panel.shadowRoot!.querySelector('article input[type="range"]'),
    ).toBeNull();
  });
});

describe("catalogue editor", () => {
  const button = (panel: TelepathPanel, text: string) =>
    [...panel.shadowRoot!.querySelectorAll("button")].find(
      (item) => item.textContent?.trim() === text,
    ) as HTMLButtonElement;

  it("duplicates a signal through the prefilled creation form", async () => {
    const source = { ...signal, category_id: "care", intensity_min: 1, intensity_max: 5 };
    const callWS = vi.fn().mockResolvedValue({ ...catalogueReady,
      catalogue: [source], categories: [{ id: "care", label: "Care" }] });
    const panel = await mount(session(callWS));
    panel.shadowRoot!.querySelector<HTMLButtonElement>("#tab-catalogue")!.click();
    await settle(panel);
    panel.shadowRoot!.querySelector<HTMLButtonElement>(".duplicate-signal")!.click();
    await settle(panel);
    const form = panel.shadowRoot!.querySelector("form.editor")!;
    const value = (name: string) => form.querySelector<HTMLInputElement>(`[name="${name}"]`)!.value;
    expect(value("label")).toBe(source.label);
    expect(value("message")).toBe(source.message);
    expect(value("icon")).toBe(source.icon);
    expect(value("category_id")).toBe("care");
    expect(value("intensity_max")).toBe("5");
    expect(form.querySelector(".archive-action")).toBeNull();
    expect(form.textContent).toContain("Créer un signal");
    expect(callWS).toHaveBeenCalledTimes(1);
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    await settle(panel);
    expect(callWS.mock.calls[1][0]).toEqual({
      type: "telepath/catalogue/edit", label: source.label, message: source.message,
      icon: source.icon, category_id: "care", intensity_min: 1, intensity_max: 5,
    });
    expect(source).toEqual({ ...signal, category_id: "care", intensity_min: 1, intensity_max: 5 });
  });

  it("shows the saved scale and hides the slider after removing it", async () => {
    const scaled = { ...signal, intensity_min: 1, intensity_max: 5 };
    const callWS = vi
      .fn()
      .mockResolvedValueOnce({ ...catalogueReady, catalogue: [scaled] })
      .mockResolvedValue({
        catalogue: [{ ...signal, intensity_min: null, intensity_max: null }],
      });
    const panel = await mount(session(callWS));
    panel
      .shadowRoot!.querySelector<HTMLButtonElement>("#tab-catalogue")!
      .click();
    await settle(panel);
    panel.shadowRoot!.querySelector<HTMLButtonElement>(".edit-signal")!.click();
    await settle(panel);
    const form = panel.shadowRoot!.querySelector("form.editor")!;
    const scale = form.querySelector<HTMLSelectElement>(
      '[name="intensity_max"]',
    )!;
    expect(scale.value).toBe("5");
    scale.value = "";
    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );
    await settle(panel);
    expect(callWS.mock.calls[1][0]).toMatchObject({
      intensity_min: null,
      intensity_max: null,
    });
    panel.shadowRoot!.querySelector<HTMLButtonElement>("#tab-send")!.click();
    await settle(panel);
    expect(panel.shadowRoot!.querySelector(".send-card")).not.toBeNull();
    expect(panel.shadowRoot!.querySelector(".send-intensity")).toBeNull();
  });

  it("creates a pulse with an optional scale and publishes the returned catalogue", async () => {
    const created = {
      ...signal,
      id: "new",
      label: "Nouveau",
      intensity_min: 1,
      intensity_max: 5,
    };
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(catalogueReady)
      .mockResolvedValue({ catalogue: [signal, created] });
    const panel = await mount(session(callWS));
    panel
      .shadowRoot!.querySelector<HTMLButtonElement>("#tab-catalogue")!
      .click();
    await settle(panel);
    button(panel, "Créer un signal").click();
    await settle(panel);
    const form = panel.shadowRoot!.querySelector("form.editor")!;
    (form.querySelector('[name="label"]') as HTMLInputElement).value =
      "Nouveau";
    expect(form.querySelector('textarea[name="message"]')).not.toBeNull();
    (form.querySelector('[name="message"]') as HTMLTextAreaElement).value =
      "Message";
    (form.querySelector('[name="intensity_max"]') as HTMLSelectElement).value =
      "5";
    const picker = form.querySelector("ha-icon-picker")!;
    picker.dispatchEvent(
      new CustomEvent("value-changed", { detail: { value: "bad-icon" } }),
    );
    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );
    await settle(panel);
    expect(callWS).toHaveBeenCalledTimes(1);
    picker.dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: "mdi:signal-variant" },
      }),
    );
    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );
    await settle(panel);
    expect(callWS.mock.calls[1][0]).toEqual({
      type: "telepath/catalogue/edit",
      label: "Nouveau",
      message: "Message",
      icon: "mdi:signal-variant",
      intensity_min: 1,
      intensity_max: 5,
      category_id: null,
    });
    expect(panel.shadowRoot!.querySelectorAll(".send")).toHaveLength(2);
    expect(panel.shadowRoot!.querySelector("form.editor")).toBeNull();
  });

  it("edits the existing description and renders the saved text in the catalogue", async () => {
    const updated = { ...signal, version: 2, message: "Description modifiée" };
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(catalogueReady)
      .mockResolvedValue({ catalogue: [updated] });
    const panel = await mount(session(callWS));
    panel
      .shadowRoot!.querySelector<HTMLButtonElement>("#tab-catalogue")!
      .click();
    await settle(panel);
    panel.shadowRoot!.querySelector<HTMLButtonElement>(".edit-signal")!.click();
    await settle(panel);
    const form =
      panel.shadowRoot!.querySelector<HTMLFormElement>("form.editor")!;
    const description = form.querySelector<HTMLTextAreaElement>(
      'textarea[name="message"]',
    )!;
    expect(description.value).toBe(signal.message);
    description.value = "Description modifiée";
    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );
    await settle(panel);
    expect(callWS.mock.calls[1][0]).toMatchObject({
      type: "telepath/catalogue/edit",
      signal_id: signal.id,
      version: 1,
      message: "Description modifiée",
    });
    expect(
      panel.shadowRoot!.querySelector(
        "#panel-catalogue .catalogue-card .preview",
      )!.textContent,
    ).toBe("Description modifiée");
  });

  it("drops a held card atomically and cancels abandoned gestures", async () => {
    vi.useFakeTimers();
    const second = { ...signal, id: "second", label: "Deuxième" };
    const callWS = vi
      .fn()
      .mockResolvedValueOnce({ ...catalogueReady, catalogue: [signal, second] })
      .mockResolvedValue({ catalogue: [second, signal] });
    const panel = await mount(session(callWS));
    panel
      .shadowRoot!.querySelector<HTMLButtonElement>("#tab-catalogue")!
      .click();
    await settle(panel);
    const handles = panel.shadowRoot!.querySelectorAll<HTMLElement>(
      "#panel-catalogue .catalogue-card",
    );
    handles[0].setPointerCapture = vi.fn();
    const cards = panel.shadowRoot!.querySelectorAll(
      "#panel-catalogue article[data-signal]",
    );
    Object.defineProperty(panel.shadowRoot, "elementFromPoint", {
      value: vi.fn().mockReturnValue(cards[1]),
    });
    const pointer = (type: string) =>
      new PointerEvent(type, {
        pointerId: 7,
        isPrimary: true,
        button: 0,
        bubbles: true,
      });
    handles[0].dispatchEvent(pointer("pointerdown"));
    await vi.advanceTimersByTimeAsync(450);
    handles[0].dispatchEvent(pointer("pointermove"));
    await settle(panel);
    expect(cards[1].classList.contains("drop-target")).toBe(true);
    handles[0].dispatchEvent(pointer("pointercancel"));
    expect(callWS).toHaveBeenCalledTimes(1);
    handles[0].dispatchEvent(pointer("pointerdown"));
    await vi.advanceTimersByTimeAsync(450);
    handles[0].dispatchEvent(pointer("pointermove"));
    handles[0].dispatchEvent(pointer("pointerup"));
    await settle(panel);
    expect(callWS.mock.calls[1][0]).toEqual({
      type: "telepath/catalogue/edit",
      signal_id: signal.id,
      version: 1,
      move_to: "second",
      target_version: 1,
    });
    expect(
      panel.shadowRoot!.querySelector(".send")!.getAttribute("aria-label"),
    ).toContain("Deuxième");
  });

  it("does not drag on a short tap, scroll gesture or action button", async () => {
    vi.useFakeTimers();
    const callWS = vi.fn().mockResolvedValue(catalogueReady);
    const panel = await mount(session(callWS));
    const card = panel.shadowRoot!.querySelector<HTMLElement>(
      "#panel-catalogue .catalogue-card",
    )!;
    card.setPointerCapture = vi.fn();
    const pointer = (type: string, x = 0) =>
      new PointerEvent(type, {
        pointerId: 7,
        isPrimary: true,
        button: 0,
        clientX: x,
        bubbles: true,
      });
    card.dispatchEvent(pointer("pointerdown"));
    card.dispatchEvent(pointer("pointerup"));
    await vi.advanceTimersByTimeAsync(500);
    expect(card.classList.contains("dragging")).toBe(false);
    card.dispatchEvent(pointer("pointerdown"));
    card.dispatchEvent(pointer("pointermove", 20));
    await vi.advanceTimersByTimeAsync(500);
    expect(card.classList.contains("dragging")).toBe(false);
    card.querySelector(".edit-signal")!.dispatchEvent(pointer("pointerdown"));
    await vi.advanceTimersByTimeAsync(500);
    expect(card.classList.contains("dragging")).toBe(false);
    expect(callWS).toHaveBeenCalledTimes(1);
    card.dispatchEvent(pointer("pointerdown"));
    await vi.advanceTimersByTimeAsync(450);
    await settle(panel);
    expect(card.classList.contains("dragging")).toBe(true);
    card.dispatchEvent(pointer("pointercancel"));
    await settle(panel);
    expect(card.classList.contains("dragging")).toBe(false);
  });

  it.each(["cat", ""])(
    "changes category when dropped in section %s, including empty sections",
    async (destination) => {
      vi.useFakeTimers();
      const source = {
        ...signal,
        intensity_min: 1,
        intensity_max: 5,
        category_id: destination ? null : "cat",
      };
      const updated = {
        ...source,
        version: 2,
        category_id: destination || null,
      };
      const callWS = vi
        .fn()
        .mockResolvedValueOnce({
          ...ready,
          catalogue: [source],
          categories: [
            {
              id: "cat",
              version: 1,
              label: "Émotions",
              icon: "mdi:heart",
              archived: 0,
            },
          ],
        })
        .mockResolvedValue({ catalogue: [updated] });
      const panel = await mount(session(callWS));
      panel
        .shadowRoot!.querySelector<HTMLButtonElement>("#tab-catalogue")!
        .click();
      await settle(panel);
      const handle = panel.shadowRoot!.querySelector<HTMLElement>(
        "#panel-catalogue .catalogue-card",
      )!;
      handle.setPointerCapture = vi.fn();
      const section = panel.shadowRoot!.querySelector(
        `#panel-catalogue [data-category="${destination}"]`,
      )!;
      expect(section.querySelector(".category-drop-hint")).not.toBeNull();
      Object.defineProperty(panel.shadowRoot, "elementFromPoint", {
        value: vi.fn().mockReturnValue(section),
      });
      const pointer = (type: string) =>
        new PointerEvent(type, {
          pointerId: 7,
          isPrimary: true,
          button: 0,
          bubbles: true,
        });
      handle.dispatchEvent(pointer("pointerdown"));
      await vi.advanceTimersByTimeAsync(450);
      handle.dispatchEvent(pointer("pointermove"));
      await settle(panel);
      expect(section.classList.contains("category-drop-target")).toBe(true);
      handle.dispatchEvent(pointer("pointerup"));
      await settle(panel);
      expect(callWS.mock.calls[1][0]).toEqual({
        type: "telepath/catalogue/edit",
        signal_id: source.id,
        version: 1,
        label: source.label,
        message: source.message,
        icon: source.icon,
        intensity_min: 1,
        intensity_max: 5,
        category_id: destination || null,
      });
      expect(
        section.querySelector(`[data-signal="${source.id}"]`),
      ).not.toBeNull();
      expect(
        panel.shadowRoot!.querySelector(".category-drop-target"),
      ).toBeNull();
    },
  );

  it("keeps reordering and archive buttons off catalogue cards", async () => {
    const panel = await mount(
      session(vi.fn().mockResolvedValue(catalogueReady)),
    );
    const catalogue = panel.shadowRoot!.querySelector("#panel-catalogue")!;
    expect(catalogue.querySelector(".catalogue-card")).not.toBeNull();
    expect(button(panel, "Monter")).toBeUndefined();
    expect(button(panel, "Descendre")).toBeUndefined();
    expect(button(panel, "Archiver")).toBeUndefined();
    expect(catalogue.querySelector(".categories")).toBeNull();
  });

  it("archives with the displayed revision", async () => {
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(catalogueReady)
      .mockResolvedValue({ catalogue: [] });
    const panel = await mount(session(callWS));
    panel
      .shadowRoot!.querySelector<HTMLButtonElement>("#tab-catalogue")!
      .click();
    await settle(panel);
    button(panel, "Modifier").click();
    await settle(panel);
    expect(
      panel.shadowRoot!.querySelector("dialog .archive-action"),
    ).not.toBeNull();
    button(panel, "Archiver").click();
    await settle(panel);
    expect(callWS.mock.calls[1][0]).toEqual({
      type: "telepath/catalogue/edit",
      signal_id: signal.id,
      version: 1,
      archived: true,
    });
    expect(panel.shadowRoot!.querySelector(".send")).toBeNull();
  });

  it("shows archived signals without send controls and restores their displayed revision", async () => {
    const archived = { ...signal, archived: 1 };
    const callWS = vi
      .fn()
      .mockResolvedValueOnce({ ...catalogueReady, catalogue: [archived] })
      .mockResolvedValue({
        catalogue: [{ ...signal, version: 2, archived: 0 }],
      });
    const panel = await mount(session(callWS));
    panel
      .shadowRoot!.querySelector<HTMLButtonElement>("#tab-catalogue")!
      .click();
    await settle(panel);
    expect(panel.shadowRoot!.querySelector(".send")).toBeNull();
    expect(button(panel, "Modifier")).toBeUndefined();
    button(panel, "Restaurer").click();
    await settle(panel);
    expect(callWS.mock.calls[1][0]).toEqual({
      type: "telepath/catalogue/edit",
      signal_id: signal.id,
      version: 1,
      restore: true,
    });
    expect(panel.shadowRoot!.querySelector(".send")).not.toBeNull();
    expect(button(panel, "Restaurer")).toBeUndefined();
  });

  it("retains the editor on a revision conflict without displaying server content", async () => {
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(catalogueReady)
      .mockRejectedValue({ code: "conflict", message: "SECRET" });
    const panel = await mount(session(callWS));
    panel
      .shadowRoot!.querySelector<HTMLButtonElement>("#tab-catalogue")!
      .click();
    await settle(panel);
    button(panel, "Modifier").click();
    await settle(panel);
    panel
      .shadowRoot!.querySelector("form.editor")!
      .dispatchEvent(new Event("submit", { cancelable: true }));
    await settle(panel);
    expect(panel.shadowRoot!.textContent).toContain("modifié ailleurs");
    expect(panel.shadowRoot!.textContent).not.toContain("SECRET");
    expect(panel.shadowRoot!.querySelector("form.editor")).not.toBeNull();
  });
});

describe("pulse statistics", () => {
  it("loads a restored statistics page and refreshes every filter automatically", async () => {
    localStorage.setItem("telepath:last-tab:a", "statistics");
    const callWS = vi.fn().mockResolvedValue(ready);
    const panel = await mount(session(callWS));
    expect(callWS).toHaveBeenLastCalledWith(expect.objectContaining({ type: "telepath/statistics", direction: "both" }));
    expect(panel.shadowRoot!.querySelector("form.statistics button")).toBeNull();
    for (const [name, value] of [["days", "7"], ["direction", "sent"], ["category_id", "__none__"]]) {
      panel.shadowRoot!.querySelector(`form.statistics [name="${name}"]`)!
        .dispatchEvent(new CustomEvent("selected", { detail: { value } }));
      await settle(panel);
    }
    expect(callWS).toHaveBeenCalledTimes(5);
    const request = callWS.mock.lastCall![0];
    expect(request).toMatchObject({ type: "telepath/statistics", direction: "sent", category_id: null });
    expect(request.end - request.start).toBe(7 * 86400);
  });
  it("loads automatically on arrival and displays real totals", async () => {
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(ready)
      .mockResolvedValueOnce({
        total: 2,
        sent: 1,
        received: 1,
        time_zone: "Europe/Paris",
        daily: [{ date: "2026-03-29", count: 2 }],
        signals: [],
      });
    const panel = await mount(session(callWS));
    panel
      .shadowRoot!.querySelector<HTMLButtonElement>("#tab-statistics")!
      .click();
    await settle(panel);
    expect(callWS.mock.calls[1][0]).toMatchObject({
      type: "telepath/statistics",
      direction: "both",
    });
    expect(panel.shadowRoot!.textContent).toContain(
      "2 émission(s) enregistrée(s)",
    );
    expect(panel.shadowRoot!.textContent).toContain("Europe/Paris");
  });
  it("discards a late statistical response after switching accounts", async () => {
    const old = deferred();
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(ready)
      .mockReturnValueOnce(old.promise);
    const panel = await mount(session(callWS));
    panel
      .shadowRoot!.querySelector<HTMLButtonElement>("#tab-statistics")!
      .click();
    await settle(panel);
    panel.hass = session(
      vi.fn().mockRejectedValue({ code: "unauthorized" }),
      "third",
    );
    await settle(panel);
    old.resolve({
      ...ready,
      total: 999,
      daily: [],
      signals: [],
    } as typeof ready);
    await settle(panel);
    expect(panel.shadowRoot!.textContent).not.toContain("999");
    expect(panel.shadowRoot!.querySelector("form.statistics")).toBeNull();
  });
});

describe("tab navigation", () => {
  const tab = (panel: TelepathPanel, name: string) =>
    panel.shadowRoot!.querySelector<HTMLButtonElement>(`#tab-${name}`)!;
  const page = (panel: TelepathPanel, name: string) =>
    panel.shadowRoot!.querySelector<HTMLElement>(`#panel-${name}`)!;
  it("separates tabs and loads statistics on arrival", async () => {
    const callWS = vi.fn().mockResolvedValue(catalogueReady);
    const panel = await mount(session(callWS));
    expect(page(panel, "send").hidden).toBe(false);
    expect(page(panel, "catalogue").hidden).toBe(true);
    expect(page(panel, "send").querySelector(".drag-handle")).toBeNull();
    expect(page(panel, "send").querySelector(".card-actions")).toBeNull();
    expect(page(panel, "catalogue").querySelector(".send")).toBeNull();
    tab(panel, "catalogue").click();
    await settle(panel);
    expect(page(panel, "send").hidden).toBe(true);
    expect(page(panel, "catalogue").hidden).toBe(false);
    expect(tab(panel, "catalogue").getAttribute("aria-selected")).toBe("true");
    tab(panel, "statistics").click();
    await settle(panel);
    expect(page(panel, "statistics").hidden).toBe(false);
    expect(page(panel, "catalogue").hidden).toBe(true);
    expect(callWS).toHaveBeenCalledTimes(2);
  });
  it("places Debug inside the Advanced tab", async () => {
    const panel = await mount();
    const advanced = page(panel, "advanced");
    expect(advanced.hidden).toBe(true);
    expect(advanced.querySelector("summary")?.textContent).toBe("Debug");
    expect(page(panel, "send").querySelector("summary")).toBeNull();
    tab(panel, "advanced").click();
    await settle(panel);
    expect(advanced.hidden).toBe(false);
    expect(page(panel, "send").hidden).toBe(true);
  });
  it("renders navigation icons without relying on HA icon loading", async () => {
    const panel = await mount();
    const tabs = panel.shadowRoot!.querySelectorAll('[role="tab"]');
    expect(tabs).toHaveLength(4);
    for (const button of tabs) {
      expect(button.querySelector("ha-icon")).toBeNull();
      expect(button.querySelector("svg")?.getAttribute("viewBox")).toBe(
        "0 0 24 24",
      );
      expect(button.querySelector("path")?.getAttribute("d")).toBeTruthy();
      expect(button.querySelector("span")?.textContent).toBeTruthy();
    }
  });
  it("supports arrow keys, Home and End with roving keyboard focus", async () => {
    const panel = await mount();
    tab(panel, "send").focus();
    tab(panel, "send").dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
    );
    await settle(panel);
    expect(panel.shadowRoot!.activeElement).toBe(tab(panel, "catalogue"));
    expect(tab(panel, "catalogue").tabIndex).toBe(0);
    expect(tab(panel, "send").tabIndex).toBe(-1);
    tab(panel, "catalogue").dispatchEvent(
      new KeyboardEvent("keydown", { key: "End", bubbles: true }),
    );
    await settle(panel);
    expect(panel.shadowRoot!.activeElement).toBe(tab(panel, "advanced"));
    tab(panel, "advanced").dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
    );
    await settle(panel);
    expect(panel.shadowRoot!.activeElement).toBe(tab(panel, "send"));
  });
  it("preserves an editor draft and uncertain sends when changing tabs", async () => {
    const callWS = vi
      .fn()
      .mockResolvedValueOnce(catalogueReady)
      .mockRejectedValue({ code: "unknown" });
    const panel = await mount(session(callWS));
    sendButton(panel).click();
    await settle(panel);
    tab(panel, "catalogue").click();
    await settle(panel);
    const create = [
      ...page(panel, "catalogue").querySelectorAll("button"),
    ].find((button) => button.textContent?.trim() === "Créer un signal")!;
    create.click();
    await settle(panel);
    const input =
      panel.shadowRoot!.querySelector<HTMLInputElement>('[name="label"]')!;
    input.value = "Mon brouillon";
    tab(panel, "send").click();
    await settle(panel);
    expect(sendButton(panel).disabled).toBe(true);
    expect(feedbackText(panel)).toContain("Résultat inconnu");
    tab(panel, "catalogue").click();
    await settle(panel);
    expect(input.value).toBe("Mon brouillon");
  });
});

describe("shared categories", () => {
  it("creates category sections and filters statistics", async () => {
    const category = {
      id: "cat",
      version: 1,
      label: "Émotions",
      archived: 0,
      icon: "mdi:heart",
    };
    const signal = {
      id: "s",
      version: 1,
      label: "Affection",
      message: "Message",
      icon: "mdi:heart",
      kind: "pulse",
      category_id: "cat",
      category_label: "Émotions",
    };
    const callWS = vi
      .fn()
      .mockResolvedValueOnce({ ...ready, categories: [], catalogue: [signal] })
      .mockResolvedValueOnce({ categories: [category], catalogue: [signal] })
      .mockResolvedValue({
        total: 0,
        sent: 0,
        received: 0,
        time_zone: "UTC",
        daily: [],
        signals: [],
      });
    const panel = await mount(session(callWS));
    (
      panel.shadowRoot!.querySelector("#tab-catalogue") as HTMLButtonElement
    ).click();
    await settle(panel);
    expect(panel.shadowRoot!.querySelector("dialog")).toBeNull();
    const manage = [...panel.shadowRoot!.querySelectorAll("button")].find(
      (button) => button.textContent?.trim() === "Gérer les catégories",
    )!;
    manage.focus();
    const restoreFocus = vi.spyOn(manage, "focus");
    manage.click();
    await settle(panel);
    expect(panel.shadowRoot!.querySelector("dialog.categories")!.open).toBe(
      true,
    );
    (
      panel.shadowRoot!.querySelector(
        ".categories-manager > button",
      ) as HTMLButtonElement
    ).click();
    await settle(panel);
    expect(panel.shadowRoot!.querySelector("dialog")!.open).toBe(true);
    const form = panel.shadowRoot!.querySelector("dialog form")!;
    (form.querySelector("ha-input") as HTMLInputElement).value = "Émotions";
    const picker = form.querySelector<HTMLElement & { value: string }>(
      "ha-icon-picker",
    )!;
    expect(picker.value).toBe("mdi:folder-outline");
    picker.dispatchEvent(
      new CustomEvent("value-changed", { detail: { value: "mdi:heart" } }),
    );
    await settle(panel);
    expect(picker.value).toBe("mdi:heart");
    const nameField = form.querySelector("ha-input") as HTMLElement & {
      reportValidity: () => boolean;
    };
    nameField.reportValidity = vi.fn(() => false);
    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );
    await settle(panel);
    expect(callWS).toHaveBeenCalledTimes(1);
    nameField.reportValidity = vi.fn(() => true);
    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );
    await settle(panel);
    expect(callWS.mock.calls[1][0]).toEqual({
      type: "telepath/category/edit",
      label: "Émotions",
      icon: "mdi:heart",
    });
    expect(panel.shadowRoot!.querySelector("dialog form")).toBeNull();
    expect(
      panel.shadowRoot!.querySelector(".category-row")!.textContent,
    ).toContain("Émotions");
    (
      panel.shadowRoot!.querySelector(
        'dialog [aria-label="Fermer"]',
      ) as HTMLButtonElement
    ).click();
    await settle(panel);
    expect(restoreFocus).toHaveBeenLastCalledWith({ preventScroll: true });
    const section = panel.shadowRoot!.querySelector(
      '#panel-send [data-category="cat"]',
    )!;
    expect(section.querySelector("h3")!.textContent).toContain("Émotions");
    expect(section.querySelectorAll(".send")).toHaveLength(1);
    expect(
      (section.querySelector("h3 ha-icon") as HTMLElement & { icon: string })
        .icon,
    ).toBe("mdi:heart");
    const catalogueSection = panel.shadowRoot!.querySelector(
      '#panel-catalogue [data-category="cat"]',
    )!;
    expect(catalogueSection.querySelector(".drag-handle")).toBeNull();
    expect(
      catalogueSection.querySelector(".catalogue-card-header .edit-signal"),
    ).not.toBeNull();
    expect(
      (
        catalogueSection.querySelector("h3 ha-icon") as HTMLElement & {
          icon: string;
        }
      ).icon,
    ).toBe("mdi:heart");
    expect(
      panel.shadowRoot!.querySelector(
        '[aria-label="Filtrer les signaux par catégorie"]',
      ),
    ).toBeNull();
    const stats = panel.shadowRoot!.querySelector("form.statistics")!;
    stats
      .querySelector('[name="category_id"]')!
      .dispatchEvent(new CustomEvent("selected", { detail: { value: "cat" } }));
    await settle(panel);
    expect(callWS.mock.calls[2][0]).toMatchObject({
      type: "telepath/statistics",
      category_id: "cat",
    });
    panel.hass = session(
      vi.fn().mockRejectedValue({ code: "unauthorized" }),
      "third",
    );
    await settle(panel);
    expect(panel.shadowRoot!.textContent).not.toContain("Émotions");
  });
});

describe("personal favorites", () => {
  it("shows favorites both in their section and their category, without editing controls", async () => {
    const signal = {
      id: "s",
      version: 1,
      label: "Affection",
      message: "Message",
      icon: "mdi:heart",
      kind: "pulse",
    };
    const panel = await mount(
      session(
        vi
          .fn()
          .mockResolvedValue({
            ...ready,
            catalogue: [signal, { ...signal, id: "archived", archived: 1 }],
            preferences: {
              favorites: ["s", "archived"],
              send_category: "missing-category",
              favorites_only: false,
            },
          }),
      ),
    );
    const sending = panel.shadowRoot!.querySelector("#panel-send")!;
    const favorites = sending.querySelector(
      '[aria-labelledby="favorites-heading"]',
    )!;
    expect(favorites.querySelectorAll(".send")).toHaveLength(1);
    expect(sending.querySelectorAll('[data-signal="s"]')).toHaveLength(2);
    const category = sending.querySelector('[data-category=""]')!;
    expect(category.querySelectorAll('[data-signal="s"]')).toHaveLength(1);
    expect(
      favorites.compareDocumentPosition(category) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(sending.querySelector(".favorite")).toBeNull();
    expect(sending.querySelector('[data-signal="archived"]')).toBeNull();
    expect(category.querySelector(".send-action")!.textContent!.trim()).toBe(
      "",
    );
    expect(
      category.querySelector(".send-action ha-icon")!.getAttribute("icon"),
    ).toBe("mdi:send");
    expect(category.querySelector(".send")!.getAttribute("aria-label")).toBe(
      "Envoyer : Affection",
    );
  });

  it("shares sending state between a favorite and its category tile", async () => {
    const callWS = vi
      .fn()
      .mockResolvedValueOnce({
        ...catalogueReady,
        preferences: {
          favorites: [signal.id],
          send_category: "all",
          favorites_only: true,
        },
      })
      .mockRejectedValueOnce({ code: "unknown" });
    const panel = await mount(session(callWS));
    const buttons = [
      ...panel.shadowRoot!.querySelectorAll<HTMLButtonElement>(
        "#panel-send .send",
      ),
    ];
    expect(buttons).toHaveLength(2);
    buttons[0].click();
    buttons[1].click();
    await settle(panel);
    expect(callWS).toHaveBeenCalledTimes(2);
    expect(buttons.every((button) => button.disabled)).toBe(true);
    const feedback = [
      ...panel.shadowRoot!.querySelectorAll("#panel-send .feedback"),
    ];
    expect(feedback).toHaveLength(0);
    expect(toasts.get(panel)).toHaveLength(1);
    expect(feedbackText(panel)).toContain("Résultat inconnu");
  });

  it("restores favorites, saves changes and clears them for another session", async () => {
    const signal = {
      id: "s",
      version: 1,
      label: "Affection",
      message: "Message",
      icon: "mdi:heart",
      kind: "pulse",
    };
    const callWS = vi
      .fn()
      .mockResolvedValueOnce({
        ...ready,
        catalogue: [signal],
        preferences: {
          favorites: ["s"],
          send_category: "all",
          favorites_only: true,
        },
      })
      .mockResolvedValueOnce({
        favorites: [],
        send_category: "all",
        favorites_only: true,
      });
    const panel = await mount(session(callWS));
    const favorite = panel.shadowRoot!.querySelector<HTMLButtonElement>(
      '[aria-label="Favori : Affection"]',
    )!;
    expect(favorite.getAttribute("aria-pressed")).toBe("true");
    favorite.click();
    await settle(panel);
    expect(callWS.mock.calls[1][0]).toEqual({
      type: "telepath/preferences",
      favorites: [],
    });
    expect(panel.shadowRoot!.querySelectorAll(".send")).toHaveLength(1);
    expect(panel.shadowRoot!.querySelector(".favorites-section")).toBeNull();
    expect(
      panel.shadowRoot!.querySelector('#panel-send [data-category=""] .send'),
    ).not.toBeNull();
    panel.hass = session(
      vi.fn().mockResolvedValue({ ...ready, catalogue: [signal] }),
      "b",
    );
    await settle(panel);
    expect(
      panel
        .shadowRoot!.querySelector('[aria-label="Favori : Affection"]')!
        .getAttribute("aria-pressed"),
    ).toBe("false");
  });
});

describe("navigation persistence", () => {
  it("restores the last tab after recreating the panel and isolates accounts", async () => {
    const panel = await mount();
    panel
      .shadowRoot!.querySelector<HTMLButtonElement>("#tab-statistics")!
      .click();
    await settle(panel);
    panel.remove();
    const reloaded = await mount();
    expect(
      reloaded
        .shadowRoot!.querySelector("#tab-statistics")!
        .getAttribute("aria-selected"),
    ).toBe("true");
    reloaded.hass = session(vi.fn().mockResolvedValue(ready), "b");
    await settle(reloaded);
    expect(
      reloaded
        .shadowRoot!.querySelector("#tab-send")!
        .getAttribute("aria-selected"),
    ).toBe("true");
    reloaded.hass = session();
    await settle(reloaded);
    expect(
      reloaded
        .shadowRoot!.querySelector("#tab-statistics")!
        .getAttribute("aria-selected"),
    ).toBe("true");
  });
  it("ignores unknown stored tabs", async () => {
    localStorage.setItem("telepath:last-tab:a", "removed-page");
    const panel = await mount();
    expect(
      panel
        .shadowRoot!.querySelector("#tab-send")!
        .getAttribute("aria-selected"),
    ).toBe("true");
  });
});

describe("HA interface language", () => {
  it("switches English/French without reloading data or translating user content", async () => {
    const callWS = vi.fn().mockResolvedValue({ ...ready, catalogue: [{
      id: "custom", version: 1, label: "Mon signal", message: "Mon message",
      icon: "mdi:heart", kind: "pulse",
    }] });
    const panel = await mount({ ...session(callWS), language: "en" });
    expect(panel.shadowRoot!.textContent).toContain("Choose a signal to send.");
    expect(status(panel)).toContain("Connected to Telepath.");
    expect(retry(panel).getAttribute("aria-label")).toBe("Refresh connection and catalogue");
    panel.hass = { ...panel.hass!, language: "fr" };
    await settle(panel);
    expect(panel.shadowRoot!.textContent).toContain("Choisissez un signal à envoyer.");
    expect(status(panel)).toContain("Connexion à Telepath établie.");
    expect(panel.shadowRoot!.textContent).toContain("Mon signal");
    expect(callWS).toHaveBeenCalledTimes(1);
    panel.hass = { ...panel.hass!, language: "de" };
    await settle(panel);
    expect(panel.shadowRoot!.textContent).toContain("Choose a signal to send.");
    expect(panel.shadowRoot!.textContent).not.toContain("Choisissez un signal");
  });

  it("uses HA locale language and regional French, with English fallback when absent", async () => {
    const panel = await mount({ ...session(), language: undefined });
    expect(status(panel)).toContain("Connected to Telepath.");
    panel.hass = { ...panel.hass!, language: "en", locale: { language: "fr-CA" } };
    await settle(panel);
    expect(status(panel)).toContain("Connexion à Telepath établie.");
    expect(panel.shadowRoot!.textContent).toContain("Créez ou restaurez un signal");
  });
});


describe("administrator navigation", () => {
  it("opens catalogue and excludes Send even when it was saved", async () => {
    localStorage.setItem("telepath:last-tab:a", "send");
    const panel = await mount(session(vi.fn().mockResolvedValue({ ...ready, can_send: false })));
    expect(panel.shadowRoot!.querySelector("#tab-send")).toBeNull();
    expect(panel.shadowRoot!.querySelector("#tab-catalogue")!.getAttribute("aria-selected")).toBe("true");
    expect(panel.shadowRoot!.querySelector("#tab-statistics")).not.toBeNull();
    expect(panel.shadowRoot!.querySelector("#tab-advanced")).not.toBeNull();
  });
});


describe("history deletion", () => {
  it("requires confirmation and clears through the API", async () => {
    const callWS = vi.fn().mockResolvedValue(ready);
    const hass = { ...session(callWS), user: { id: "a", is_admin: true } };
    const panel = await mount(hass);
    const button = panel.shadowRoot!.querySelector<HTMLButtonElement>(".clear-history")!;
    const confirm = vi.fn().mockReturnValue(false);
    vi.stubGlobal("confirm", confirm);
    button.click();
    await settle(panel);
    expect(callWS).not.toHaveBeenCalledWith({ type: "telepath/history/clear", confirmed: true });
    confirm.mockReturnValue(true);
    button.click();
    await settle(panel);
    expect(callWS).toHaveBeenCalledWith({ type: "telepath/history/clear", confirmed: true });
    expect(panel.shadowRoot!.querySelector("#panel-advanced")!.textContent).toContain("Historique supprimé.");
    vi.unstubAllGlobals();
  });
  it("hides deletion for non-administrators", async () => {
    const panel = await mount();
    expect(panel.shadowRoot!.querySelector(".clear-history")).toBeNull();
  });
});


describe("definition deletion", () => {
  it("offers confirmed deletion in advanced for admins", async () => {
    const callWS = vi.fn().mockResolvedValueOnce(catalogueReady).mockResolvedValue({ catalogue: [], categories: [] });
    const panel = await mount({ ...session(callWS), user: { id: "a", is_admin: true } });
    const button = panel.shadowRoot!.querySelector<HTMLButtonElement>("#panel-advanced .archive-action")!;
    expect(button).not.toBeNull();
    const tile = button.closest(".catalogue-card")!;
    expect(tile.querySelector(".signal-title")?.textContent).toBeTruthy();
    expect(tile.querySelector(".preview")?.textContent).toBeTruthy();
    expect(tile.querySelector(".favorite, .edit-signal")).toBeNull();
    expect(button.querySelector("ha-icon")?.getAttribute("icon")).toBe("mdi:trash-can-outline");
    const confirm = vi.fn().mockReturnValue(false);
    vi.stubGlobal("confirm", confirm);
    button.click();
    await settle(panel);
    expect(callWS.mock.calls.some(([msg]) => msg.type === "telepath/definition/delete")).toBe(false);
    confirm.mockReturnValue(true);
    button.click();
    await settle(panel);
    expect(callWS).toHaveBeenCalledWith(expect.objectContaining({ type: "telepath/definition/delete", kind: "signal", confirmed: true }));
    vi.unstubAllGlobals();
  });
});


describe("catalogue deletion", () => {
  it.each(["signal", "category"])("confirms deletion of a %s from its editor", async (kind) => {
    const category = { id: "cat", label: "Category", version: 3, icon: "mdi:folder", archived: false };
    const callWS = vi.fn().mockResolvedValueOnce({ ...catalogueReady,
      catalogue: [{ ...signal, category_id: category.id }], categories: [category],
    }).mockResolvedValue({ catalogue: [], categories: [] });
    const panel = await mount({ ...session(callWS), user: { id: "a", is_admin: true } });
    expect(panel.shadowRoot!.querySelector("#panel-catalogue .catalogue-delete")).toBeNull();
    if (kind === "signal") {
      panel.shadowRoot!.querySelector<HTMLButtonElement>("#panel-catalogue .edit-signal")!.click();
    } else {
      (panel as any).categoryEditing = category;
    }
    await settle(panel);
    const button = panel.shadowRoot!.querySelector<HTMLButtonElement>("dialog .catalogue-delete")!;
    expect(button.type).toBe("button");
    expect(button).not.toBeNull();
    const confirm = vi.fn().mockReturnValue(false);
    vi.stubGlobal("confirm", confirm);
    try {
      button.click();
      await settle(panel);
      expect(callWS.mock.calls.some(([msg]) => msg.type === "telepath/definition/delete")).toBe(false);
      confirm.mockReturnValue(true);
      button.click();
      await settle(panel);
      expect(callWS).toHaveBeenCalledWith({ type: "telepath/definition/delete", kind,
        definition_id: kind === "signal" ? signal.id : category.id,
        version: kind === "signal" ? signal.version : category.version, confirmed: true });
      expect(panel.shadowRoot!.querySelector("#panel-catalogue")!.textContent).toContain("Élément supprimé.");
    } finally { vi.unstubAllGlobals(); }
  });
  it("hides catalogue deletion for non-admins", async () => {
    const panel = await mount(session(vi.fn().mockResolvedValue(catalogueReady)));
    panel.shadowRoot!.querySelector<HTMLButtonElement>("#panel-catalogue .edit-signal")!.click();
    await settle(panel);
    expect(panel.shadowRoot!.querySelector("dialog .catalogue-delete")).toBeNull();
  });
});


describe("icon colors", () => {
  it("uses the signal override, then the category, then the HA text color", () => {
    const panel = new TelepathPanel() as any;
    panel.categories = [{ id: "care", color: "#123456" }];
    const signal = { category_id: "care", color: "#abcdef" };
    expect(panel.signalColor(signal)).toBe("#abcdef");
    expect(panel.signalColor({ ...signal, color: null })).toBe("#123456");
    panel.categories[0].color = null;
    expect(panel.signalColor({ ...signal, color: null })).toBe("var(--secondary-text-color, #727272)");
  });
});
