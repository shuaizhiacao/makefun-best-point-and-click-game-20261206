// Nilo's lines. After the chit changes hands, the line names what the player did.

const OPENING =
  'Platform 3 needs a stamped chit and a green lamp. My sister’s on that train.';

const ASK_CHIT =
  'The timetable says a blank chit is useless. Stamp it, then hand it over.';

const ASK_LAMP =
  'The chit’s good. The platform lamp is still red — fuse, then the lever.';

/**
 * The line Nilo says now. Memory lines name the drawer, the stamp, and the order.
 * @param {object} flags
 * @param {{ id: string } | null} held
 */
export function rememberLine(flags, held) {
  if (flags.settled) {
    return 'Platform 3 is open. I’ll find my sister on the 23:10. Thank you, Kei — you stamped it yourself.';
  }
  if (flags.chitGiven) {
    const order = flags.firstDone === 'lamp'
      ? 'Lamp first, chit second. You cleared the road before you checked my papers.'
      : 'Chit first, lamp second. You trusted me before the line was clear.';
    if (!flags.lampGreen) {
      return `You found the blank in the lost drawer and stamped it yourself. ${order}`;
    }
    return `You found the blank in the lost drawer and stamped it yourself. ${order}`;
  }
  if (held && held.id === 'stamped') {
    return 'That’s a real stamp. Give it to me — I’ll keep the notch toward the gate.';
  }
  if (held && held.id === 'blank') {
    return ASK_CHIT;
  }
  if (flags.lampGreen && !flags.chitGiven) {
    return 'The lamp is green. I still need the stamped chit from that press.';
  }
  if (flags.stampDown && !flags.chitGiven) {
    return 'I saw the press come down. Bring me the stamped chit.';
  }
  return OPENING;
}

