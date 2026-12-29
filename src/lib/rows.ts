/**
 * Splits pictures into full-width rows, keeping their order.
 *
 * A row's height is its width divided by the sum of its pictures' aspect ratios, so rows
 * whose sums are close to `target` come out at similar heights. Picks the split with the
 * least total squared distance from the target, and returns each picture's share of its row.
 */
export function justify(ratios: number[], target: number) {
  const best = [{ cost: 0, start: 0 }];
  for (let end = 1; end <= ratios.length; end++) {
    let sum = 0;
    best[end] = { cost: Infinity, start: 0 };
    for (let start = end - 1; start >= 0; start--) {
      sum += ratios[start];
      const cost = best[start].cost + (sum - target) ** 2;
      if (cost < best[end].cost) best[end] = { cost, start };
    }
  }

  const shares: { share: number; gaps: number }[] = [];
  for (let end = ratios.length; end > 0; end = best[end].start) {
    const row = ratios.slice(best[end].start, end);
    // With only a picture or two, leave space at the side rather than blow them up.
    const sum = Math.max(row.reduce((a, b) => a + b, 0), target * 0.6);
    shares.unshift(...row.map((r) => ({ share: r / sum, gaps: row.length - 1 })));
  }
  return shares;
}
