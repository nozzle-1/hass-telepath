import frenchLocale from "echarts/lib/i18n/langFR.js";
import { translate, type Language } from "./localize";
import { init, use, registerLocale, type EChartsCoreOption, type EChartsType } from 'echarts/core';
import { BarChart, HeatmapChart } from 'echarts/charts';
import { GridComponent, TooltipComponent, DataZoomComponent, VisualMapComponent, AriaComponent } from 'echarts/components';
import { SVGRenderer } from 'echarts/renderers';
import type { PulseStatistics } from './telepath-panel';
registerLocale("FR", frenchLocale);
use([BarChart, HeatmapChart, GridComponent, TooltipComponent, DataZoomComponent, VisualMapComponent, AriaComponent, SVGRenderer]);

export function chartOptions(data: PulseStatistics, color: string, language: Language = "en", surface: string = "#edf2f7"): EChartsCoreOption[] {
  const signals = [...data.signals].sort((a, b) => b.count - a.count);
  return [
    { grid: { left: 48, right: 16, bottom: 80, top: 24 },
      xAxis: { type: 'category', data: data.daily.map(day => day.date) },
      yAxis: { type: 'value', minInterval: 1 },
      dataZoom: [{ type: 'slider', bottom: 8 }, { type: 'inside' }],
      series: [{ type: 'bar', name: translate(language, "Emissions"), data: data.daily.map(day => day.count), itemStyle: { color } }] },
    { grid: { left: 16, right: 32, bottom: 40, top: 16, containLabel: true },
      xAxis: { type: 'value', minInterval: 1 },
      yAxis: { type: 'category', inverse: true, axisLabel: { width: 130, overflow: 'truncate' },
        data: signals.map(row => `${row.label} (v${row.version})`) },
      dataZoom: signals.length > 8 ? [{ type: 'slider', yAxisIndex: 0, right: 0, startValue: 0, endValue: 7 }] : [],
      series: [{ type: 'bar', name: translate(language, "Emissions"), data: signals.map(row => row.count), itemStyle: { color }, label: { show: true, position: 'right' } }] },
    { grid: { left: 42, right: 12, bottom: 80, top: 16 },
      xAxis: { type: 'category', data: Array.from({ length: 24 }, (_, hour) => `${hour} h`), splitArea: { show: false } },
      yAxis: { type: 'category', data: Array.from({ length: 7 }, (_, index) => new Intl.DateTimeFormat(language, { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 1 + index)))), inverse: true },
      visualMap: { min: 0, max: Math.max(1, ...(data.heatmap ?? []).map(cell => cell.count)), calculable: false, orient: 'horizontal', left: 'center', bottom: 4, inRange: { color: [surface, color] } },
      series: [{ type: 'heatmap', name: translate(language, "Emissions"), data: (data.heatmap ?? []).map(cell => [cell.hour, cell.weekday - 1, cell.count]) }] },
  ];
}
export function renderCharts(root: ShadowRoot, data: PulseStatistics, style: CSSStyleDeclaration, language: Language = "en"): EChartsType[] {
  const color = style.getPropertyValue('--primary-color').trim() || '#6750a4';
  const surface = style.getPropertyValue('--ha-card-background').trim()
    || style.getPropertyValue('--card-background-color').trim() || '#edf2f7';
  const text = style.getPropertyValue('--primary-text-color').trim() || '#333';
  const charts: EChartsType[] = [];
  try {
    chartOptions(data, color, language, surface).forEach((option, index) => {
      const node = root.querySelectorAll<HTMLElement>('.chart')[index];
      const bounds = node.getBoundingClientRect();
      const chart = init(node, undefined, {
        locale: language.toUpperCase(),
        renderer: 'svg', width: bounds.width || node.clientWidth || 600,
        height: bounds.height || 320,
      });
      charts.push(chart);
      chart.setOption({ ...option, animation: false, textStyle: { color: text },
        aria: { enabled: true }, tooltip: { trigger: 'item', renderMode: 'richText', confine: true } });
    });
    return charts;
  } catch (error) {
    charts.forEach(chart => chart.dispose());
    throw error;
  }
}
