// No App Page Dots - Forces page control to hidden via hook.
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("SBIconListPageControl", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return orig(1);
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No App Page Dots loaded");
