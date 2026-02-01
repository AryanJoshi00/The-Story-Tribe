/* Deterministic star data — ~2x density, space-dust feel */
/* Sizes: 60% 1px, 30% 2px, 10% 3px. Opacity: dust 0.12–0.25, medium 0.25–0.45, bright 0.45–0.65 */

/* Layer 1 — Far: 150 stars, micro dust (1px), opacity 0.12–0.25, very slow */
export const farStars = Array.from({ length: 150 }, (_, i) => ({
  id: `f-${i}`,
  left: ((i * 31 + 7) % 97) + 1.5,
  top: ((i * 19 + 11) % 97) + 1.5,
  size: 1,
  opacity: 0.12 + (i % 5) * 0.026,
  delay: (i * 0.19) % 6,
  duration: 10 + (i % 6),
}))

/* Layer 2 — Mid: 80 stars, medium (2px), opacity 0.25–0.45 */
export const midStars = Array.from({ length: 80 }, (_, i) => ({
  id: `m-${i}`,
  left: ((i * 37 + 13) % 96) + 2,
  top: ((i * 23 + 17) % 96) + 2,
  size: 2,
  opacity: 0.25 + (i % 4) * 0.05,
  delay: (i * 0.21) % 5,
  duration: 8 + (i % 5),
}))

/* Layer 3 — Foreground: 28 stars, bright anchors (3px), opacity 0.45–0.65 */
export const nearStars = Array.from({ length: 28 }, (_, i) => ({
  id: `n-${i}`,
  left: ((i * 41 + 23) % 94) + 3,
  top: ((i * 29 + 19) % 94) + 3,
  size: 3,
  opacity: 0.45 + (i % 3) * 0.07,
  delay: (i * 0.27) % 4,
  duration: 6 + (i % 4),
}))
