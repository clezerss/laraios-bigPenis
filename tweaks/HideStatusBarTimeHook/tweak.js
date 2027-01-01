// Hide Status Bar Time Hook - Hook-based tweak: Hide Status Bar Time Hook (_UIStatusBarTimeItem setHidden:). Lightweight setter hook.
let on = true;
hook("_UIStatusBarTimeItem", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Status Bar Time Hook loaded");
