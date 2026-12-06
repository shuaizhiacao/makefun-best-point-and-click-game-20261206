// Boot Transfer Window. One booth, mouse and keyboard, no network.
// ?shot=cover|stamped|memory|signal&seed=N paints a reachable still and sets window.__shotReady.

import { createFlags } from './advanceFlag.js';
import { PAL } from './config.js';
import { cursorHint } from './cursorHint.js';
import { drawInventory, inventorySlots } from './drawInventory.js';
import { createInput } from './input.js';
import { paintBooth } from './paintBooth.js';
import { drawHotspot, hitSpot, placeHotspots } from './placeHotspots.js';
import { rememberLine } from './rememberNpc.js';
import { stageShot } from './shots.js';
import { speakLine } from './speakLine.js';
import { findItem, startItems, useItemOn } from './useItemOn.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');

function createState() {
  return {
    flags: createFlags(),
    items: startItems(),
    selectedId: null,
    speaker: 'NILO',
    line: rememberLine(createFlags(), null),
    hoverId: null,
    tick: 0,
    pointer: { x: 400, y: 400, inside: false },
    shot: Boolean(shot),
  };
}

const state = createState();

function reset() {
  const next = createState();
  state.flags = next.flags;
  state.items = next.items;
  state.selectedId = null;
  state.speaker = 'NILO';
  state.line = rememberLine(state.flags, null);
  state.hoverId = null;
  announce(state.line);
}

function announce(text) {
  status.textContent = text;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  paintBooth(ctx, state);
  const spots = placeHotspots(state);
  for (const spot of spots) {
    if (spot.id === 'replay') continue;
    drawHotspot(ctx, spot, state.hoverId === spot.id);
  }
  if (state.flags.settled) drawSettle(ctx, spots);

  const held = state.selectedId ? findItem(state.items, state.selectedId) : null;
  const speaker = state.speaker;
  speakLine(ctx, speaker, state.line);

  const slots = inventorySlots(state.items.length);
  let hoverSlot = -1;
  if (state.pointer.inside) {
    hoverSlot = slots.findIndex(
      (s) => state.pointer.x >= s.x && state.pointer.x <= s.x + s.w && state.pointer.y >= s.y && state.pointer.y <= s.y + s.h,
    );
  }
  drawInventory(ctx, state.items, state.selectedId, hoverSlot);

  const spot = state.pointer.inside ? hitSpot(spots, state.pointer.x, state.pointer.y) : null;
  let phrase = null;
  if (spot) phrase = hintFor(spot, held);
  else if (hoverSlot >= 0) phrase = `LOOK ${state.items[hoverSlot].label.toLowerCase()}`;
  const hide = state.shot && state.hoverId;
  cursorHint(ctx, state.pointer.x, state.pointer.y, phrase, hide);

  ctx.fillStyle = PAL.mist;
  ctx.font = '700 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('TRANSFER WINDOW', 40, 28);
  ctx.font = '600 13px Georgia, serif';
  ctx.fillStyle = '#d7e4ee';
  ctx.fillText('night rain  ·  coastal transfer  ·  Platform 3', 210, 28);
}

function hintFor(spot, held) {
  if (spot.id === 'stamp' && held && held.id === 'blank') return 'USE blank chit on stamp';
  if (spot.id === 'stamp' && held && held.id === 'stamped') return 'USE stamped chit on stamp';
  if (spot.id === 'signal' && held && held.id === 'fuse') return 'USE fuse on signal slot';
  if (spot.id === 'nilo' && held && held.id === 'stamped') return 'GIVE stamped chit to Nilo';
  if (spot.id === 'nilo' && held) return `GIVE ${held.label.toLowerCase()} to Nilo`;
  return spot.plate;
}

function drawSettle(ctx, spots) {
  const spot = spots.find((s) => s.id === 'replay');
  if (!spot) return;
  const hot = state.hoverId === 'replay';
  ctx.save();
  round(ctx, spot.x, spot.y, spot.w, spot.h, 8);
  ctx.fillStyle = 'rgba(12, 36, 24, 0.96)';
  ctx.fill();
  ctx.strokeStyle = hot ? '#ffd27a' : '#3dbe6a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#e8ffe8';
  ctx.font = '700 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Platform 3 open  ·  Replay', spot.x + spot.w / 2, spot.y + spot.h / 2 + 1);
  ctx.restore();
}

function pointerVerb(x, y) {
  const slots = inventorySlots(state.items.length);
  const slot = slots.findIndex((s) => x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h);
  if (slot >= 0) {
    const id = state.items[slot].id;
    state.selectedId = state.selectedId === id ? null : id;
    state.speaker = 'KEI';
    state.line = lookItem(id);
    announce(state.line);
    return;
  }
  const spots = placeHotspots(state);
  const spot = hitSpot(spots, x, y);
  if (!spot) return;
  if (spot.id === 'replay') {
    reset();
    return;
  }
  const held = state.selectedId;
  const reply = useItemOn(state, spot.id, held);
  applyReply(spot.id, held, reply);
  if (held && !findItem(state.items, held)) state.selectedId = null;
}

/** Kei narrates the booth. Nilo speaks when the player talks or hands something over. */
function applyReply(spotId, held, reply) {
  const gaveChit = spotId === 'nilo' && held === 'stamped' && state.flags.chitGiven;
  if (gaveChit) {
    state.speaker = 'NILO';
    state.line = rememberLine(state.flags, null);
  } else if (spotId === 'nilo') {
    state.speaker = 'NILO';
    state.line = held ? reply : rememberLine(state.flags, null);
  } else {
    state.speaker = 'KEI';
    state.line = reply;
  }
  announce(`${state.speaker}: ${state.line}`);
}

function lookItem(id) {
  if (id === 'timetable') return 'P3 late boarding: stamped transfer chit and a green signal. No other gate.';
  if (id === 'fuse') return 'A glass-disk fuse. It fits the brass slot under the platform lamp.';
  if (id === 'blank') return 'A blank transfer chit. The notch is cut. It still needs the serrated stamp.';
  if (id === 'stamped') return 'Stamped chit. Serrated ink over the notch. Nilo can take this to Platform 3.';
  return 'You turn it over. Rain beads on the paper.';
}

function hoverAt(x, y) {
  const spots = placeHotspots(state);
  const spot = hitSpot(spots, x, y);
  state.hoverId = spot ? spot.id : null;
}

function frame() {
  state.tick += 1;
  draw();
  requestAnimationFrame(frame);
}

function runShot(name) {
  stageShot(state, name);
  const spots = placeHotspots(state);
  const spot = spots.find((s) => s.id === state.hoverId) || spots[0];
  state.pointer.x = spot.x + Math.min(spot.w - 8, spot.w * 0.55);
  state.pointer.y = spot.y + 36;
  state.pointer.inside = true;
  state.hoverId = spot.id;
  announce(`${state.speaker}: ${state.line}`);
  let painted = 0;
  function paint() {
    state.tick += 1;
    draw();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas);
  announce(state.line);
  function loop() {
    state.tick += 1;
    const keys = input.takeKeys();
    for (const key of keys) {
      if (key === 'escape') state.selectedId = null;
      if (key === 'r') reset();
      if (key === '1' || key === '2' || key === '3' || key === '4') {
        const index = Number(key) - 1;
        if (state.items[index]) state.selectedId = state.items[index].id;
      }
      if (key === 'e' || key === 'enter' || key === ' ') {
        pointerVerb(input.pointer.x, input.pointer.y);
      }
    }
    for (const click of input.takeClicks()) {
      pointerVerb(click.x, click.y);
    }
    state.pointer.x = input.pointer.x;
    state.pointer.y = input.pointer.y;
    state.pointer.inside = input.pointer.inside;
    if (input.pointer.inside) hoverAt(input.pointer.x, input.pointer.y);
    else state.hoverId = null;
    draw();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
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

if (shot) runShot(shot);
else runGame();
