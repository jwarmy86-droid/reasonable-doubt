// Text speed setting for the dialogue typewriter: Slow / Normal / Fast / Instant. Pure (no DOM); the storage
// helpers take a Storage-like object and swallow every error (blocked storage keeps the default).
export const SPEED_KEY = "rd_textspeed";
export const LEGACY_KEY = "rd_typewriter";   // old on/off toggle: "off" maps to Instant
export const SPEEDS = ["slow", "normal", "fast", "instant"];
export const DEFAULT_SPEED = "normal";
export const SPEED_LABELS = { slow: "Slow", normal: "Normal", fast: "Fast", instant: "Instant" };

// Characters revealed per tick and the tick length (ms). Instant has no timing: the text is drawn whole.
export const SPEED_TIMING = {
  slow: { chars: 1, ms: 40 },     // ~25 characters a second
  normal: { chars: 2, ms: 22 },   // ~90 a second (the old typewriter speed)
  fast: { chars: 4, ms: 16 },     // ~250 a second
  instant: null,
};

export const parseSpeed = v => (SPEEDS.includes(v) ? v : DEFAULT_SPEED);

// The speed actually used: reduced motion always forces Instant.
export const effectiveSpeed = (setting, reducedMotion = false) => (reducedMotion ? "instant" : parseSpeed(setting));

// {chars, ms} for the typewriter, or null when the text should appear at once.
export function speedTiming(setting, reducedMotion = false) {
  const t = SPEED_TIMING[effectiveSpeed(setting, reducedMotion)];
  return t ? { ...t } : null;
}

export function loadSpeed(storage) {
  try {
    const v = storage && storage.getItem(SPEED_KEY);
    if (SPEEDS.includes(v)) return v;
    if (storage && storage.getItem(LEGACY_KEY) === "off") return "instant";
  } catch (e) { /* storage blocked */ }
  return DEFAULT_SPEED;
}

export function saveSpeed(storage, speed) {
  try { if (storage) storage.setItem(SPEED_KEY, parseSpeed(speed)); return true; } catch (e) { return false; }
}
