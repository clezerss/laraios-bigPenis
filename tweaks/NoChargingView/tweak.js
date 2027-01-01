// No Charging View - Prevents charging view from showing (best-effort).
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("CSChargingViewController", "setEnabled:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return orig(0);
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Charging View loaded");
