// Hide Lock Date Alpha - Hook-based tweak: Hide Lock Date Alpha (SBFLockScreenDateView setAlpha:). Lightweight setter hook.
let on = true;
hook("SBFLockScreenDateView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Lock Date Alpha loaded");
