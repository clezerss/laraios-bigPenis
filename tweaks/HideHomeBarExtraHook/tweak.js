// Hide Home Bar Extra Hook - Hook-based tweak: Hide Home Bar Extra Hook (MTLumaDodgePillView setHidden:). Lightweight setter hook.
let on = true;
hook("MTLumaDodgePillView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Home Bar Extra Hook loaded");
