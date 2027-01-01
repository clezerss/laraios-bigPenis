// No Badge Number - Returns empty badge value for icons (best-effort).
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("SBIcon", "badgeValue", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return 0;
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Badge Number loaded");
