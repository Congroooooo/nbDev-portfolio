import { describe, test, expect } from 'vitest';
import { recommendations, visibleRecommendations } from '../../src/content';

describe('recommendations', () => {
  test('every placeholder is named "Sample …" so it cannot pass as a real person', () => {
    recommendations.filter((r) => r.placeholder).forEach((r) => expect(r.name).toMatch(/^Sample /));
  });
  test('real entries never use the "Sample" prefix', () => {
    recommendations.filter((r) => !r.placeholder).forEach((r) => expect(r.name).not.toMatch(/^Sample/));
  });
  test('production hides placeholders; preview and dev show them', () => {
    expect(visibleRecommendations('production').some((r) => r.placeholder)).toBe(false);
    expect(visibleRecommendations('preview')).toHaveLength(recommendations.length);
    expect(visibleRecommendations(undefined)).toHaveLength(recommendations.length);
  });
});
