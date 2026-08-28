#!/usr/bin/env node
/**
 * Generate a synthetic heightmap of the Naruto Shinobi World (Five Great
 * Shinobi Countries), shaped to match the canonical ninja world map:
 *
 *  - WEST: Land of Wind (vast desert plateau & canyon basin around Sunagakure)
 *    and Land of Earth (rugged stone cliffs & plateaus of Iwagakure)
 *  - CENTER: Land of Rain (central lake plateau), Land of Grass (river gorges),
 *    Land of Rivers (canyons), and Land of Iron (snowy three peaks in the north)
 *  - CENTER-SOUTH/EAST: Land of Fire (lush green forested heartland, rolling hills,
 *    Naka river valley, and the gorge of the Valley of the End)
 *  - NORTH: Land of Sound / Rice Fields
 *  - NORTH-EAST: Land of Lightning (jagged cloud-piercing mountain peninsula)
 *  - EAST / SOUTH-EAST: The Eastern Sea, Land of Waves island, and the
 *    mist-shrouded volcanic archipelago of the Land of Water (Kirigakure)
 *
 * Output is 4:3 (400x300); set terrain.aspect = 4/3.
 *
 * Usage: node scripts/build-naruto.mjs  → src/assets/naruto-height.png
 */
import { PNG } from 'pngjs'
import { createNoise2D } from 'simplex-noise'
import alea from 'alea'
import fs from 'fs'

const W = 400
const H = 300
const OUT = new URL('../src/assets/naruto-height.png', import.meta.url)

const n1 = createNoise2D(alea('naruto-fbm'))
const n2 = createNoise2D(alea('naruto-warp'))
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smooth = (a, b, t) => {
  const x = clamp01((t - a) / (b - a))
  return x * x * (3 - 2 * x)
}
const gauss = (d) => Math.exp(-(d * d))
const cone = (x, z, cx, cz, r, amp) =>
  amp * Math.exp(-(((x - cx) ** 2 + (z - cz) ** 2) / (r * r)))

function fbm(x, y, oct = 5) {
  let a = 0.5,
    f = 1,
    sum = 0,
    norm = 0
  for (let i = 0; i < oct; i++) {
    sum += a * n1(x * f, y * f)
    norm += a
    a *= 0.5
    f *= 2
  }
  return sum / norm
}

// Mountain peaks and volcanic cones (cx, cz, radius, amp)
const PEAKS = [
  // Land of Lightning (Kumogakure / Unraikyō) high jagged peaks
  [0.62, -0.58, 0.08, 0.95],
  [0.48, -0.42, 0.07, 0.88],
  [0.55, -0.68, 0.07, 0.85],
  [0.72, -0.48, 0.065, 0.82],

  // Land of Iron (Three Wolves Mountain)
  [0.05, -0.55, 0.06, 0.92],
  [0.12, -0.58, 0.05, 0.86],
  [-0.02, -0.52, 0.055, 0.88],

  // Land of Earth (Iwagakure & Stone Needle ranges)
  [-0.62, -0.58, 0.085, 0.89],
  [-0.45, -0.42, 0.075, 0.82],
  [-0.72, -0.45, 0.08, 0.85],
  [-0.52, -0.68, 0.07, 0.84],

  // Land of Water (Kirigakure volcanic mountain ridges)
  [0.74, 0.52, 0.075, 0.85],
  [0.82, 0.68, 0.065, 0.78],
  [0.65, 0.42, 0.06, 0.72],
]

// Carved lake basins & sunken canyons (cx, cz, radius, depth)
const BASINS = [
  // Sunagakure sunken desert crater
  [-0.65, 0.55, 0.06, 0.22],
  // Land of Rain lake basin
  [-0.22, 0.12, 0.07, 0.15],
  // Valley of the End river gorge
  [0.16, -0.02, 0.04, 0.20],
]

const out = new Float32Array(W * H)
let mn = Infinity,
  mx = -Infinity

for (let j = 0; j < H; j++) {
  for (let i = 0; i < W; i++) {
    const nx = (i / (W - 1)) * 2 - 1 // west -> east [-1, 1]
    const nz = (j / (H - 1)) * 2 - 1 // north -> south [-1, 1]

    // Domain warping
    const wx = nx + 0.04 * n2(nx * 1.5, nz * 1.5)
    const wz = nz + 0.04 * n2(nx * 1.5 + 4, nz * 1.5 + 4)

    // --- Mainland continent boundary ---
    // Mainland covers: West (-0.9 to 0.4), North (-0.9 to 0.1), Center (-0.4 to 0.45, -0.8 to 0.8)
    // and Lightning Peninsula in NE (0.35 to 0.85, -0.8 to -0.2)
    const westLand =
      smooth(-0.95, -0.82, wx) *
      smooth(0.38, 0.22, wx) *
      smooth(-0.95, -0.80, wz) *
      smooth(0.92, 0.76, wz)

    const fireLand =
      smooth(-0.35, -0.15, wx) *
      smooth(0.52, 0.36, wx) *
      smooth(-0.45, -0.20, wz) *
      smooth(0.85, 0.68, wz)

    const lightningPeninsula =
      smooth(0.32, 0.46, wx) *
      smooth(0.88, 0.76, wx) *
      smooth(-0.90, -0.76, wz) *
      smooth(-0.15, -0.30, wz)

    // Mainland silhouette combined
    const mainland = Math.max(westLand, fireLand, lightningPeninsula)

    // --- Islands in the Eastern Sea ---
    // Land of Water main island & archipelago
    const waterMain =
      gauss((wx - 0.74) / 0.14) *
      gauss((wz - 0.52) / 0.16) *
      (0.85 + 0.15 * fbm(wx * 3.5, wz * 3.5))

    const waterSouth =
      gauss((wx - 0.82) / 0.10) *
      gauss((wz - 0.68) / 0.11) *
      (0.75 + 0.15 * fbm(wx * 4.0, wz * 4.0))

    const waterNorth =
      gauss((wx - 0.65) / 0.09) *
      gauss((wz - 0.38) / 0.10) *
      (0.70 + 0.15 * fbm(wx * 4.0, wz * 4.0))

    // Land of Waves (small island off Land of Fire coast)
    const wavesIsland = gauss((wx - 0.48) / 0.055) * gauss((wz - 0.38) / 0.065) * 0.7

    // Island Turtle (Genbu) in NE sea
    const turtleIsland = gauss((wx - 0.78) / 0.04) * gauss((wz + 0.18) / 0.04) * 0.65

    const islands = Math.max(waterMain, waterSouth, waterNorth, wavesIsland, turtleIsland)

    // Base elevation
    let h = 0.08 + mainland * 0.28 + islands * 0.35

    // --- Regional Character & Elevational Features ---
    // Land of Wind desert plateau in SW (smooth, rolling dunes)
    const windPlateau =
      smooth(-0.25, -0.55, wx) *
      smooth(0.05, 0.35, wz) *
      (0.22 + 0.06 * fbm(wx * 2.0, wz * 2.0))
    h += windPlateau * mainland

    // Land of Earth rocky highlands in NW
    const earthHighlands =
      smooth(-0.25, -0.55, wx) *
      smooth(0.0, -0.45, wz) *
      (0.35 + 0.15 * fbm(wx * 3.0, wz * 3.0))
    h += earthHighlands * mainland

    // Land of Lightning jagged peninsula in NE
    const lightningHighlands =
      smooth(0.35, 0.58, wx) *
      smooth(-0.15, -0.55, wz) *
      (0.42 + 0.18 * fbm(wx * 3.5, wz * 3.5))
    h += lightningHighlands * mainland

    // Land of Iron snowy mountain knot in North Center
    const ironRange =
      gauss((wx - 0.05) / 0.12) *
      gauss((wz + 0.55) / 0.10) *
      (0.48 + 0.12 * fbm(wx * 4.0, wz * 4.0))
    h += ironRange * mainland

    // Land of Fire rolling hills and lush valleys
    const fireHills =
      smooth(-0.15, 0.20, wx) *
      smooth(0.15, 0.55, wz) *
      (0.12 + 0.08 * fbm(wx * 2.5, wz * 2.5))
    h += fireHills * mainland

    // Land of Water rugged volcanic slopes
    h += (waterMain + waterSouth + waterNorth) * 0.25

    // Carve Basins & Canyons BEFORE peak placement
    for (const [cx, cz, r, depth] of BASINS) {
      const d = Math.hypot((wx - cx) / r, (wz - cz) / r)
      if (d < 1) {
        h -= (1 - d) * depth
      }
    }

    // Add Mountain Peaks
    for (const [cx, cz, r, amp] of PEAKS) {
      h += cone(wx, wz, cx, cz, r, amp)
    }

    // Fine terrain texture
    h += fbm(wx * 3.2, wz * 3.2) * 0.04 * (mainland + islands)

    // Erosion gullies on steep slopes
    const pingpong = (x) => {
      const t = ((x % 2) + 2) % 2
      return t < 1 ? t : 2 - t
    }
    const gully = smooth(0.2, 0.8, pingpong(1 + fbm(wx * 5.0, wz * 5.0) * 2.2))
    h -= gully * 0.04 * (mainland + islands) * smooth(0.35, 0.75, h)

    h = clamp01(h)
    // Flatten deep ocean edges
    if (mainland < 0.05 && islands < 0.05) {
      h = Math.min(h, 0.07)
    }

    out[j * W + i] = h
    if (h < mn) mn = h
    if (h > mx) mx = h
  }
}

const png = new PNG({ width: W, height: H })
for (let k = 0; k < W * H; k++) {
  const g = Math.round(((out[k] - mn) / (mx - mn)) * 255)
  png.data[k * 4] = g
  png.data[k * 4 + 1] = g
  png.data[k * 4 + 2] = g
  png.data[k * 4 + 3] = 255
}
fs.writeFileSync(OUT, PNG.sync.write(png))
console.log(`wrote ${OUT.pathname} (${W}x${H})  min=${mn.toFixed(3)} max=${mx.toFixed(3)}`)
console.log(`sea fraction guide: set seaLevel ≈ ${(((0.12 - mn) / (mx - mn))).toFixed(3)}`)
