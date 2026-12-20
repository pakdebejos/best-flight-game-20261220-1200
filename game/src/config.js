// Coral Lagoon — Atoll Run: every tuning number and colour in one place.
// The playfield is a fixed 1280x720 logical area; the renderer scales it to the
// window, so no rule below depends on the screen size.
export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const PLANE = {
  /** m/s: below this the wing stops flying and the plane sinks. */
  stallSpeed: 46,
  minSpeed: 38,
  maxSpeed: 118,
  cruiseSpeed: 78,
  /** rad of pitch the stick commands at full deflection. */
  maxPitch: 0.5,
  /** rad of bank the stick commands at full deflection. */
  maxBank: 0.95,
  /** rad/s of heading change at full bank and cruise speed. */
  turnRate: 0.62,
  /** m/s^2 the speed chases its throttle target at. */
  accel: 14,
  decel: 20,
  /** Fuel: 100 units is a full tank; the course takes about two minutes. */
  fuelCapacity: 100,
  fuelBase: 0.2,
  fuelPerThrottle: 0.34,
};

/** The course: ten rings over a coral lagoon, then a landing on Atoll Strip. */
export const COURSE = {
  corridor: 320,
  ringCount: 10,
  ringRadius: 30,
  ringFirstZ: 520,
  ringStepZ: 380,
  runwayZ: 4400,
  runwayLength: 580,
  runwayWidth: 46,
  runwayCenterZ: 4690,
  /** Where the reef ridges start to rise, and where they are at their tallest. */
  wallStart: 250,
  wallFull: 380,
  wallHeight: 95,
  ceiling: 400,
};

export const MISSIONS = [
  { name: 'LAGOON RUN', detail: 'Thread the first five rings over the turquoise lagoon' },
  { name: 'REEF SLALOM', detail: 'Five more rings along the outer reef' },
  { name: 'FINAL APPROACH', detail: 'Land on Atoll Strip — gentle and on the strip' },
];

export const SCORE = { ring: 100, landing: 500, fuelPerUnit: 2 };

export const PALETTE = {
  skyTop: '#0e7ea8',
  skyMid: '#6fd8e8',
  skyHorizon: '#fff3c8',
  sunCore: '#ffffff',
  sunGlow: '#fff0a8',
  cloud: '#ffffff',
  ridgeFar: '#a8ece0',
  ridgeNear: '#e0b96a',
  groundSand: '#3ec8c0',
  groundRock: '#2ea8b8',
  groundHigh: '#1d7a8a',
  groundHaze: '#a8ece0',
  runway: '#3a4a42',
  runwayLine: '#ffffff',
  ringNext: '#58d68d',
  ringDone: '#58d68d',
  ringTodo: '#ff5a8a',
  planeBody: '#0e7ea8',
  planeWing: '#ffffff',
  planeTrim: '#ff7a5c',
  panel: '#12303c',
  panelEdge: '#ffb02e',
  text: '#f0fffa',
  muted: '#b8e0d8',
  good: '#58d68d',
  warn: '#ff9a2e',
  bad: '#e8486a',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'coral-lagoon.best';
