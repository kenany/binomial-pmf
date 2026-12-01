import binomial from 'choose';

/**
 * Calculates the binomial probability mass function.
 *
 * @param k The number of successes.
 * @param n The number of trials.
 * @param p The probability of a success in a single trial.
 * @returns The probability of getting exactly `k` successes in `n` trials.
 *
 * @example
 * ```ts
 * pmf(2, 3, 0.7);
 * // => 0.441
 * ```
 */
export function pmf(k: number, n: number, p: number): number {
  return binomial(n, k) * p ** k * (1 - p) ** (n - k);
}
