// Bottom inventory strip. Icons carry the item story: notch, serration, glass disk.

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {{ id: string, label: string }[]} items
 * @param {string | null} selectedId
 * @param {number} hoverIndex
 */
export function drawInventory(ctx, items, selectedId, hoverIndex) {
  const x = 36;
  const y = 638;
  const w = 1208;
  const h = 68;
  ctx.save();
  round(ctx, x, y, w, h, 8);
  ctx.fillStyle = 'rgba(12, 14, 18, 0.92)';
  ctx.fill();
  ctx.strokeStyle = '#6a5330';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.font = '700 12px Georgia, serif';
  ctx.fillStyle = '#c8923a';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY', x + 14, y + h / 2);

  const slot = 168;
  const start = x + 118;
  for (let i = 0; i < items.length; i += 1) {
    const sx = start + i * (slot + 10);
    const on = items[i].id === selectedId;
    const hot = i === hoverIndex;
    round(ctx, sx, y + 8, slot, h - 16, 6);
    ctx.fillStyle = on ? '#3a2a16' : hot ? '#2a241c' : '#1a1612';
    ctx.fill();
    ctx.strokeStyle = on ? '#f0b45a' : '#8a6a38';
    ctx.lineWidth = on ? 2.5 : 1.5;
    ctx.stroke();
    drawIcon(ctx, items[i].id, sx + 18, y + 18);
    ctx.font = '700 15px Georgia, serif';
    ctx.fillStyle = '#f4e6cc';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(items[i].label, sx + 52, y + h / 2);
  }

  if (items.length === 0) {
    ctx.font = '600 15px Georgia, serif';
    ctx.fillStyle = '#8a7a66';
    ctx.fillText('Empty — the drawer still holds the blank.', start, y + h / 2);
  }
  ctx.restore();
}

/** Slot rectangles in view space, matching drawInventory. */
export function inventorySlots(count) {
  const slots = [];
  const start = 36 + 118;
  const y = 638 + 8;
  for (let i = 0; i < count; i += 1) {
    slots.push({ x: start + i * 178, y, w: 168, h: 52, index: i });
  }
  return slots;
}

function drawIcon(ctx, id, x, y) {
  ctx.save();
  if (id === 'timetable') {
    ctx.fillStyle = '#efe2c4';
    ctx.fillRect(x, y + 2, 26, 30);
    ctx.fillStyle = '#1a120c';
    ctx.fillRect(x + 4, y + 7, 18, 2);
    ctx.fillRect(x + 4, y + 12, 14, 2);
    ctx.fillRect(x + 4, y + 17, 16, 2);
    ctx.fillStyle = '#c43b3b';
    ctx.fillRect(x + 4, y + 23, 10, 5);
  } else if (id === 'fuse') {
    ctx.fillStyle = '#d8d2c4';
    ctx.fillRect(x + 4, y + 12, 18, 8);
    ctx.fillStyle = '#c8923a';
    ctx.beginPath();
    ctx.arc(x + 4, y + 16, 5, 0, Math.PI * 2);
    ctx.arc(x + 22, y + 16, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3dbe6a';
    ctx.fillRect(x + 9, y + 14, 8, 4);
  } else if (id === 'blank') {
    ticket(ctx, x, y, false);
  } else if (id === 'stamped') {
    ticket(ctx, x, y, true);
  }
  ctx.restore();
}

function ticket(ctx, x, y, stamped) {
  ctx.fillStyle = '#f6edd8';
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 2);
  ctx.lineTo(x + 28, y + 2);
  ctx.lineTo(x + 28, y + 34);
  ctx.lineTo(x + 20, y + 28);
  ctx.lineTo(x + 12, y + 34);
  ctx.lineTo(x + 2, y + 28);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#1a120c';
  ctx.lineWidth = 1;
  ctx.stroke();
  if (stamped) {
    ctx.strokeStyle = '#9a2030';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + 15, y + 15, 7, 0, Math.PI * 2);
    ctx.stroke();
    serration(ctx, x + 8, y + 15, 7);
  }
}

function serration(ctx, cx, cy, r) {
  ctx.strokeStyle = '#9a2030';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const a = (i / 10) * Math.PI * 2;
    ctx.moveTo(cx + Math.cos(a) * (r - 2), cy + Math.sin(a) * (r - 2));
    ctx.lineTo(cx + Math.cos(a) * (r + 1), cy + Math.sin(a) * (r + 1));
  }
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
