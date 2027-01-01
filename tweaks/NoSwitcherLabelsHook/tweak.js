// No Switcher Labels Hook - Hides switcher title labels via hook.
let on = true;
hook("SBFluidSwitcherTitleView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Switcher Labels Hook loaded");
