// No Icon Labels (Hook) - Forces icon labels to be invisible via a lightweight setter hook.
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("SBIconView", "setIconLabelAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return orig(0);
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Icon Labels (Hook) loaded");
