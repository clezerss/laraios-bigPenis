// Hide Prediction Stack Alpha - Hook-based tweak: Hide Prediction Stack Alpha (TUIPredictionViewStackView setAlpha:). Lightweight setter hook.
let on = true;
hook("TUIPredictionViewStackView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Prediction Stack Alpha loaded");
