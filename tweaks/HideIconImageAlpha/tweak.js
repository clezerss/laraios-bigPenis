// Hide Icon Image Alpha - Hook-based tweak: Hide Icon Image Alpha (SBIconView setIconImageAlpha:). Lightweight setter hook.
let on = true;
hook("SBIconView", "setIconImageAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Icon Image Alpha loaded");
