// Hide Icon Legibility Alpha - Hook-based tweak: Hide Icon Legibility Alpha (SBIconLegibilityLabelView setAlpha:). Lightweight setter hook.
let on = true;
hook("SBIconLegibilityLabelView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Icon Legibility Alpha loaded");
