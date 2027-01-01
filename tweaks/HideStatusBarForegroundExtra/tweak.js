// Hide Status Bar Foreground Extra - Hook-based tweak: Hide Status Bar Foreground Extra (_UIStatusBarForegroundView setHidden:). Lightweight setter hook.
let on = true;
hook("_UIStatusBarForegroundView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Status Bar Foreground Extra loaded");
