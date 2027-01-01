// No Status Bar BG Hook 2 - Forces status bar background alpha to 0.
let on = true;
hook("_UIStatusBarBackgroundView", "setAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(0); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Status Bar BG Hook 2 loaded");
