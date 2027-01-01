// No Status Bar Background Hook - Hides status bar background via hook.
let on = true;
hook("_UIStatusBarBackgroundView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Status Bar Background Hook loaded");
