/* Deterministic but truly random star data — increased density (~50% more), organic distribution */
/* Uses seeded random function for deterministic but random-looking positions */
/* Sizes: 60% 1px, 30% 2px, 10% 3px. Opacity: dust 0.12–0.25, medium 0.25–0.45, bright 0.45–0.65 */

/* Seeded random function for deterministic randomness */
function seededRandom(seed) {
  let value = seed
  return () => {
    value = (value * 9301 + 49297) % 233280
    return value / 233280
  }
}

/* Generate random star with unique drift vector */
function generateStar(layer, index, baseSeed, config) {
  const rng = seededRandom(baseSeed + index * 1000)
  
  // Truly random position (0.5% to 99.5% to avoid edges)
  const left = 0.5 + rng() * 99
  const top = 0.5 + rng() * 99
  
  // Random size variance (±0.5px)
  const size = config.baseSize + (rng() - 0.5)
  
  // Random opacity within layer range
  const opacity = config.opacityMin + rng() * (config.opacityMax - config.opacityMin)
  
  // Random animation delay (0-6s)
  const delay = rng() * 6
  
  // Random duration within layer range
  const duration = config.durationMin + rng() * (config.durationMax - config.durationMin)
  
  // Random twinkle delay (0-8s)
  const twinkleDelay = rng() * 8
  
  // Random twinkle duration (3-8s)
  const twinkleDuration = 3 + rng() * 5
  
  // Random drift vector (different direction per star)
  // Generate 4 keyframe offsets with random directions
  const drift1x = (rng() - 0.5) * config.driftRange
  const drift1y = (rng() - 0.5) * config.driftRange
  const drift2x = (rng() - 0.5) * config.driftRange
  const drift2y = (rng() - 0.5) * config.driftRange
  const drift3x = (rng() - 0.5) * config.driftRange
  const drift3y = (rng() - 0.5) * config.driftRange
  const drift4x = (rng() - 0.5) * config.driftRange
  const drift4y = (rng() - 0.5) * config.driftRange
  
  return {
    id: `${layer}-${index}`,
    left,
    top,
    size: Math.max(0.5, Math.round(size * 10) / 10), // Round to 0.1px precision
    opacity: Math.round(opacity * 1000) / 1000, // Round to 0.001 precision
    delay: Math.round(delay * 100) / 100,
    duration: Math.round(duration * 10) / 10,
    twinkleDelay: Math.round(twinkleDelay * 100) / 100,
    twinkleDuration: Math.round(twinkleDuration * 100) / 100,
    drift1x,
    drift1y,
    drift2x,
    drift2y,
    drift3x,
    drift3y,
    drift4x,
    drift4y,
  }
}

/* Layer 1 — Far: 225 stars, micro dust (1px), opacity 0.12–0.25, very slow */
export const farStars = Array.from({ length: 225 }, (_, i) => 
  generateStar('f', i, 12345, {
    baseSize: 1,
    opacityMin: 0.12,
    opacityMax: 0.25,
    durationMin: 10,
    durationMax: 16,
    driftRange: 5, // Max drift distance
  })
)

/* Layer 2 — Mid: 120 stars, medium (2px), opacity 0.25–0.45 */
export const midStars = Array.from({ length: 120 }, (_, i) => 
  generateStar('m', i, 54321, {
    baseSize: 2,
    opacityMin: 0.25,
    opacityMax: 0.45,
    durationMin: 8,
    durationMax: 12,
    driftRange: 7, // Max drift distance
  })
)

/* Layer 3 — Foreground: 42 stars, bright anchors (3px), opacity 0.45–0.65 */
export const nearStars = Array.from({ length: 42 }, (_, i) => 
  generateStar('n', i, 98765, {
    baseSize: 3,
    opacityMin: 0.45,
    opacityMax: 0.65,
    durationMin: 6,
    durationMax: 9,
    driftRange: 8, // Max drift distance
  })
)
