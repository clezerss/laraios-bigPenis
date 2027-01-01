// Proud Lock Alpha Hook - Hook-based tweak: Proud Lock Alpha Hook (SBUIProudLockIconView setAlpha:). Lightweight setter hook.
let on = true;
hook("SBUIProudLockIconView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Proud Lock Alpha Hook loaded");
