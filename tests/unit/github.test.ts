import { describe, test, expect } from 'vitest';
import { parseContributions } from '../../src/lib/github';

const td = (date: string, level: number) =>
  `<td tabindex="0" data-date="${date}" id="x" data-level="${level}" class="ContributionCalendar-day"></td>`;

describe('parseContributions', () => {
  test('reads days sorted by date and sums tooltip counts', () => {
    const html = [
      td('2026-01-02', 3), td('2026-01-01', 0),
      '<tool-tip>No contributions on January 1st.</tool-tip>',
      '<tool-tip>1,204 contributions on January 2nd.</tool-tip>',
      '<tool-tip>1 contribution on January 3rd.</tool-tip>',
    ].join('');
    const out = parseContributions(html);
    expect(out.days).toEqual([{ date: '2026-01-01', level: 0 }, { date: '2026-01-02', level: 3 }]);
    expect(out.total).toBe(1205);
  });
  test('empty html gives no days', () => {
    expect(parseContributions('<html></html>')).toEqual({ days: [], total: 0 });
  });
});
