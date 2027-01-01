// No Icon Jitter Fix - Reduces icon jitter by disabling wobble transform (best-effort).
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("SBIconView", "setAllowJitter:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return orig(0);
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Icon Jitter Fix loaded");
