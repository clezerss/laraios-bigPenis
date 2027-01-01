// No Prediction Bar Hook - Hides prediction bar view.
let on = true;
hook("TUIPredictionViewStackView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Prediction Bar Hook loaded");
