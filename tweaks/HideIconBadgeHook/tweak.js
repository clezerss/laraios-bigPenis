// Hide Icon Badge Hook - Hook-based tweak: Hide Icon Badge Hook (SBIconBadgeView setHidden:). Lightweight setter hook.
let on = true;
hook("SBIconBadgeView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Icon Badge Hook loaded");
