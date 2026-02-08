import { isValidDate } from '../src/utils/validation';

describe('isValidDate', () => {
  it('accepts valid ISO date', () => {
    expect(isValidDate('2026-02-07')).toBe(true);
  });

  it('rejects wrong format', () => {
    expect(isValidDate('2026/02/07')).toBe(false);
    expect(isValidDate('1234-11-')).toBe(false);
    expect(isValidDate('2026-2-7')).toBe(false);
  });

  it('rejects impossible dates', () => {
    expect(isValidDate('2026-02-31')).toBe(false);
    expect(isValidDate('2026-13-01')).toBe(false);
  });
});
