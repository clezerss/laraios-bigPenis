// Hide Lock Quick Action Button Extra - Hook-based tweak: Hide Lock Quick Action Button Extra (CSQuickActionsButton setHidden:). Lightweight setter hook.
let on = true;
hook("CSQuickActionsButton", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Lock Quick Action Button Extra loaded");
