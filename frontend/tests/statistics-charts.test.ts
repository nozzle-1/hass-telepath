import { afterEach, describe, expect, it, vi } from 'vitest';
import type { PulseStatistics } from '../src/telepath-panel';
import { StatisticsCharts } from '../src/statistics-charts';

const mocks = vi.hoisted(() => ({ render: vi.fn() }));
vi.mock('../src/statistics-engine', () => ({ renderCharts: mocks.render }));
const data: PulseStatistics = { total: 1, sent: 1, received: 0, time_zone: 'Europe/Paris',
  daily: [{ date: '2026-12-05', count: 1 }], signals: [] };
const flush = async (element: StatisticsCharts) => {
  await element.updateComplete;
  await new Promise(resolve => setTimeout(resolve, 40));
  await element.updateComplete;
};
afterEach(() => { document.body.replaceChildren(); vi.restoreAllMocks(); vi.clearAllMocks(); vi.unstubAllGlobals(); });
describe('chart lifecycle', () => {
  it('disposes private charts on removal and rebuilds on data replacement', async () => {
    const dispose = vi.fn();
    mocks.render.mockReturnValue([{ dispose, resize: vi.fn() }]);
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 600, height: 320 } as DOMRect);
    const element = new StatisticsCharts();
    element.data = data;
    document.body.append(element);
    await flush(element);
    expect(mocks.render).toHaveBeenCalledTimes(1);
    element.data = { ...data, total: 0, daily: [] };
    await flush(element);
    expect(dispose).toHaveBeenCalledTimes(1);
    expect(mocks.render.mock.calls[1][1].total).toBe(0);
    element.remove();
    expect(dispose).toHaveBeenCalledTimes(2);
  });
  it('retains a readable fallback if the renderer fails', async () => {
    mocks.render.mockImplementation(() => { throw new Error('render failed'); });
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 600, height: 320 } as DOMRect);
    const element = new StatisticsCharts();
    element.data = data;
    document.body.append(element);
    await flush(element);
    expect(element.shadowRoot!.textContent).toContain('The tables below remain available');
  });
});

it('waits for visible dimensions and renders after the container is revealed', async () => {
  let width = 0;
  let resized!: ResizeObserverCallback;
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(() => ({ width, height: 320 }) as DOMRect);
  vi.stubGlobal('ResizeObserver', class {
    constructor(callback: ResizeObserverCallback) { resized = callback; }
    observe() {} disconnect() {}
  });
  mocks.render.mockReturnValue([{ dispose: vi.fn(), resize: vi.fn() }]);
  const element = new StatisticsCharts();
  element.data = data;
  document.body.append(element);
  await flush(element);
  expect(mocks.render).not.toHaveBeenCalled();
  expect(element.shadowRoot!.textContent).toContain('Loading charts');
  width = 600;
  resized([], {} as ResizeObserver);
  await flush(element);
  expect(mocks.render).toHaveBeenCalledTimes(1);
  expect(element.shadowRoot!.textContent).not.toContain('Loading charts');
});

it('rebuilds charts in the selected language when HA language changes', async () => {
  const dispose = vi.fn();
  mocks.render.mockReturnValue([{ dispose, resize: vi.fn() }]);
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 600, height: 320 } as DOMRect);
  const element = new StatisticsCharts();
  element.data = data;
  document.body.append(element);
  await flush(element);
  expect(element.shadowRoot!.textContent).toContain('Emissions over time');
  expect(mocks.render.mock.calls[0][3]).toBe('en');
  element.language = 'fr';
  await flush(element);
  expect(dispose).toHaveBeenCalledTimes(1);
  expect(element.shadowRoot!.textContent).toContain('Évolution des émissions');
  expect(mocks.render.mock.calls[1][3]).toBe('fr');
});

it('rebuilds chart colors when the HA theme changes', async () => {
  const dispose = vi.fn();
  mocks.render.mockReturnValue([{ dispose, resize: vi.fn() }]);
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 600, height: 320 } as DOMRect);
  const element = new StatisticsCharts();
  element.data = data;
  element.theme = { darkMode: false };
  document.body.append(element);
  await flush(element);
  element.theme = { darkMode: true };
  await flush(element);
  expect(dispose).toHaveBeenCalledTimes(1);
  expect(mocks.render).toHaveBeenCalledTimes(2);
});
