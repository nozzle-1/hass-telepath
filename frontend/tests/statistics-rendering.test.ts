import { expect, it, vi } from 'vitest';
import { StatisticsCharts } from '../src/statistics-charts';
import { TelepathPanel } from '../src/telepath-panel';
it('renders real charts when a statistics response arrives in the panel', async () => {
  const bounds = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 600, height: 320 } as DOMRect);
  const panel = new TelepathPanel();
  panel.hass = { connected: true, connection: {}, user: { id: 'a' },
    callWS: async <T>(message: { type: string }) => (message.type === 'telepath/bootstrap'
      ? { storage_state: 'ready', backup_active: false }
      : { total: 1, sent: 1, received: 0, time_zone: 'Europe/Paris',
        daily: [{ date: '2026-12-05', count: 1 }],
        signals: [], heatmap: [] }) as T };
  document.body.append(panel);
  await panel.updateComplete;
  await new Promise(resolve => setTimeout(resolve, 10));
  panel.shadowRoot!.querySelector<HTMLButtonElement>('#tab-statistics')!.click();
  await panel.updateComplete;
  await new Promise(resolve => setTimeout(resolve, 100));
  await panel.updateComplete;
  const charts = panel.shadowRoot!.querySelector<StatisticsCharts>('telepath-statistics-charts')!;
  expect(charts).not.toBeNull();
  await vi.waitFor(() => expect(charts.shadowRoot!.querySelectorAll('svg')).toHaveLength(3));
  expect(charts.shadowRoot!.querySelector('svg')!.getAttribute('width')).toBe('600');
  panel.remove();
  bounds.mockRestore();
});
