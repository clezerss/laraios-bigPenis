// Hide Icon Label Setter - Hook-based tweak: Hide Icon Label Setter (SBIconView setLabelHidden:). Lightweight setter hook.
let on = true;
hook("SBIconView", "setLabelHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Icon Label Setter loaded");
