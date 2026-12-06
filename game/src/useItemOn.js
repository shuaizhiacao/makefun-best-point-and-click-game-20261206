// Verb resolutions. Each action returns a line Kei says, and mutates flags and inventory.

import { noteFirst } from './advanceFlag.js';
import { rememberLine } from './rememberNpc.js';

const ITEM = {
  timetable: { id: 'timetable', label: 'TIMETABLE' },
  fuse: { id: 'fuse', label: 'FUSE' },
  blank: { id: 'blank', label: 'BLANK CHIT' },
  stamped: { id: 'stamped', label: 'STAMPED CHIT' },
};

export function startItems() {
  return [{ ...ITEM.timetable }, { ...ITEM.fuse }];
}

export function findItem(items, id) {
  return items.find((it) => it.id === id) ?? null;
}

/**
 * Apply a click. `heldId` is the selected inventory item, or null for a bare verb.
 * @returns {string} Kei's reply, shown at once.
 */
export function useItemOn(state, spotId, heldId) {
  const { flags, items } = state;
  if (spotId === 'replay') {
    return 'The rain keeps. The window is open again.';
  }
  if (spotId === 'nilo') return talkNilo(state, heldId);
  if (spotId === 'drawer') return openDrawer(state, heldId);
  if (spotId === 'stamp') return useStamp(state, heldId);
  if (spotId === 'signal') return useSignal(state, heldId);
  return 'The rain answers. Nothing else does.';
}

function talkNilo(state, heldId) {
  const { flags, items } = state;
  if (heldId === 'stamped' && !flags.chitGiven) {
    take(items, 'stamped');
    flags.chitGiven = true;
    noteFirst(flags, 'chit');
    if (flags.lampGreen) flags.settled = true;
    return rememberLine(flags, null);
  }
  if (heldId === 'blank') {
    return 'Nilo shakes their head. A blank chit will not pass the gate.';
  }
  if (heldId === 'timetable') {
    flags.lookedTimetable = true;
    return 'Nilo reads it with you: P3 late boarding needs a stamp and a green signal.';
  }
  if (heldId === 'fuse') {
    return 'The fuse belongs in the signal slot, not in Nilo’s coat.';
  }
  return rememberLine(flags, findItem(items, heldId) || (heldId ? { id: heldId } : null));
}

function openDrawer(state, heldId) {
  const { flags, items } = state;
  if (heldId) return 'The drawer wants a hand, not an item. Click it bare.';
  if (!flags.drawerOpen) {
    flags.drawerOpen = true;
    if (!findItem(items, 'blank') && !findItem(items, 'stamped') && !flags.chitGiven) {
      items.push({ ...ITEM.blank });
    }
    return 'The lost drawer slides open. A blank chit sits in the cavity — yours now.';
  }
  return 'The drawer stays open. The blank chit is already in your strip.';
}

function useStamp(state, heldId) {
  const { flags, items } = state;
  if (heldId === 'blank') {
    take(items, 'blank');
    items.push({ ...ITEM.stamped });
    flags.stampDown = true;
    return 'The press comes down. Serrated ink rings the notch: STAMPED CHIT.';
  }
  if (heldId === 'stamped') {
    flags.stampDown = true;
    return 'Already stamped. The press sits down, ink still wet.';
  }
  if (heldId === 'timetable') {
    return 'The timetable is a rule, not a ticket. Stamp the blank chit.';
  }
  if (heldId === 'fuse') {
    return 'A fuse under the press would only crack. Use it on the signal slot.';
  }
  if (!flags.stampDown) {
    return 'The press is up. Select the blank chit, then use the stamp.';
  }
  return 'The press is down. The serration has already done its work.';
}

function useSignal(state, heldId) {
  const { flags } = state;
  if (!flags.fuseIn) {
    if (heldId === 'fuse') {
      take(state.items, 'fuse');
      flags.fuseIn = true;
      return 'The fuse seats in the brass slot. The disk has power. Pull the lever.';
    }
    if (heldId) return 'That does not fit the slot. The timetable named a fuse.';
    return 'The glass disk is dark. A fuse slot waits under the housing.';
  }
  if (!flags.leverPulled) {
    if (heldId) return 'The fuse is in. Pull the lever with an empty hand.';
    flags.leverPulled = true;
    flags.lampGreen = true;
    noteFirst(flags, 'lamp');
    if (flags.chitGiven) {
      flags.settled = true;
      return 'The disk turns green and throws a beam down the platform. Nilo can board.';
    }
    return 'Green lamp, green beam. Nilo still needs the stamped chit.';
  }
  return 'The lamp is already green. The beam holds.';
}

function take(items, id) {
  const i = items.findIndex((it) => it.id === id);
  if (i >= 0) items.splice(i, 1);
}

