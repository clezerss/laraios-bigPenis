// Hide Lock Quick Actions Extra - Hook-based tweak: Hide Lock Quick Actions Extra (CSQuickActionsView setHidden:). Lightweight setter hook.
let on = true;
hook("CSQuickActionsView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Lock Quick Actions Extra loaded");
