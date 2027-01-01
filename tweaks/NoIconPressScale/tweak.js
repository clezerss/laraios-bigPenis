// No Icon Press Scale - Keeps icons from shrinking when pressed (best-effort).
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("SBIconView", "_applyIconImageAlpha:active:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return orig(args[0], 0);
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Icon Press Scale loaded");
