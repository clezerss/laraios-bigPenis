// Hide Dock Alpha - Hook-based tweak: Hide Dock Alpha (SBDockView setAlpha:). Lightweight setter hook.
let on = true;
hook("SBDockView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Dock Alpha loaded");
