// Mouse and keyboard. Coordinates are mapped from the displayed canvas back to 1280×720.

export function createInput(canvas) {
  const pointer = { x: 640, y: 360, inside: false };
  /** @type {{ x: number, y: number, button: number }[]} */
  const clicks = [];
  /** @type {string[]} */
  const keys = [];

  function toView(event) {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((event.clientY - rect.top) / rect.height) * canvas.height;
    return { x, y };
  }

  function onMove(event) {
    const p = toView(event);
    pointer.x = p.x;
    pointer.y = p.y;
    pointer.inside = true;
  }

  function onLeave() {
    pointer.inside = false;
  }

  function onDown(event) {
    const p = toView(event);
    pointer.x = p.x;
    pointer.y = p.y;
    pointer.inside = true;
    clicks.push({ x: p.x, y: p.y, button: event.button });
  }

  function onKey(event) {
    const key = event.key.toLowerCase();
    if (key === ' ' || key === 'enter' || key === 'escape' || key === 'r' || key === 'i') {
      event.preventDefault();
    }
    keys.push(key);
  }

  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('pointerdown', onDown);
  window.addEventListener('keydown', onKey);

  return {
    pointer,
    takeClicks() {
      return clicks.splice(0, clicks.length);
    },
    takeKeys() {
      return keys.splice(0, keys.length);
    },
  };
}
