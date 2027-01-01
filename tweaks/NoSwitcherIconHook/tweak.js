// No Switcher Icon Hook - Hides switcher icon view.
let on = true;
hook("SBFluidSwitcherIconView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Switcher Icon Hook loaded");
