// Hide Lock Time Alpha - Hook-based tweak: Hide Lock Time Alpha (SBFLockScreenTimeView setAlpha:). Lightweight setter hook.
let on = true;
hook("SBFLockScreenTimeView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Lock Time Alpha loaded");
