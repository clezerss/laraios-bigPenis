// No Dock Bounce - Disables dock bounce animation (best-effort).
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("SBDockView", "setDockListOffset:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return orig(0);
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Dock Bounce loaded");
