// Reachable stills for ?shot=cover|stamped|memory|signal&seed=N.
// Each state is one a player can stand in. Hover is a cursor phrase, not a fake overlay.

import { rememberLine } from './rememberNpc.js';
import { startItems, useItemOn } from './useItemOn.js';

/**
 * Mutate a fresh state into a named reachable still. Returns hover target id.
 * @param {object} state
 * @param {string} name
 */
export function stageShot(state, name) {
  state.items = startItems();
  state.line = rememberLine(state.flags, null);
  state.speaker = 'NILO';
  state.hoverId = 'drawer';

  if (name === 'stamped') {
    useItemOn(state, 'drawer', null);
    state.selectedId = 'blank';
    useItemOn(state, 'stamp', 'blank');
    state.selectedId = 'stamped';
    state.speaker = 'KEI';
    state.line = 'The press comes down. Serrated ink rings the notch: STAMPED CHIT.';
    state.hoverId = 'stamp';
    return;
  }

  if (name === 'memory') {
    useItemOn(state, 'drawer', null);
    state.selectedId = 'blank';
    useItemOn(state, 'stamp', 'blank');
    state.selectedId = 'stamped';
    useItemOn(state, 'nilo', 'stamped');
    state.selectedId = null;
    state.speaker = 'NILO';
    state.line = rememberLine(state.flags, null);
    state.hoverId = 'nilo';
    return;
  }

  if (name === 'signal') {
    useItemOn(state, 'drawer', null);
    state.selectedId = 'blank';
    useItemOn(state, 'stamp', 'blank');
    state.selectedId = 'stamped';
    useItemOn(state, 'nilo', 'stamped');
    state.selectedId = 'fuse';
    useItemOn(state, 'signal', 'fuse');
    state.selectedId = null;
    useItemOn(state, 'signal', null);
    state.speaker = 'NILO';
    state.line = rememberLine(state.flags, null);
    state.hoverId = 'signal';
    return;
  }

  // cover — opening, both starting items, rule line, hover on the drawer.
  state.speaker = 'NILO';
  state.line = rememberLine(state.flags, null);
  state.hoverId = 'drawer';
}
