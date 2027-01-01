// No Live Clock Icon - Disables live/animated clock icon updates (best-effort).
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("SBHClockApplicationIconImageView", "setIcon:animated:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return orig(args[0], 0);
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Live Clock Icon loaded");
