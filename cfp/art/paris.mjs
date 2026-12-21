#!/usr/bin/env node
/**
 * Paris drawings for EUVIP 2027, in the two EUVIP slate tones (CC0, drawn for this site).
 *
 *   node editions/euvip2027/cfp/art/paris.mjs
 *
 * Writes ../paris-skyline.svg (CfP header), ../paris-banner.svg (email banner scene, 600×200) and
 * ../paris-poster.svg (social poster scene, 540×300).
 * Every landmark is drawn in its own coordinates (ground at y = 0) and placed with a transform,
 * so compositions can be rearranged freely. The Eiffel Tower keeps its real proportions.
 */
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
export const TONES = { back: '#9AB9CD', front: '#537D99', light: '#D3E0E9', water: '#E2EBF0', gold: '#C9A24A', goldDark: '#A37D22' }
const f = (n) => +n.toFixed(2)
const rect = (x, y, w, h) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`

// ------------------------------------------------------------------ landmarks (ground y = 0)

/** Haussmann block: walls, cornice, mansard, dormers, chimneys, windows, balconies. */
function haussmann(w, floors, { windows = true, seed = 1, roofH = 9, floorH = 9, cupola = null } = {}) {
  const wallTop = -floors * floorH
  const roofTop = wallTop - roofH
  const inset = roofH * 0.55
  let d = `M0 0V${f(wallTop)}h-1v-1.6h${f(w + 2)}v1.6h-1V0Z`
  d += `M0.6 ${f(wallTop - 1.6)}L${f(inset)} ${f(roofTop)}H${f(w - inset)}L${f(w - 0.6)} ${f(wallTop - 1.6)}Z`
  const nd = Math.max(1, Math.floor((w - 2 * inset) / 9))
  const step = (w - 2 * inset) / nd
  for (let i = 0; i < nd; i++) {
    const cx = inset + step * (i + 0.5)
    const dy = wallTop - 1.6 - roofH * 0.45
    d += `M${f(cx - 2.2)} ${f(dy + 3.5)}V${f(dy)}Q${f(cx)} ${f(dy - 3.4)} ${f(cx + 2.2)} ${f(dy)}V${f(dy + 3.5)}Z`
  }
  const r = (k) => (Math.sin(seed * 97.3 + k * 13.7) + 1) / 2
  const nc = 1 + Math.floor(r(1) * 2.5)
  for (let i = 0; i < nc; i++) {
    const cx = inset + 2 + r(i + 3) * (w - 2 * inset - 8)
    const ch = 4 + r(i + 7) * 4
    const cw = 3.5 + r(i + 11) * 3
    d += rect(cx, roofTop - ch, cw, ch + 0.5)
    for (let p = 0; p < Math.floor(cw / 1.6); p++) d += rect(cx + 0.4 + p * 1.6, roofTop - ch - 1.6, 0.9, 1.7)
  }
  if (cupola) {
    const cx = cupola === 'left' ? 6 : w - 6
    d += rect(cx - 6, wallTop - 3, 12, 4)
    d += `M${f(cx - 6.5)} ${f(wallTop - 3)}C${f(cx - 6.5)} ${f(wallTop - 12)} ${f(cx - 2)} ${f(wallTop - 16)} ${f(cx)} ${f(wallTop - 16.5)}C${f(cx + 2)} ${f(wallTop - 16)} ${f(cx + 6.5)} ${f(wallTop - 12)} ${f(cx + 6.5)} ${f(wallTop - 3)}Z`
    d += rect(cx - 1.3, wallTop - 20, 2.6, 4)
    d += `M${f(cx - 1.7)} ${f(wallTop - 20)}Q${f(cx)} ${f(wallTop - 22.5)} ${f(cx + 1.7)} ${f(wallTop - 20)}Z`
    d += rect(cx - 0.25, wallTop - 25, 0.5, 3)
  }
  let wd = ''
  if (windows) {
    const cols = Math.max(2, Math.floor(w / 6.2))
    const colW = w / cols
    for (let fl = 0; fl < floors; fl++) {
      const yTop = wallTop + fl * floorH + 2
      const ground = fl === floors - 1
      for (let c = 0; c < cols; c++) {
        const wx = c * colW + colW * 0.3
        const ww = colW * 0.4
        if (ground) wd += `M${f(wx - 0.4)} 0V${f(yTop + 1.4)}Q${f(wx + ww / 2)} ${f(yTop - 0.4)} ${f(wx + ww + 0.4)} ${f(yTop + 1.4)}V0Z`
        else wd += rect(wx, yTop, ww, floorH - 3.6)
      }
      if (fl === 1 || fl === 0) wd += rect(0.6, yTop + floorH - 2.6, w - 1.2, 0.55)
    }
  }
  return { body: d, light: wd }
}

/** Butte Montmartre: 240 wide, 50 high, centred on x = 0. */
const hill = () => ({ body: 'M-118 0C-68 -10 -48 -44 0 -50C48 -44 68 -10 122 0Z' })

/**
 * Montmartre: the butte covered with houses climbing to the top, leaving the summit free for
 * Sacré-Cœur. Same footprint as hill(): 240 wide, about 50 high, centred on x = 0.
 */
function montmartre() {
  // the hill() outline, sampled: cubic from (-118, 0) to (0, -50), mirrored on the right
  const top = (x) => {
    const half = x < 0 ? [[-118, 0], [-68, -10], [-48, -44], [0, -50]] : [[122, 0], [68, -10], [48, -44], [0, -50]]
    let best = 0, bd = 1e9
    for (let i = 0; i <= 60; i++) {
      const t = i / 60, u = 1 - t
      const bx = u ** 3 * half[0][0] + 3 * u * u * t * half[1][0] + 3 * u * t * t * half[2][0] + t ** 3 * half[3][0]
      const by = u ** 3 * half[0][1] + 3 * u * u * t * half[1][1] + 3 * u * t * t * half[2][1] + t ** 3 * half[3][1]
      if (Math.abs(bx - x) < bd) { bd = Math.abs(bx - x); best = by }
    }
    return best
  }
  let d = hill().body
  const r = (k) => (Math.sin(k * 12.9898) * 43758.5453) % 1
  for (let x = -104, i = 0; x < 104; i++) {
    const w = 8 + Math.abs(r(i + 1)) * 6
    const cx = x + w / 2
    if (Math.abs(cx) > 26) {
      const ground = top(cx) + 3
      // low on the west slope, which runs under the banner text
      const h = cx < 0 ? 2.5 + Math.abs(r(i + 7)) * 2.5 : 5 + Math.abs(r(i + 7)) * 6
      d += rect(x, ground - h, w, h + 4)
      d += `M${f(x - 0.4)} ${f(ground - h)}L${f(x + 1.6)} ${f(ground - h - 3)}H${f(x + w - 1.6)}L${f(x + w + 0.4)} ${f(ground - h)}Z`
      if (cx > 0 && Math.abs(r(i + 3)) > 0.5) d += rect(x + w * 0.6, ground - h - 4.6, 1.8, 2.4)
    }
    x += w + 0.6
  }
  return { body: d }
}

/** Sacré-Cœur, centred on x = 0, standing on y = 0. */
function sacreCoeur() {
  let d = rect(-27, -15, 54, 16) + rect(-9, -27, 18, 13)
  d += 'M-10 -27C-10 -40 -5 -47 0 -50C5 -47 10 -40 10 -27Z'
  d += rect(-2, -56, 4, 7) + 'M-2.6 -56Q0 -60 2.6 -56Z'
  d += rect(-0.35, -66, 0.7, 7) + rect(-1.6, -63.5, 3.2, 0.6)
  for (const dx of [-21, 21]) {
    d += rect(dx - 4.5, -21, 9, 7)
    d += `M${dx - 5} -21C${dx - 5} -27 ${dx - 2} -30 ${dx} -31C${dx + 2} -30 ${dx + 5} -27 ${dx + 5} -21Z`
    d += rect(dx - 0.3, -35, 0.6, 4.5)
  }
  d += rect(31, -44, 9, 45)
  d += 'M30 -44C30 -50 33 -53 35.5 -54C38 -53 41 -50 41 -44Z' + rect(35.2, -59, 0.6, 5.5)
  return { body: d }
}

/** Notre-Dame from the side: west towers, nave roof, spire. About 90 wide. */
function notreDame() {
  let d = rect(0, -74, 13, 75) + rect(24, -74, 13, 75) + rect(12, -58, 13, 59)
  for (let i = 0; i < 4; i++) d += rect(0.5 + i * 3.4, -76, 1.6, 2.2) + rect(24.5 + i * 3.4, -76, 1.6, 2.2)
  d += 'M37 -46L41 -54H86L90 -46V0H37Z'
  d += 'M70 -54L72 -66L73.2 -98L74.4 -66L76.4 -54Z'
  return { body: d }
}

/** Arc de Triomphe, 50 wide, 46 high, from x = 0. */
function arcDeTriomphe() {
  const w = 50, h = 46
  let d = `M0 0V${-h + 6}h-1.2v-3h${w + 2.4}v3h-1.2V0H${w - 11}V-15A14 14 0 0 0 11 -15V0Z`
  d += rect(-1.2, -h, w + 2.4, 3.3)
  return { body: d, light: rect(1, -h + 7.4, w - 2, 0.6) + rect(1, -h + 9.4, w - 2, 0.6) }
}

/** Les Invalides: drum, ribbed dome, lantern, spire. Centred on x = 0. */
function invalides() {
  const b = -30
  let d = rect(-30, b, 60, 31) + rect(-15, b - 12, 30, 13) + rect(-11, b - 24, 22, 13)
  d += `M-12 ${b - 24}C-12 ${b - 38} -5 ${b - 44} 0 ${b - 45}C5 ${b - 44} 12 ${b - 38} 12 ${b - 24}Z`
  d += rect(-2.2, b - 52, 4.4, 8) + `M-0.6 ${b - 52}L0 ${b - 64}L0.6 ${b - 52}Z`
  return { body: d }
}

/**
 * Dôme des Invalides with its gilded dome, lantern and spire (the gold parts are returned apart).
 * Church front with pediment, colonnaded drum, attic, ribbed dome. Centred on x = 0, about 102 high.
 */
function domeDesInvalides({ front = true } = {}) {
  // front = false: seen from the north, the church front is hidden behind the Hôtel des Invalides
  let d = front ? rect(-34, -24, 68, 24) + rect(-15, -32, 30, 32) + 'M-16.5 -32L0 -39L16.5 -32Z' : rect(-20, -37, 40, 37)
  d += rect(-18, -51, 36, 15) + rect(-15.5, -56, 31, 5.2) // drum and attic
  let light = ''
  for (let x = -14.5; x <= 14.6; x += 3.625) light += rect(x - 0.55, -49.2, 1.1, 10.5) // drum columns
  if (front) {
    for (const x of [-27, -21, 19, 25]) light += rect(x, -19, 2.4, 9) // church windows
    light += 'M-2.4 0V-9A2.4 2.4 0 0 1 2.4 -9V0Z' + rect(-12, -28, 24, 0.6) // door, cornice
  }
  const gold =
    'M-14.5 -55.6C-14.5 -70 -7.5 -79.5 0 -80.5C7.5 -79.5 14.5 -70 14.5 -55.6Z' + // dome
    rect(-2.7, -88, 5.4, 7.6) + 'M-3.3 -88Q0 -92 3.3 -88Z' + // lantern
    'M-0.9 -90.5L0 -103L0.9 -90.5Z' // spire
  let ribs = ''
  for (const k of [-10.5, -6, -2, 2, 6, 10.5]) ribs += `M${k} -56Q${f(k * 0.82)} -71 0 -80`
  ribs += 'M-14 -60h28M-13.2 -64h26.4'
  return { body: d, light, gold, goldStroke: ribs }
}

/**
 * Les Invalides seen from the north, as from Pont Alexandre III across the esplanade: the long north
 * front of the Hôtel des Invalides (arcaded ground floor, two storeys, mansard with dormers, corner
 * pavilions, tall central pavilion with its arched top) and the gilded Dôme rising behind it.
 * Centred on x = 0, `w` wide, about 103 high.
 */
function invalidesFromNorth(w = 130) {
  const hw = w / 2, h = 19, roofH = 6.5, top = -h - 1.4
  // main front: walls, cornice, mansard
  let d = rect(-hw, -h, w, h) + rect(-hw - 0.8, top, w + 1.6, 1.4)
  d += `M${f(-hw + 0.4)} ${top}L${f(-hw + 3.6)} ${f(top - roofH)}H${f(hw - 3.6)}L${f(hw - 0.4)} ${top}Z`
  // dormers along the mansard (the trophies of arms read as pointed tops)
  for (let x = -hw + 8; x < hw - 7; x += 6.4) {
    if (Math.abs(x) < 13) continue
    d += `M${f(x - 1.5)} ${f(top - 1)}V${f(top - 4.4)}L${f(x)} ${f(top - 6.6)}L${f(x + 1.5)} ${f(top - 4.4)}V${f(top - 1)}Z`
  }
  // corner pavilions, a little taller, with their own hipped roofs
  for (const x0 of [-hw - 1, hw - 11]) {
    d += rect(x0, -h - 3, 12, h + 3) + rect(x0 - 0.6, -h - 4.4, 13.2, 1.4)
    d += `M${f(x0 - 0.2)} ${f(-h - 4.4)}L${f(x0 + 3)} ${f(-h - 11)}H${f(x0 + 9)}L${f(x0 + 12.2)} ${f(-h - 4.4)}Z`
  }
  // central pavilion: rises above the roof, crowned by a round arch with trophies
  d += rect(-11, -h - 10, 22, h + 10) + rect(-11.8, -h - 11.4, 23.6, 1.4)
  d += `M-11.8 ${-h - 11.4}Q0 ${-h - 22} 11.8 ${-h - 11.4}Z`
  for (const x of [-11.6, 11.6]) d += rect(x - 0.9, -h - 14.6, 1.8, 3.4)
  // windows: arcaded ground floor, two storeys above
  let light = ''
  const cols = Math.floor((w - 24) / 5.6)
  const step = (w - 24) / cols
  for (let c = 0; c < cols; c++) {
    const x = -hw + 12 + step * (c + 0.5)
    if (Math.abs(x) < 12.5) continue
    light += `M${f(x - 1.3)} 0V-4.6A1.3 1.3 0 0 1 ${f(x + 1.3)} -4.6V0Z`
    light += rect(x - 1.1, -12.4, 2.2, 3.8) + rect(x - 1, -17.4, 2, 3.2)
  }
  for (const xc of [-hw + 5, hw - 5]) for (const dx of [-2.6, 2.6]) light += rect(xc + dx - 1, -12.4, 2, 3.8) + rect(xc + dx - 1, -17.6, 2, 3.4)
  light += rect(-hw, -7.2, w, 0.5) // string course over the arcade
  // the great arched portal with Louis XIV's relief in the lunette above it
  light += 'M-4 0V-14A4 4 0 0 1 4 -14V0Z' + 'M-6.6 -21.2A6.6 6.6 0 0 1 6.6 -21.2Z'
  const dome = domeDesInvalides({ front: false })
  return { body: dome.body + d, light: dome.light + light, gold: dome.gold, goldStroke: dome.goldStroke }
}

/**
 * Panthéon, front elevation from rue Soufflot, whole building: steps, main body with frieze, hexastyle
 * portico and pediment, square base, colonnaded drum with balustrade, upper drum with windows, ribbed
 * dome, lantern and cross. Centred on x = 0, about 86 wide and 100 high.
 */
function pantheon() {
  let d = rect(-43, -1.4, 86, 1.4) + rect(-23.5, -3.6, 47, 2.3) // plinth, portico steps
  d += rect(-42, -30, 84, 28.7) + rect(-43, -31.8, 86, 1.9) // main body and cornice
  d += rect(-22, -27.4, 44, 4.8) + 'M-23 -27.3L0 -37L23 -27.3Z' // portico entablature and pediment
  d += rect(-21, -40.5, 42, 8.8) + rect(-22, -41.6, 44, 1.2) // square base of the drum
  d += rect(-18, -55.5, 36, 14) + rect(-19.2, -58, 38.4, 2.6) + rect(-18.4, -60.2, 36.8, 2.3) // peristyle, entablature, balustrade
  d += rect(-14.6, -66.6, 29.2, 6.5) + rect(-15.3, -67.4, 30.6, 0.9) // upper drum
  d += 'M-14.4 -67.3C-14.4 -79 -7.6 -85.4 0 -86.2C7.6 -85.4 14.4 -79 14.4 -67.3Z' // dome
  d += rect(-3.6, -87.6, 7.2, 1.6) + rect(-2.7, -93, 5.4, 5.5) + 'M-3.2 -93Q0 -96.6 3.2 -93Z' // lantern
  d += rect(-0.4, -100.4, 0.8, 4.4) + rect(-1.5, -99.1, 3, 0.7) // cross

  let light = '', shade = ''
  // portico: five shadowed openings between six columns, the great door behind the middle one
  for (let i = 0; i < 5; i++) shade += rect(-17.5 + i * 7 + 1.45, -22.2, 4.1, 18.4)
  light += 'M-1.5 -3.8V-13.2A1.5 1.5 0 0 1 1.5 -13.2V-3.8Z'
  for (let i = 0; i < 6; i++) light += rect(-17.5 + i * 7 - 1.6, -22.6, 3.2, 0.45) // capitals
  // frieze under the main cornice, corner pilasters, blind wings
  light += rect(-41.2, -28.4, 82.4, 0.5)
  for (let x = -40; x <= 40; x += 2) if (Math.abs(x) > 22) light += rect(x - 0.35, -27.3, 0.7, 1.1)
  light += rect(-40.6, -26.4, 0.6, 24.6) + rect(40, -26.4, 0.6, 24.6) + rect(-24.6, -26.4, 0.6, 24.6) + rect(24, -26.4, 0.6, 24.6)
  light += rect(-36, -20, 8, 0.5) + rect(28, -20, 8, 0.5) + rect(-36, -9, 8, 0.5) + rect(28, -9, 8, 0.5)
  // pediment tympanum line, base of the drum
  light += 'M-19 -28.2L0 -35.1L19 -28.2L18.2 -28.2L0 -34.4L-18.2 -28.2Z' + rect(-20, -36, 40, 0.5)
  // peristyle: openings between the columns, narrower towards the sides of the round drum
  const N = 12
  for (let i = 1; i < N; i++) {
    const a = (i / N) * Math.PI
    const x = -16.4 * Math.cos(a), w = 1.55 * Math.sin(a)
    shade += rect(x - w / 2, -53.8, w, 11)
  }
  // balusters, upper drum windows, lantern openings
  for (let x = -17.4; x <= 17.5; x += 1.45) light += rect(x - 0.3, -59.6, 0.6, 1.3)
  for (const x of [-10.5, -5.2, 0, 5.2, 10.5]) light += rect(x - 1, -65, 2, 3.4)
  for (const x of [-1.5, 0, 1.5]) light += rect(x - 0.35, -92, 0.7, 3.6)
  // dome ribs
  let ribs = ''
  for (const k of [-10.5, -6, -2, 2, 6, 10.5]) ribs += `M${k} -67.5Q${f(k * 0.82)} -80 0 -85.6`
  return { body: d, light, shade, stroke: ribs }
}

/**
 * Pont Alexandre III from the side: very flat single steel arch, balustrade with candelabra, and the
 * four masonry pylons crowned with gilded Fames on winged horses (seen two by two, one at each end).
 * Deck at y = 0, water at y = depth, `span` between the abutments.
 */
function pontAlexandre(span, depth) {
  const a = 9 // abutment width
  const L = span + 2 * a
  // deck and abutments, with the flat arch cut out (evenodd)
  let ev = rect(0, -2.6, L, 3.4) + rect(0, 0.8, L, depth - 0.8)
  ev += `M${a} ${depth}Q${f(L / 2)} ${f(5.2 - depth)} ${f(L - a)} ${depth}Z`
  // candelabra along the balustrade
  let body = ''
  for (let i = 1; i < 8; i++) {
    const x = a + (span * i) / 8
    body += rect(x - 0.35, -9, 0.7, 6.4) + `M${f(x - 2)} -9.4a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0Z` + `M${f(x + 0.2)} -9.4a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0Z` + `M${f(x - 0.9)} -10.6a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0Z`
  }
  // pylons: pedestal, square column with a sunk panel, capital; drawn over the rows behind
  const P = 31 // top of the column
  let over = '', overLight = ''
  for (const cx of [a / 2, L - a / 2]) {
    over += rect(cx - 5.5, -9, 11, 9.2) + rect(cx - 3.4, -P, 6.8, P - 9) + rect(cx - 4.6, -P - 2.4, 9.2, 2.6) + rect(cx - 3.6, -P - 4, 7.2, 1.8)
    overLight += rect(cx - 5.5, -9.3, 11, 0.5) + rect(cx - 2.1, -P + 2.5, 0.45, P - 13.5) + rect(cx + 1.65, -P + 2.5, 0.45, P - 13.5) + rect(cx - 4.6, -P - 0.1, 9.2, 0.4)
  }
  // gilded group on each pylon: rearing winged horse led by a standing Fame
  const fame = (cx, dir) => {
    const X = (x) => f(cx + dir * x)
    const Y = (y) => f(y + 41 - P - 4) // statue drawn for a plinth top at -41
    return (
      `M${X(-3.4)} ${Y(-41)}L${X(-2.6)} ${Y(-44.2)}C${X(-3.4)} ${Y(-46.4)} ${X(-2.6)} ${Y(-48.6)} ${X(-0.6)} ${Y(-48.8)}L${X(2)} ${Y(-49)}C${X(2.8)} ${Y(-51.6)} ${X(3.8)} ${Y(-53.6)} ${X(5)} ${Y(-53.6)}L${X(5.6)} ${Y(-51.8)}L${X(4.2)} ${Y(-49.6)}C${X(4.6)} ${Y(-47.8)} ${X(4)} ${Y(-45.8)} ${X(3)} ${Y(-44.8)}L${X(3.8)} ${Y(-41)}L${X(2.6)} ${Y(-41)}L${X(1.9)} ${Y(-44)}L${X(-1.2)} ${Y(-44)}L${X(-2)} ${Y(-41)}Z` +
      `M${X(-0.6)} ${Y(-48.6)}C${X(-2.6)} ${Y(-53)} ${X(-5.4)} ${Y(-55.4)} ${X(-7.8)} ${Y(-56.4)}C${X(-6.2)} ${Y(-53.4)} ${X(-4.8)} ${Y(-50.6)} ${X(-2.4)} ${Y(-48.4)}Z` +
      `M${X(-4.6)} ${Y(-41)}L${X(-4.4)} ${Y(-47.5)}L${X(-5.2)} ${Y(-47.8)}L${X(-4.9)} ${Y(-50.4)}a1 1 0 1 1 ${dir * 1.9} 0L${X(-2.8)} ${Y(-47.6)}L${X(-3.4)} ${Y(-47.4)}L${X(-3.2)} ${Y(-41)}Z`
    )
  }
  const gold = fame(a / 2, 1) + fame(L - a / 2, -1)
  return { evenodd: ev, body, light: rect(0, -0.4, L, 0.5) + rect(a, 1.4, span, 0.4), over, overLight, overGold: gold, width: L }
}

/** Eiffel Tower, centred on x = 0, `height` tall. Real proportions: 330 m, platforms 57 / 115 / 276 m, base 125 m. */
function eiffel(height = 164) {
  const s = height / 330
  const y = (m) => -m * s
  const side = (k) => {
    const X = (m) => k * m * s
    return [
      ['M', X(62), 0], ['Q', X(42), y(18), X(36), y(55)],
      ['L', X(40), y(55)], ['L', X(40), y(61)], ['L', X(31), y(61)],
      ['Q', X(25), y(88), X(21), y(113)],
      ['L', X(24), y(113)], ['L', X(24), y(118)], ['L', X(18), y(118)],
      ['Q', X(10), y(200), X(7.5), y(274)],
      ['L', X(10.5), y(274)], ['L', X(10.5), y(279)], ['L', X(6.5), y(279)],
      ['L', X(5.6), y(292)], ['Q', X(6), y(296), X(3), y(299)],
      ['L', X(1.8), y(301)], ['L', X(0.9), y(328)], ['L', 0, y(331)],
    ]
  }
  const toD = (pts, reverse) => {
    if (!reverse) return pts.map(([c, ...n]) => c + n.map(f).join(' ')).join('')
    const rev = []
    for (let i = pts.length - 1; i > 0; i--) {
      const [c, ...n] = pts[i]
      const end = pts[i - 1].slice(-2)
      rev.push(c === 'Q' ? ['Q', n[0], n[1], ...end] : ['L', ...end])
    }
    return rev.map(([c, ...n]) => c + n.map(f).join(' ')).join('')
  }
  let d = toD(side(1)) + toD(side(-1), true) + 'Z'
  const S = (m) => m * s
  d += `M${f(S(37))} 0Q${f(S(32))} ${f(y(36))} 0 ${f(y(39))}Q${f(-S(32))} ${f(y(36))} ${f(-S(37))} 0Z`
  d += `M${f(S(19))} ${f(y(62))}Q${f(S(14))} ${f(y(84))} 0 ${f(y(96))}Q${f(-S(14))} ${f(y(84))} ${f(-S(19))} ${f(y(62))}Z`
  let lat = ''
  for (let m = 130; m < 268; m += 14) {
    const w1 = (18 - ((m - 118) * (18 - 7.5)) / 156) * s
    const w2 = (18 - ((m + 14 - 118) * (18 - 7.5)) / 156) * s
    lat += `M${f(-w1 + 1.3 * height / 164)} ${f(y(m))}L${f(w2 - 1.3 * height / 164)} ${f(y(m + 14))}M${f(w1 - 1.3 * height / 164)} ${f(y(m))}L${f(-w2 + 1.3 * height / 164)} ${f(y(m + 14))}`
  }
  return { evenodd: d, stroke: lat }
}

/** Stone bridge seen from the side, `spans` arches over the water; deck at y = 0, water line at y = depth. */
function bridge(span, spans, depth) {
  const pier = 6
  const w = spans * span + pier
  let d = rect(-2, -4.5, w + 4, 5.5) // parapet and deck
  const openings = []
  for (let i = 0; i < spans; i++) {
    const x0 = pier + i * span, x1 = x0 + span - pier
    const rise = depth - 2.5
    openings.push(`M${f(x0)} ${f(depth)}V${f(depth - rise * 0.25)}Q${f(x0)} 3 ${f((x0 + x1) / 2)} 3Q${f(x1)} 3 ${f(x1)} ${f(depth - rise * 0.25)}V${f(depth)}Z`)
  }
  d += rect(0, 0.5, w, depth - 0.5)
  let lamps = ''
  for (let x = 4; x < w - 2; x += span / 2) lamps += rect(x - 0.35, -11, 0.7, 7) + `M${f(x - 1.4)} -11.2a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z`
  return { evenodd: d + openings.join(''), body: lamps, width: w }
}

/** A plane tree on the quay: trunk and a round, irregular crown. */
function tree(seed, size = 1) {
  const r = (k) => (Math.sin(seed * 31.7 + k * 7.3) + 1) / 2
  let d = rect(-0.7, -7, 1.4, 7)
  const blobs = [[0, -12, 5.5], [-4, -10, 4], [4, -10.5, 4.2], [-2, -15, 4], [2.5, -15.5, 3.8]]
  for (const [bx, by, br] of blobs) {
    const rr = br * (0.85 + r(bx + by) * 0.3)
    d += `M${f(bx - rr)} ${f(by)}a${f(rr)} ${f(rr)} 0 1 0 ${f(2 * rr)} 0a${f(rr)} ${f(rr)} 0 1 0 ${f(-2 * rr)} 0Z`
  }
  return { body: d, size }
}

// ------------------------------------------------------------------ composition

function scene() {
  const layers = { back: [], backGold: [], front: [], frontGold: [], shade: [], light: [], stroke: [], over: [], water: [], ripples: [] }
  const put = (el, tone, x, y, k = 1) => {
    const g = (inner) => `<g transform="translate(${f(x)} ${f(y)})${k === 1 ? '' : ` scale(${k})`}">${inner}</g>`
    if (el.body) layers[tone].push(g(`<path d="${el.body}"/>`))
    if (el.evenodd) layers[tone].push(g(`<path fill-rule="evenodd" d="${el.evenodd}"/>`))
    // details of a back landmark stay with it, under everything in front
    const backDetail = tone === 'back'
    if (el.shade && !backDetail) layers.shade.push(g(`<path d="${el.shade}"/>`))
    if (el.light) (backDetail ? layers.backGold : layers.light).push(g(`<path${backDetail ? ` fill="${TONES.light}"` : ''} d="${el.light}"/>`))
    if (el.stroke) (backDetail ? layers.backGold : layers.stroke).push(g(`<path${backDetail ? ` fill="none" stroke="${TONES.light}" stroke-width="0.45" opacity="0.8"` : ''} d="${el.stroke}"/>`))
    if (el.gold) layers[`${tone}Gold`].push(g(`<path fill="${TONES.gold}" d="${el.gold}"/>`))
    if (el.over) layers.over.push(g(`<path fill="${TONES.front}" d="${el.over}"/>`))
    if (el.overLight) layers.over.push(g(`<path fill="${TONES.light}" d="${el.overLight}"/>`))
    if (el.overGold) layers.over.push(g(`<path fill="${TONES.gold}" d="${el.overGold}"/>`))
    if (el.goldStroke) layers[`${tone}Gold`].push(g(`<path fill="none" stroke="${TONES.goldDark}" stroke-width="0.55" d="${el.goldStroke}"/>`))
  }
  return { layers, put }
}

function toSvg(W, H, layers, extra = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <title>Paris</title>
  <!-- Drawn for EUVIP 2027 (CC0). Generated by cfp/art/paris.mjs. -->
  ${layers.water.join('\n  ')}
  <g fill="${TONES.back}">
    ${layers.back.join('\n    ')}
  </g>${layers.backGold.length ? `\n  ${layers.backGold.join('\n  ')}` : ''}
  <g fill="${TONES.front}">
    ${layers.front.join('\n    ')}
  </g>${layers.frontGold.length ? `\n  ${layers.frontGold.join('\n  ')}` : ''}${layers.shade.length ? `\n  <g fill="${TONES.back}">${layers.shade.join('')}</g>` : ''}
  <g fill="${TONES.light}">
    ${layers.light.join('\n    ')}
  </g>
  <g fill="none" stroke="${TONES.light}" stroke-width="0.45" opacity="0.8">
    ${layers.stroke.join('\n    ')}
  </g>${layers.over.length ? `\n  ${layers.over.join('\n  ')}` : ''}
  ${layers.ripples.join('\n  ')}
  ${extra}
</svg>
`
}

/** CfP header: 640×172, ground at 168. */
export function skyline() {
  const G = 168
  const { layers, put } = scene()
  put(hill(), 'back', 178, G)
  put(sacreCoeur(), 'back', 178, 119)
  put(notreDame(), 'back', 352, G)
  put(haussmann(30, 3, { windows: false, seed: 2, roofH: 7, floorH: 8 }), 'back', 0, G)
  put(haussmann(26, 4, { windows: false, seed: 3, roofH: 7, floorH: 8 }), 'back', 30, G)
  put(haussmann(52, 4, { windows: false, seed: 9, roofH: 8, floorH: 8 }), 'back', 300, G)
  put(haussmann(44, 4, { windows: false, seed: 10, roofH: 8, floorH: 8 }), 'back', 442, G)
  put(invalides(), 'back', 580, G)
  put(arcDeTriomphe(), 'front', 66, G)
  let x = 122
  ;[[34, 5, {}], [40, 6, { cupola: 'right' }], [30, 5, { roofH: 7 }], [46, 6, {}], [24, 4, { roofH: 7 }], [38, 6, {}], [36, 5, { cupola: 'left' }]]
    .forEach(([w, fl, o], i) => { put(haussmann(w, fl, { seed: i + 20, ...o }), 'front', x, G); x += w })
  put(haussmann(30, 5, { seed: 40 }), 'front', 516, G)
  put(haussmann(42, 6, { seed: 41, cupola: 'left' }), 'front', 546, G)
  put(haussmann(30, 4, { seed: 42, roofH: 7 }), 'front', 588, G)
  put(haussmann(24, 5, { seed: 43 }), 'front', 618, G)
  put(eiffel(164), 'front', 478, G)
  return toSvg(640, 172, layers, `<rect x="0" y="${G}" width="640" height="4" fill="${TONES.front}"/>`)
}

/**
 * Email banner scene, 600×200. Text sits on the left (x < 318, y < 154): there only low rooftops
 * and quay trees. Landmarks gather on the right: Sacré-Cœur, Notre-Dame, Les Invalides with its
 * gilded Dôme behind Pont Alexandre III, the Eiffel Tower, the Arc de Triomphe and the Panthéon.
 */
export function banner() {
  const W = 600, H = 200, Q = 178 // quay top
  const { layers, put } = scene()
  // back: distant roofs all along, kept low under the text
  let x = -4
  let i = 0
  while (x < W) {
    const w = 22 + ((i * 37) % 17)
    const low = x < 318
    put(haussmann(w, low ? 1 + (i % 2) : 2 + (i % 2), { windows: false, seed: 60 + i, roofH: low ? 5 : 6, floorH: low ? 6 : 7 }), 'back', x, Q, 1)
    x += w
    i++
  }
  put(montmartre(), 'back', 340, Q, 0.72)
  put(sacreCoeur(), 'back', 340, Q - 29, 0.92)
  put(notreDame(), 'back', 410, Q, 0.98)
  put(pantheon(), 'back', 578, Q, 0.62)
  // behind the bridge, on its axis: Les Invalides with the gilded Dôme (instead of a Haussmann row)
  const br = pontAlexandre(124, H - Q - 2)
  const BX = 318, BC = BX + br.width / 2
  put(invalidesFromNorth(124), 'front', BC, Q, 0.86)
  // front: Haussmann rows around the tower, Arc de Triomphe on the right
  x = 462
  ;[[30, 6, {}], [30, 5, { cupola: 'right' }]].forEach(([w, fl, o], j) => {
    put(haussmann(w, fl, { seed: 83 + j, floorH: 8.2, ...o }), 'front', x, Q)
    x += w
  })
  put(haussmann(26, 5, { seed: 90, floorH: 8.2 }), 'front', 522, Q)
  put(arcDeTriomphe(), 'front', 556, Q, 0.82)
  // the Eiffel Tower stands in front of the rows: drawn over their windows
  const et = eiffel(166)
  layers.over.push(
    `<g transform="translate(497 ${Q})"><path fill="none" stroke="${TONES.light}" stroke-width="2.2" stroke-linejoin="round" d="${et.evenodd}"/>` +
      `<path fill="${TONES.front}" fill-rule="evenodd" d="${et.evenodd}"/>` +
      `<path fill="none" stroke="${TONES.light}" stroke-width="0.45" opacity="0.8" d="${et.stroke}"/></g>`,
  )
  // quay plane trees along the left (under the text)
  for (let t = 0; t < 15; t++) put(tree(t), 'front', 10 + t * 21 + ((t * 7) % 5), Q - 0.5, 0.9 + ((t * 13) % 5) / 30)
  // quay wall, water, bridge
  layers.front.push(`<path d="M0 ${Q}h${W}v6h${-W}Z"/>`)
  layers.light.push(`<path d="M0 ${Q + 1.2}h${W}v0.6h${-W}Z"/>`)
  layers.water.push(`<rect x="0" y="${Q + 6}" width="${W}" height="${H - Q - 6}" fill="${TONES.water}"/>`)
  put(br, 'front', BX, Q + 2)
  let rip = ''
  for (let r = 0; r < 28; r++) {
    const rx = (r * 53) % W, ry = Q + 10 + ((r * 7) % 4) * 2.6, rw = 6 + ((r * 11) % 14)
    if (rx > 312 && rx < 318 + br.width) continue
    rip += `M${rx} ${f(ry)}h${rw}`
  }
  layers.ripples.push(`<path d="${rip}" stroke="${TONES.front}" stroke-width="0.7" stroke-linecap="round" opacity="0.35" fill="none"/>`)
  return toSvg(W, H, layers)
}

/**
 * Social poster scene, 540×300 (drawn at 2× on a 1080-wide poster): the whole city across the width,
 * the Seine below with a bridge and the tower reflected in the water.
 */
export function poster() {
  const W = 540, H = 300, Q = 232 // quay top
  const { layers, put } = scene()
  // back: roofs all along, Montmartre and Sacré-Cœur, Notre-Dame, Invalides
  let x = -6, i = 0
  while (x < W) {
    const w = 24 + ((i * 37) % 17)
    put(haussmann(w, 2 + (i % 2), { windows: false, seed: 100 + i, roofH: 6, floorH: 7.5 }), 'back', x, Q)
    x += w
    i++
  }
  put(hill(), 'back', 104, Q, 1.1)
  put(sacreCoeur(), 'back', 104, Q - 53, 1.1)
  put(notreDame(), 'back', 492, Q, 1.18)
  // front: Arc de Triomphe, rows, the Panthéon standing free in the centre, rows, Eiffel Tower, rows
  put(arcDeTriomphe(), 'front', 10, Q, 1.12)
  x = 76
  ;[[34, 5, { cupola: 'left' }], [38, 6, {}]].forEach(([w, fl, o], j) => {
    put(haussmann(w, fl, { seed: 120 + j, ...o }), 'front', x, Q)
    x += w
  })
  const PX = 230, PK = 1.42
  put(pantheon(), 'front', PX, Q, PK)
  ;[[30, 5, { cupola: 'left' }], [26, 6, {}]].reduce((xx, [w, fl, o], j) => {
    put(haussmann(w, fl, { seed: 130 + j, ...o }), 'front', xx, Q)
    return xx + w
  }, 300)
  ;[[32, 5, { cupola: 'left' }], [36, 6, {}], [30, 5, { roofH: 7 }]].reduce((xx, [w, fl, o], j) => {
    put(haussmann(w, fl, { seed: 140 + j, ...o }), 'front', xx, Q)
    return xx + w
  }, 444)
  put(eiffel(226), 'front', 398, Q)
  // quay, river, bridge, reflections
  layers.front.push(`<path d="M0 ${Q}h${W}v6h${-W}Z"/>`)
  layers.light.push(`<path d="M0 ${Q + 1.2}h${W}v0.6h${-W}Z"/>`)
  layers.water.push(`<rect x="0" y="${Q + 6}" width="${W}" height="${H - Q - 6}" fill="${TONES.water}"/>`)
  const br = pontAlexandre(142, 24) // pylons stand just clear of the Panthéon on either side
  const bx = PX - br.width / 2
  put(br, 'front', bx, Q + 2)
  // the tower and the bridge mirrored in the water, faint
  const t = eiffel(226)
  layers.ripples.push(
    `<clipPath id="river"><rect x="0" y="${Q + 6}" width="${W}" height="${H - Q - 6}"/></clipPath>` +
      `<g clip-path="url(#river)" opacity="0.16" fill="${TONES.front}">` +
      `<g transform="translate(398 ${Q + 6}) scale(1 -0.62)"><path fill-rule="evenodd" d="${t.evenodd}"/></g>` +
      `<g transform="translate(${f(bx)} ${2 * (Q + 2 + 24) - (Q + 2)}) scale(1 -1)"><path fill-rule="evenodd" d="${br.evenodd}"/></g>` +
      `</g>`,
  )
  let rip = ''
  for (let r = 0; r < 46; r++) {
    const rx = (r * 47 + ((r * r * 13) % 29)) % W, ry = Q + 11 + ((r * 37) % 53), rw = 8 + ((r * 11) % 18)
    rip += `M${rx} ${f(ry)}h${rw}`
  }
  layers.ripples.push(`<path d="${rip}" stroke="${TONES.front}" stroke-width="0.8" stroke-linecap="round" opacity="0.35" fill="none"/>`)
  return toSvg(W, H, layers)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(join(here, '..', 'paris-skyline.svg'), skyline())
  writeFileSync(join(here, '..', 'paris-banner.svg'), banner())
  writeFileSync(join(here, '..', 'paris-poster.svg'), poster())
  console.log('Wrote cfp/paris-skyline.svg, cfp/paris-banner.svg and cfp/paris-poster.svg')
}
