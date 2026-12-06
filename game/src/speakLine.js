// Dialogue strip. One complete line, always fully drawn — no typewriter wait.

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {string} speaker
 * @param {string} line
 */
export function speakLine(ctx, speaker, line) {
  const x = 36;
  const y = 548;
  const w = 1208;
  const h = 78;
  ctx.save();
  round(ctx, x, y, w, h, 10);
  ctx.fillStyle = 'rgba(16, 12, 10, 0.88)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#c8923a';
  ctx.stroke();

  ctx.font = '700 15px Georgia, "Times New Roman", serif';
  ctx.fillStyle = '#f0b45a';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(speaker.toUpperCase(), x + 16, y + 10);

  ctx.font = '600 20px Georgia, "Times New Roman", serif';
  ctx.fillStyle = '#f7efe2';
  wrap(ctx, line, x + 16, y + 32, w - 32, 24);
  ctx.restore();
}

function wrap(ctx, text, x, y, max, lineH) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (let i = 0; i < words.length; i += 1) {
    const trial = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(trial).width > max && line) {
      ctx.fillText(line, x, yy);
      line = words[i];
      yy += lineH;
    } else {
      line = trial;
    }
  }
  if (line) ctx.fillText(line, x, yy);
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
