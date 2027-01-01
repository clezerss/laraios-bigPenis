// Hide Navigation Bar Hook - Hook-based tweak: Hide Navigation Bar Hook (UINavigationBar setHidden:). Lightweight setter hook.
let on = true;
hook("UINavigationBar", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Navigation Bar Hook loaded");
