// Canvas size, palette, and the rules written on the timetable.
// Transfer Window is one booth: a stamped chit plus a green lamp opens Platform 3.

export const VIEW = { w: 1280, h: 720 };

export const PAL = {
  night: '#0e1a28',
  rain: '#16324a',
  slate: '#23405a',
  mist: '#8eb0c8',
  paper: '#f3e2c4',
  amber: '#f0b45a',
  lamp: '#ffd27a',
  brass: '#c8923a',
  brassDark: '#7a5420',
  ink: '#1a120c',
  plate: '#1c1612',
  plateInk: '#f4e6cc',
  red: '#c43b3b',
  green: '#3dbe6a',
  wood: '#6b3d28',
  woodDark: '#3d2216',
  glass: '#9ec4d8',
};

/** What Platform 3 asks for. Shown on the timetable and spoken by Nilo. */
export const RULE = 'Platform 3 needs a stamped chit and a green lamp.';

export const SHOTS = ['cover', 'stamped', 'memory', 'signal'];
