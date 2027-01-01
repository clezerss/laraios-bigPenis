// Keep Dock Glass Off - Prevents dock glass from being re-applied.
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("SBFloatingDockPlatterView", "sbh_applyDockGlass", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return null;
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("Keep Dock Glass Off loaded");
