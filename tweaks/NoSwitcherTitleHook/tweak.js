// No Switcher Title Hook - Hides switcher title view.
let on = true;
hook("SBFluidSwitcherTitleView", "setAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(0); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Switcher Title Hook loaded");
