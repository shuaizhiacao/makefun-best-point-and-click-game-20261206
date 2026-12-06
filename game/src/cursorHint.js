// Hover verb beside the cursor. Instant: the phrase is the hotspot plate, not a delay.

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} x
 * @param {number} y
 * @param {string | null} phrase
 * @param {boolean} hideCursor when a screenshot should not show a stray pointer
 */
export function cursorHint(ctx, x, y, phrase, hideCursor) {
  if (hideCursor && !phrase) return;
  ctx.save();
  if (!hideCursor) {
    ctx.strokeStyle = '#f4e6cc';
    ctx.fillStyle = '#1c1612';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 12, y + 18);
    ctx.lineTo(x + 5, y + 16);
    ctx.lineTo(x, y + 24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  if (phrase) {
    ctx.font = '700 18px Georgia, serif';
    const tw = ctx.measureText(phrase).width;
    let px = x + 18;
    let py = y - 8;
    if (px + tw + 16 > 1260) px = x - tw - 28;
    if (py < 8) py = y + 28;
    round(ctx, px, py, tw + 16, 28, 4);
    ctx.fillStyle = 'rgba(18, 12, 8, 0.94)';
    ctx.fill();
    ctx.strokeStyle = '#f0b45a';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#fff6e4';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(phrase, px + 8, py + 15);
  }
  ctx.restore();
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
