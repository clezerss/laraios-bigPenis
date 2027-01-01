// Hide Proud Lock Hook - Hook-based tweak: Hide Proud Lock Hook (SBUIProudLockIconView setHidden:). Lightweight setter hook.
let on = true;
hook("SBUIProudLockIconView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Proud Lock Hook loaded");
