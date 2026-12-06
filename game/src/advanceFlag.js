// Flag book for the booth. Every puzzle step writes one flag. Nothing locks the player out.

export function createFlags() {
  return {
    drawerOpen: false,
    stampDown: false,
    fuseIn: false,
    leverPulled: false,
    lampGreen: false,
    chitGiven: false,
    /** 'chit' or 'lamp' — whichever goal the player finished first. */
    firstDone: null,
    settled: false,
    lookedTimetable: false,
  };
}

/** Mark which goal finished first, so Nilo can remember the order. */
export function noteFirst(flags, which) {
  if (!flags.firstDone) flags.firstDone = which;
}

