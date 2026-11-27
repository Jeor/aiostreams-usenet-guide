export function connectionBudget(limit, other, spare) {
  if (![limit, other, spare].every(Number.isInteger) || limit < 1 || other < 0 || spare < 0 || [limit, other, spare].some(n => n > 10000)) {
    return { error: 'Enter whole numbers: an account limit of at least 1, and zero or more for other apps and spare capacity (up to 10,000 each).' };
  }
  const available = limit - other - spare;
  if (available <= 0) return { available, candidates: [] };
  const candidates = [8, 12, 16, 24, 32].filter(n => n <= available);
  return { available, candidates: candidates.length ? candidates : [Math.min(4, available)] };
}
export function pipelineSlots(connections, depth) {
  if (!Number.isInteger(connections) || connections < 1 || !Number.isInteger(depth) || depth < 1 || depth > 20) throw new RangeError('Invalid connection count or pipeline depth.');
  return connections * depth;
}
