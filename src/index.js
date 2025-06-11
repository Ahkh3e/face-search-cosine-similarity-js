// Cosine top-k and 1:N identification over face embeddings.
export function l2Normalize(v) {
  const n = Math.sqrt(v.reduce((a, x) => a + x * x, 0));
  return n ? v.map((x) => x / n) : [...v];
}

export function cosine(a, b) {
  if (a.length !== b.length) throw new Error(`vectors have different lengths: ${a.length} vs ${b.length}`);
  const x = l2Normalize(a);
  const y = l2Normalize(b);
  return x.reduce((acc, v, i) => acc + v * y[i], 0);
}

export function topK(query, gallery, k = 5) {
  const scored = gallery.map((e) => ({ id: e.id, score: cosine(query, e.vector) }));
  scored.sort((a, b) => b.score - a.score || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return scored.slice(0, k);
}

export function identify(query, gallery, threshold = 0.8, margin = 0.05) {
  const ranked = topK(query, gallery, 2);
  if (!ranked.length) return { matched: false, reason: "empty gallery", best: null, runner_up: null };
  const best = ranked[0];
  const runner = ranked.length > 1 ? ranked[1] : null;
  if (best.score < threshold) return { matched: false, reason: "best score is below the threshold", best, runner_up: runner };
  if (runner && best.score - runner.score < margin) return { matched: false, reason: "ambiguous: runner-up is within the margin", best, runner_up: runner };
  return { matched: true, reason: null, id: best.id, best, runner_up: runner };
}
