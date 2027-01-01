// Hide Floating Dock Hook - Forces floating dock hidden via hook.
let on = true;
hook("SBFloatingDockView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("Hide Floating Dock Hook loaded");
