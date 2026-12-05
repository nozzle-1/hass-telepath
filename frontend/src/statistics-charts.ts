import { translate, type Language } from "./localize";
import { LitElement, css, html } from 'lit';
import type { PulseStatistics } from './telepath-panel';
import type { EChartsType } from 'echarts/core';

/** Owns chart resources; removed whenever statistics are hidden or session changes. */
export class StatisticsCharts extends LitElement {
  static properties = { theme: { attribute: false }, data: { attribute: false }, error: { state: true }, loading: { state: true }, language: { attribute: false } };
  language: Language = "en";
  private t(key: string) { return translate(this.language, key); }
  data?: PulseStatistics;
  theme?: object;
  private error = '';
  private loading = true;
  private resizeFrame?: number;
  private charts: EChartsType[] = [];
  private observer?: ResizeObserver;
  private revision = 0;
  static styles = css`
    :host { display: block; min-width: 0; }
    .chart { width: 100%; height: 320px; }
    section { border: 1px solid var(--divider-color, #ddd); border-radius: var(--ha-card-border-radius, 12px); background: var(--ha-card-background, var(--card-background-color)); padding: var(--ha-space-4, 16px); margin: var(--ha-space-4, 16px) 0; }
    h3 { margin: 0 0 8px; font-size: var(--ha-font-size-l, 16px); font-weight: var(--ha-font-weight-medium, 500); }
    p { color: var(--secondary-text-color); }
  `;
  disconnectedCallback() {
    super.disconnectedCallback();
    this.revision++;
    this.dispose();
  }
  connectedCallback() {
    super.connectedCallback();
    this.requestUpdate('data');
  }
  private dispose() {
    this.observer?.disconnect();
    cancelAnimationFrame(this.resizeFrame ?? 0);
    this.charts.forEach(chart => chart.dispose());
    this.charts = [];
  }
  protected willUpdate() { this.lang = this.language; }
  protected updated(changed: Map<PropertyKey, unknown>) {
    if (changed.has('data') || changed.has('language') || changed.has('theme')) void this.draw();
  }
  private async draw() {
    const revision = ++this.revision;
    this.dispose();
    if (!this.data) return;
    this.loading = true;
    this.error = '';
    try {
      const { renderCharts } = await import('./statistics-engine');
      if (!this.isConnected || revision !== this.revision) return;
      const containers = Array.from(this.shadowRoot!.querySelectorAll<HTMLElement>('.chart'));
      const render = () => {
        if (!this.isConnected || revision !== this.revision) return;
        // HA may still be revealing its panel when Lit finishes updating.
        if (containers.some(node => node.getBoundingClientRect().width <= 0)) return;
        try {
          if (!this.charts.length) {
            this.charts = renderCharts(this.shadowRoot!, this.data!, getComputedStyle(this), this.language);
          } else {
            this.charts.forEach(chart => chart.resize());
          }
          this.loading = false;
          this.error = '';
        } catch {
          this.dispose();
          this.loading = false;
          this.error = "Charts unavailable. The tables below remain available.";
        }
      };
      if (typeof ResizeObserver !== 'undefined') {
        this.observer = new ResizeObserver(() => {
          cancelAnimationFrame(this.resizeFrame ?? 0);
          this.resizeFrame = requestAnimationFrame(render);
        });
        containers.forEach(node => this.observer!.observe(node));
      }
      this.resizeFrame = requestAnimationFrame(render);
    } catch {
      if (revision === this.revision) {
        this.dispose();
        this.loading = false;
        this.error = "Charts unavailable. The tables below remain available.";
      }
    }
  }
  render() {
    return html`<p role="status">${this.t(this.error) || (this.loading ? this.t("Loading charts…") : '')}</p>
      ${this.error ? html`<button @click=${() => this.draw()}>${this.t("Retry charts")}</button>` : ''}
      <section><h3>${this.t("Emissions over time")}</h3><p>${this.t("Drag the slider to zoom into the period.")}</p><div class="chart" data-chart="daily" role="img" aria-label=${this.t("Daily emissions, values in the table below")}></div></section>
      <section><h3>${this.t("Most frequent signals")}</h3><div class="chart" data-chart="ranking" role="img" aria-label=${this.t("Ranking by historical definition, values in the table below")}></div></section>
      <section><h3>${this.t("Weekly rhythm")}</h3><p>${this.t("Local hours; repeated hours are added together.")}</p><div class="chart" data-chart="heatmap" role="img" aria-label=${this.t("Heatmap by day and hour, values in the table below")}></div></section>`;
  }
}
customElements.define('telepath-statistics-charts', StatisticsCharts);
