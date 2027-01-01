// Hide Status Bar Images Hook - Hook-based tweak: Hide Status Bar Images Hook (_UIStatusBarImageView setHidden:). Lightweight setter hook.
let on = true;
hook("_UIStatusBarImageView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Status Bar Images Hook loaded");
