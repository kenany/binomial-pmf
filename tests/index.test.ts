import { pmf } from 'binomial-pmf';
import { describe, expect, it } from 'vitest';

describe('pmf', () => {
  it('should be a function', () => {
    expect(pmf).toBeTypeOf('function');
  });

  it('should calculate binomial probability', () => {
    expect(pmf(2, 3, 0.7)).toBe(0.441);
    expect(pmf(7, 10, 0.7)).toBeCloseTo(0.266_827_932, 9);
  });
});
