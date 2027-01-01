// Hide Status Bar Strings Hook - Hook-based tweak: Hide Status Bar Strings Hook (_UIStatusBarStringView setHidden:). Lightweight setter hook.
let on = true;
hook("_UIStatusBarStringView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Status Bar Strings Hook loaded");
