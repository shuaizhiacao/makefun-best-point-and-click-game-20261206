// Three usable hotspots plus Nilo and the replay plate.
// Brass corner brackets and a dark verb plate — never a giant yellow circle.

/** @typedef {{ id: string, x: number, y: number, w: number, h: number, verb: string, plate: string }} Hotspot */

/**
 * Hotspots in view space. Verb plates stay visible so a still reads as usable.
 * @param {object} state
 * @returns {Hotspot[]}
 */
export function placeHotspots(state) {
  const signalVerb = state.flags.fuseIn ? 'PULL' : 'USE';
  const signalPlate = state.flags.fuseIn ? 'PULL signal lever' : 'USE fuse slot';
  /** @type {Hotspot[]} */
  const spots = [
    { id: 'stamp', x: 332, y: 254, w: 166, h: 150, verb: 'USE', plate: 'USE stamp press' },
    { id: 'drawer', x: 740, y: 284, w: 172, h: 188, verb: 'OPEN', plate: 'OPEN lost drawer' },
    { id: 'signal', x: 46, y: 104, w: 124, h: 210, verb: signalVerb, plate: signalPlate },
    { id: 'nilo', x: 1008, y: 274, w: 140, h: 200, verb: 'TALK', plate: 'TALK to Nilo' },
  ];
  if (state.flags.settled) {
    spots.push({ id: 'replay', x: 470, y: 500, w: 340, h: 40, verb: 'USE', plate: 'Replay' });
  }
  return spots;
}

/**
 * Brass corners and a dark verb plate. Drawn after the scene so they sit on the art.
 * @param {CanvasRenderingContext2D} ctx
 * @param {Hotspot} spot
 * @param {boolean} hot
 */
/** Plates sit in a row on the counter lip so they never cover the lamp, faces, or glass disk. */
const PLATE_ROW = {
  stamp: { x: 292, y: 456 },
  drawer: { x: 520, y: 456 },
  signal: { x: 748, y: 456 },
};

export function drawHotspot(ctx, spot, hot) {
  const { x, y, w, h } = spot;
  ctx.save();
  const brass = hot ? '#ffd27a' : '#c8923a';
  ctx.strokeStyle = brass;
  ctx.lineWidth = hot ? 3.5 : 2.5;
  const arm = 18;
  corner(ctx, x, y, arm, arm);
  corner(ctx, x + w, y, -arm, arm);
  corner(ctx, x, y + h, arm, -arm);
  corner(ctx, x + w, y + h, -arm, -arm);

  const anchor = PLATE_ROW[spot.id];
  if (anchor) drawPlate(ctx, spot.verb, anchor.x, anchor.y, brass, hot);
  ctx.restore();
}

function drawPlate(ctx, label, x, y, brass, hot) {
  ctx.font = '700 16px Georgia, serif';
  const tw = ctx.measureText(label).width;
  const pw = Math.max(72, tw + 22);
  const ph = 26;
  round(ctx, x, y, pw, ph, 3);
  ctx.fillStyle = hot ? '#2a2118' : '#1c1612';
  ctx.fill();
  ctx.strokeStyle = brass;
  ctx.lineWidth = hot ? 2.5 : 1.5;
  ctx.stroke();
  ctx.fillStyle = '#f4e6cc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + pw / 2, y + ph / 2 + 1);
}

function corner(ctx, x, y, dx, dy) {
  ctx.beginPath();
  ctx.moveTo(x, y + dy);
  ctx.lineTo(x, y);
  ctx.lineTo(x + dx, y);
  ctx.stroke();
}

function round(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function hitSpot(spots, x, y) {
  for (let i = spots.length - 1; i >= 0; i -= 1) {
    const s = spots[i];
    if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return s;
  }
  return null;
}
