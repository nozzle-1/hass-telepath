# ADR-0002 — Integrated frontend and private API

- Status: accepted
- Date: 2026-12-04
- References: specifications §§5,8–10,14; ADR-0001/0003/0008; [official sources](../SOURCES-TECHNIQUES.md).

Partial approval: Batch 4 approved Lit, TypeScript, compiled assets and HA WebSocket without polling. Batch 5 approved ECharts loaded on opening statistics. See the [approved decisions](../ARBITRAGES-V1.md).

Final approval: user, “Yes, I approve everything”, 2026-12-04. Partial approvals
are retained as history; all remaining choices are accepted, subject to the
planned technical qualification.

## Context and problem

Catalogue/statistics must evolve without dashboard edits. Five areas require a
timeline and rich filters.

## Constraints and decision criteria

Mobile first, Safari/Apple WebViews, HA themes, accessibility, one-press simple
signals, no additional account or CDN.

## Options considered

1. Lit/TypeScript Web Component.
2. React/Vue panel.
3. Library-free Web Components with handwritten SVG charts.
4. Lovelace as the main UI; REST/polling as alternative transport.

## Comparison and tradeoffs

React/Vue add another rendering model without a decisive benefit. Library-free
forms, updates and charts add maintenance. Lovelace scatters navigation/configuration;
polling is unnecessary for two participants. Lit/ECharts add two pinned dependencies
in exchange for established rendering/interactions.

## Decision and rationale

Register through `panel_custom.async_register_panel`; ship a versioned local bundle,
Telepath's own Lit, TypeScript and Vite. Do not import HA frontend internals. Use
the supplied `hass` context and WebSocket methods; no browser-stored copied token.

Use modular ECharts imports, loaded when statistics open: histograms, heatmap,
curves and a custom interval series. Use one chart engine. Supplement charts with
paginated tables/readable details; automatic ARIA alone is insufficient. Accessible
HTML controls, visible focus, labels, touch targets ≥44 px, non-color cues and
reduced-motion support.

Implement `telepath/...` commands for bootstrap, catalogue, business mutations,
preferences, statistics, exports and subscriptions. Reuse one authorization guard.
Typed contracts, server-validated schemas, stable errors and business revisions.
Private subscriptions send minimal invalidations. Reconnect by resynchronizing;
never publish history on HA's public bus. CSV/JSON exports use bounded WebSocket
pages and local download, with no public sensitive-data HTTP endpoint.

Language update, 2026-12-05: follow HA's interface language. Support English and
French, defaulting to English for other/missing languages. Localize forms,
feedback, accessibility text and charts. Preserve user-created content. Keep
English project documentation and separate French translation dictionaries.

## Positive and negative consequences

A self-contained HA interface and limited stack. JavaScript builds are required;
the custom timeline needs Safari tests.

## Risks and mitigation

Measure bundle/render budgets, paginate lists, discard stale queries, never inject
user HTML. Dispose charts/subscriptions on close. Static assets contain no personal data.

## Validation (tests, measurements, criteria)

Keyboard/VoiceOver, light/dark, portrait/landscape, physical iPhone/iPad/Mac,
timeline zoom, largest bounded export, reconnect and third-account refusal.
Measure first sending with charts unloaded. Test language switching and fallback.

## Reassessment / migration conditions

Reconsider the chart library only if measured timeline/accessibility/size fails.
Do not add a complex global store preemptively.
