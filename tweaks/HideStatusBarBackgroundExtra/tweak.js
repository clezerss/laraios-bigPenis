// Hide Status Bar Background Extra - Hook-based tweak: Hide Status Bar Background Extra (_UIStatusBarBackgroundView setHidden:). Lightweight setter hook.
let on = true;
hook("_UIStatusBarBackgroundView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Status Bar Background Extra loaded");
