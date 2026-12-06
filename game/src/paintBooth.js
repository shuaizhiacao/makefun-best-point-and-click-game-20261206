// Painted rainy coastal rail booth. Warm lamp is the focal point.
// Motifs: stamp serration, ticket notch, signal glass disk. Cut-paper gouache, no photo assets.

import { PAL } from './config.js';

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {object} state
 */
export function paintBooth(ctx, state) {
  const { w, h } = { w: 1280, h: 720 };
  sky(ctx, w, h);
  seaAndPiers(ctx);
  rainStreaks(ctx, state.tick);
  boothShell(ctx);
  interior(ctx, state);
  kei(ctx, state);
  nilo(ctx, state);
  stampPress(ctx, state);
  lostDrawer(ctx, state);
  signalAssembly(ctx, state);
  vignette(ctx, w, h);
}

function sky(ctx, w, h) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#0b1624');
  g.addColorStop(0.45, '#14324c');
  g.addColorStop(1, '#1a3a42');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Distant headland, not a lighthouse.
  ctx.fillStyle = '#102033';
  ctx.beginPath();
  ctx.moveTo(0, 250);
  ctx.quadraticCurveTo(180, 170, 360, 230);
  ctx.lineTo(360, 320);
  ctx.lineTo(0, 340);
  ctx.fill();

  ctx.fillStyle = '#0d1c2c';
  ctx.beginPath();
  ctx.moveTo(980, 280);
  ctx.quadraticCurveTo(1120, 190, 1280, 240);
  ctx.lineTo(1280, 360);
  ctx.lineTo(980, 340);
  ctx.fill();
}

function seaAndPiers(ctx) {
  const sea = ctx.createLinearGradient(0, 280, 0, 400);
  sea.addColorStop(0, '#1a5870');
  sea.addColorStop(1, '#0e3344');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 286, 1280, 120);
  ctx.fillStyle = 'rgba(214, 232, 240, 0.18)';
  for (let i = 0; i < 9; i += 1) ctx.fillRect(20 + i * 150, 318 + (i % 3) * 8, 80, 3);

  // Platform deck in front of the booth, with a painted edge.
  ctx.fillStyle = '#3a4044';
  ctx.fillRect(0, 492, 1280, 28);
  ctx.fillStyle = '#f0b45a';
  ctx.fillRect(0, 492, 1280, 4);
  ctx.fillStyle = '#c8cdd0';
  ctx.fillRect(0, 508, 1280, 3);
  ctx.fillRect(0, 516, 1280, 3);
  ctx.fillStyle = '#4a382c';
  for (let i = 0; i < 5; i += 1) ctx.fillRect(12 + i * 30, 506, 16, 12);

  // A low coastal shelter, not a tower.
  ctx.fillStyle = '#1a2834';
  ctx.beginPath();
  ctx.moveTo(20, 230);
  ctx.lineTo(200, 176);
  ctx.lineTo(220, 196);
  ctx.lineTo(48, 248);
  ctx.fill();
  ctx.fillStyle = '#243646';
  ctx.fillRect(56, 240, 12, 70);
  ctx.fillRect(176, 210, 12, 90);
}

function rainStreaks(ctx, tick) {
  ctx.save();
  ctx.strokeStyle = 'rgba(180, 210, 230, 0.28)';
  ctx.lineWidth = 1.2;
  const shift = (tick * 7) % 40;
  for (let i = 0; i < 70; i += 1) {
    const x = (i * 37 + shift) % 1280;
    const y = (i * 53 + shift * 3) % 520;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 8, y + 18);
    ctx.stroke();
  }
  ctx.restore();
}

function boothShell(ctx) {
  // Booth body, slightly right of centre so the lamp sits on the golden third.
  ctx.fillStyle = '#3e2a22';
  ctx.fillRect(250, 150, 780, 360);
  // Roof with a shallow pitch and a rain lip.
  ctx.fillStyle = '#2a1c16';
  ctx.beginPath();
  ctx.moveTo(220, 168);
  ctx.lineTo(640, 108);
  ctx.lineTo(1060, 168);
  ctx.lineTo(1020, 188);
  ctx.lineTo(640, 136);
  ctx.lineTo(260, 188);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6b3d28';
  ctx.fillRect(250, 168, 780, 16);

  // Side posts.
  ctx.fillStyle = '#4a3024';
  ctx.fillRect(250, 168, 28, 342);
  ctx.fillRect(1002, 168, 28, 342);
  // Counter ledge — tall enough for the three verb plates.
  ctx.fillStyle = '#5c3a28';
  ctx.fillRect(270, 424, 740, 70);
  ctx.fillStyle = '#7a5236';
  ctx.fillRect(270, 424, 740, 8);
  ctx.fillStyle = '#3d2216';
  ctx.fillRect(270, 484, 740, 10);

  // Window frame — the warm rectangle is the focal point. No mullion: it ate the props.
  ctx.fillStyle = '#1a120e';
  ctx.fillRect(310, 188, 620, 228);
  ctx.strokeStyle = '#c8923a';
  ctx.lineWidth = 6;
  ctx.strokeRect(310, 188, 620, 228);
}

function interior(ctx, state) {
  // Warm wash behind the glass — the focal pool.
  const g = ctx.createRadialGradient(470, 280, 20, 560, 310, 300);
  g.addColorStop(0, '#ffe0a4');
  g.addColorStop(0.4, '#e39a4a');
  g.addColorStop(1, '#5c301c');
  ctx.fillStyle = g;
  ctx.fillRect(316, 194, 608, 216);

  // Back wall planks so the window is not one flat fill.
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#3a2014';
  for (let i = 0; i < 9; i += 1) ctx.fillRect(324 + i * 68, 194, 4, 216);
  ctx.restore();

  lamp(ctx, 560, 210, state.tick);

  ctx.fillStyle = '#5c3424';
  ctx.fillRect(800, 250, 90, 8);
  ctx.fillStyle = '#8d4a32';
  ctx.fillRect(808, 200, 14, 50);
  ctx.fillStyle = '#efe2c4';
  ctx.fillRect(826, 212, 12, 38);
  ctx.fillStyle = '#6a3030';
  ctx.fillRect(842, 204, 12, 46);

  // Window reflections, cool rain on warm glass.
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.strokeStyle = '#d7e8f4';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath();
    ctx.moveTo(360 + i * 70, 210);
    ctx.lineTo(340 + i * 70, 400);
    ctx.stroke();
  }
  ctx.restore();
}

function lamp(ctx, x, y, tick) {
  const flicker = 1 + Math.sin(tick * 0.15) * 0.03;
  ctx.save();
  ctx.fillStyle = '#3a2418';
  ctx.fillRect(x + 16, y + 36, 6, 48);
  ctx.fillStyle = '#c8923a';
  ctx.beginPath();
  ctx.moveTo(x, y + 36);
  ctx.lineTo(x + 38, y + 36);
  ctx.lineTo(x + 30, y + 8);
  ctx.lineTo(x + 8, y + 8);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 0.35 * flicker;
  ctx.fillStyle = '#ffe1a8';
  ctx.beginPath();
  ctx.ellipse(x + 19, y + 48, 70, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function kei(ctx, state) {
  // Clerk behind the counter, cap brim and shoulder line. Arm reaches when the stamp is down.
  const lean = state.flags.stampDown ? 14 : 0;
  ctx.save();
  ctx.translate(548 + lean, 292);
  ctx.fillStyle = '#161210';
  // Coat.
  ctx.beginPath();
  ctx.moveTo(-36, 70);
  ctx.lineTo(-8, 48);
  ctx.lineTo(36, 52);
  ctx.lineTo(52, 128);
  ctx.lineTo(-48, 132);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, 62, 46, 16, -0.15, 0, Math.PI * 2);
  ctx.fill();
  // Head.
  ctx.beginPath();
  ctx.ellipse(2, 18, 22, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  // Cap crown and brim — the silhouette cue at thumbnail size.
  ctx.fillStyle = '#0e0c0a';
  ctx.beginPath();
  ctx.ellipse(2, -6, 24, 12, 0, Math.PI, 0, true);
  ctx.fill();
  ctx.fillRect(-22, -8, 48, 10);
  ctx.beginPath();
  ctx.ellipse(18, 2, 30, 7, 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e0a050';
  ctx.fillRect(-8, 42, 16, 4);
  ctx.restore();

  if (state.flags.stampDown) {
    ctx.fillStyle = '#161210';
    ctx.beginPath();
    ctx.moveTo(560, 360);
    ctx.quadraticCurveTo(500, 348, 430, 356);
    ctx.lineTo(428, 370);
    ctx.quadraticCurveTo(500, 362, 556, 376);
    ctx.fill();
  }
}

function nilo(ctx, state) {
  // Passenger at the open side of the booth, coat and bag, facing the window.
  const step = state.flags.settled ? -26 : 0;
  ctx.save();
  ctx.translate(step, 0);
  ctx.fillStyle = '#101820';
  // Coat.
  ctx.beginPath();
  ctx.moveTo(1040, 330);
  ctx.lineTo(1108, 318);
  ctx.lineTo(1136, 470);
  ctx.lineTo(1024, 478);
  ctx.closePath();
  ctx.fill();
  // Bag — a ticket-notch shaped flap.
  ctx.fillStyle = '#243040';
  ctx.fillRect(1008, 390, 28, 36);
  ctx.fillStyle = '#c8923a';
  ctx.beginPath();
  ctx.moveTo(1008, 408);
  ctx.lineTo(1016, 414);
  ctx.lineTo(1008, 420);
  ctx.fill();
  // Head.
  ctx.fillStyle = '#141c24';
  ctx.beginPath();
  ctx.ellipse(1078, 300, 18, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  // Hair mass, short, so the head reads at thumbnail size.
  ctx.beginPath();
  ctx.ellipse(1074, 288, 18, 12, -0.3, Math.PI, 0);
  ctx.fill();
  // Collar.
  ctx.fillStyle = '#f0b45a';
  ctx.fillRect(1068, 322, 14, 4);
  ctx.restore();

  if (state.flags.settled) {
    // A small step toward the platform, still in frame.
    ctx.fillStyle = 'rgba(240, 180, 90, 0.85)';
    ctx.font = '700 14px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('boarding', 1050, 292);
  }
}

function stampPress(ctx, state) {
  const down = state.flags.stampDown;
  const x = 340;
  const baseY = 360;
  ctx.save();
  ctx.fillStyle = '#4a2c1c';
  ctx.fillRect(x, baseY, 150, 42);
  ctx.fillStyle = '#a06a3c';
  ctx.fillRect(x + 8, baseY + 6, 134, 12);
  ctx.fillStyle = '#e0b15a';
  ctx.fillRect(x + 14, baseY - 78, 8, 78);
  ctx.fillRect(x + 128, baseY - 78, 8, 78);
  const hy = down ? baseY - 22 : baseY - 96;
  ctx.fillStyle = '#14110e';
  roundRect(ctx, x + 28, hy, 94, 22, 5);
  ctx.fill();
  ctx.fillStyle = '#c8923a';
  ctx.fillRect(x + 68, hy + 20, 16, down ? 8 : 62);
  ctx.fillStyle = down ? '#b02838' : '#6a5428';
  ctx.beginPath();
  ctx.arc(x + 76, down ? baseY + 2 : hy + 88, down ? 22 : 10, 0, Math.PI * 2);
  ctx.fill();
  if (down) {
    ctx.strokeStyle = '#ffe0b0';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i < 14; i += 1) {
      const a = (i / 14) * Math.PI * 2;
      ctx.moveTo(x + 76 + Math.cos(a) * 14, baseY + 2 + Math.sin(a) * 14);
      ctx.lineTo(x + 76 + Math.cos(a) * 26, baseY + 2 + Math.sin(a) * 26);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function lostDrawer(ctx, state) {
  const open = state.flags.drawerOpen;
  const x = 748;
  const y = 292;
  ctx.save();
  // Cabinet frame, always in the window.
  ctx.fillStyle = '#3a241c';
  ctx.fillRect(x, y, 156, 108);
  ctx.strokeStyle = '#c8923a';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, 156, 108);
  if (open) {
    // Dark mouth where the front used to be.
    ctx.fillStyle = '#070504';
    ctx.fillRect(x + 10, y + 10, 136, 88);
    ctx.strokeStyle = '#f4e6cc';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(x + 52, y + 32, 52, 34);
    ctx.setLineDash([]);
    // Front dropped onto the counter — the open state at thumbnail size.
    ctx.fillStyle = '#e6c48a';
    ctx.fillRect(x + 8, y + 116, 140, 52);
    ctx.fillStyle = '#5c3e28';
    ctx.fillRect(x + 14, y + 122, 128, 8);
    ctx.fillStyle = '#1a120c';
    ctx.fillRect(x + 58, y + 138, 40, 10);
  } else {
    ctx.fillStyle = '#c4a06a';
    ctx.fillRect(x + 10, y + 10, 136, 88);
    ctx.fillStyle = '#5c3e28';
    ctx.fillRect(x + 16, y + 16, 124, 8);
    ctx.fillStyle = '#f0b45a';
    ctx.fillRect(x + 58, y + 48, 40, 12);
  }
  ctx.restore();
}

function signalAssembly(ctx, state) {
  const green = state.flags.lampGreen;
  const pulled = state.flags.leverPulled;
  const cx = 108;
  const cy = 168;
  ctx.save();
  ctx.fillStyle = '#1a222a';
  ctx.fillRect(cx - 10, cy + 40, 20, 280);
  ctx.fillStyle = '#2c3844';
  ctx.fillRect(cx - 48, cy + 28, 96, 18);

  ctx.fillStyle = '#0c1014';
  ctx.beginPath();
  ctx.arc(cx, cy, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#c8923a';
  ctx.stroke();

  const glow = green ? '#3dbe6a' : '#e24b4b';
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, 36, 0, Math.PI * 2);
  ctx.fill();
  // Glass highlight so the disk reads as glass, not a flat dot.
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.beginPath();
  ctx.ellipse(cx - 10, cy - 10, 10, 6, -0.5, 0, Math.PI * 2);
  ctx.fill();

  if (green) {
    const beam = ctx.createLinearGradient(cx + 30, cy, 560, cy + 40);
    beam.addColorStop(0, 'rgba(90, 230, 130, 0.7)');
    beam.addColorStop(1, 'rgba(90, 230, 130, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(cx + 28, cy - 16);
    ctx.lineTo(560, cy + 10);
    ctx.lineTo(540, cy + 78);
    ctx.lineTo(cx + 28, cy + 18);
    ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(214, 69, 69, 0.18)';
    ctx.beginPath();
    ctx.arc(cx, cy, 58, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fuse slot under the disk.
  ctx.fillStyle = '#c8923a';
  ctx.fillRect(cx - 28, cy + 52, 56, 18);
  ctx.fillStyle = state.flags.fuseIn ? '#3dbe6a' : '#0c0a08';
  ctx.fillRect(cx - 16, cy + 56, 32, 10);
  if (!state.flags.fuseIn) {
    ctx.strokeStyle = '#efe2c4';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx - 16, cy + 56, 32, 10);
  }

  ctx.strokeStyle = '#e0b15a';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy + 78);
  if (pulled) ctx.lineTo(cx - 46, cy + 132);
  else ctx.lineTo(cx + 54, cy + 102);
  ctx.stroke();
  ctx.fillStyle = '#fff0c8';
  ctx.beginPath();
  ctx.arc(pulled ? cx - 46 : cx + 54, pulled ? cy + 132 : cy + 102, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function vignette(ctx, w, h) {
  const g = ctx.createRadialGradient(w / 2, h / 2, 280, w / 2, h / 2, 760);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(4, 8, 14, 0.45)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}
