// Switcher Title Hidden Hook - Hook-based tweak: Switcher Title Hidden Hook (SBFluidSwitcherTitleView setHidden:). Lightweight setter hook.
let on = true;
hook("SBFluidSwitcherTitleView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Switcher Title Hidden Hook loaded");
