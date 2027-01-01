// No Icon Close Box - Hides close boxes during editing via hook.
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("SBIconView", "setCloseBoxVisible:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return orig(0);
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Icon Close Box loaded");
