// Hide Dock View Hook - Forces dock view hidden via hook.
let on = true;
hook("SBDockView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("Hide Dock View Hook loaded");
