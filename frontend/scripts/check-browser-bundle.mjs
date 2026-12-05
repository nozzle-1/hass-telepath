// Exercise the shipped chart module without Node globals masking browser errors.
import { readdir } from 'node:fs/promises';
import { Window } from 'happy-dom';

const output = new URL('../../custom_components/telepath/frontend/', import.meta.url);
const filename = (await readdir(output)).find(name => /^statistics-engine-.*\.js$/.test(name));
if (!filename) throw new Error('Missing compiled chart module');
const window = new Window();
for (const name of ['window', 'document', 'navigator', 'HTMLElement', 'SVGElement']) {
  Object.defineProperty(globalThis, name, { configurable: true, value: name === 'window' ? window : window[name] });
}
const nodeProcess = globalThis.process;
let charts = [];
try {
  delete globalThis.process;
  const { renderCharts } = await import(new URL(filename, output).href);
  const host = document.createElement('div');
  document.body.append(host);
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = '<div class="chart" style="width:600px;height:320px"></div>'.repeat(3);
  charts = renderCharts(root, {
    total: 1, daily: [{ date: '2026-12-05', count: 1 }],
    signals: [{ label: 'Signal', version: 1, count: 1 }],
    heatmap: [{ weekday: 1, hour: 12, count: 1 }],
  }, window.getComputedStyle(host));
  if (root.querySelectorAll('svg').length !== 3) throw new Error('Expected three rendered SVG charts');
} finally {
  globalThis.process = nodeProcess;
  charts.forEach(chart => chart.dispose());
  await window.happyDOM.close();
}
console.log('Compiled browser bundle: three SVG charts rendered without process');
