// Hide Icon Image View Hook - Hook-based tweak: Hide Icon Image View Hook (SBIconImageView setHidden:). Lightweight setter hook.
let on = true;
hook("SBIconImageView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Icon Image View Hook loaded");
