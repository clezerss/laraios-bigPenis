// No Status Bar Foreground Hook - Forces status bar foreground alpha to 0.
let on = true;
hook("_UIStatusBarForegroundView", "setAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(0); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Status Bar Foreground Hook loaded");
