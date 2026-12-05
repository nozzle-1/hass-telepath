import { expect, it } from 'vitest';
import { chartOptions } from '../src/statistics-engine';
import type { PulseStatistics } from '../src/telepath-panel';
it('keeps zero days, historical versions and heatmap coordinates without mutating input', () => {
  const data = { daily: [{ date: '2026-12-04', count: 0 }, { date: '2026-12-05', count: 3 }],
    signals: [{ label: 'Ancien', version: 1, count: 1 }, { label: 'Nouveau', version: 2, count: 2 }],
    heatmap: [{ weekday: 7, hour: 23, count: 3 }] } as PulseStatistics;
  const options = chartOptions(data, '#123456');
  expect(options[0].series).toMatchObject([{ data: [0, 3] }]);
  expect(options[1].yAxis).toMatchObject({ data: ['Nouveau (v2)', 'Ancien (v1)'] });
  expect(options[2].series).toMatchObject([{ data: [[23, 6, 3]] }]);
  expect(data.signals[0].label).toBe('Ancien');
});

it.each(['en', 'fr'] as const)('renders actual SVG charts and accessibility text in %s', async (language) => {
  const { renderCharts } = await import('../src/statistics-engine');
  const host = document.createElement('div');
  document.body.append(host);
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = '<div class="chart" style="width:600px;height:320px"></div>'.repeat(3);
  const data = { total: 1, daily: [{ date: '2026-12-05', count: 1 }],
    signals: [{ label: 'Signal', version: 1, count: 1 }],
    heatmap: [{ weekday: 1, hour: 12, count: 1 }] } as PulseStatistics;
  const charts = renderCharts(root, data, getComputedStyle(host), language);
  expect(root.querySelectorAll('svg')).toHaveLength(3);
  const description = root.querySelector('.chart')!.getAttribute('aria-label');
  expect(description).toContain(language === 'fr' ? "C'est une carte" : 'This is a chart');
  expect(root.textContent).toContain('2026-12-05');
  charts.forEach(chart => chart.dispose());
  host.remove();
});

it('uses the HA card surface for empty heatmap cells without light grid bands', async () => {
  const { renderCharts } = await import('../src/statistics-engine');
  const host = document.createElement('div');
  host.style.setProperty('--card-background-color', '#1c1c1c');
  host.style.setProperty('--primary-color', '#aabbcc');
  document.body.append(host);
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = '<div class="chart" style="width:600px;height:320px"></div>'.repeat(3);
  const data = { daily: [], signals: [], heatmap: [{ weekday: 1, hour: 0, count: 0 }] } as unknown as PulseStatistics;
  const charts = renderCharts(root, data, getComputedStyle(host));
  try {
    const option = charts[2].getOption() as any;
    expect(option.visualMap[0].inRange.color).toEqual(['#1c1c1c', '#aabbcc']);
    expect(option.xAxis[0].splitArea.show).toBe(false);
    expect(root.querySelectorAll('svg')[2].innerHTML).not.toContain('#edf2f7');
  } finally {
    charts.forEach(chart => chart.dispose());
    host.remove();
  }
});
