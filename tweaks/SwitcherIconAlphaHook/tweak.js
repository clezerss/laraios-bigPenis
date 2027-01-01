// Switcher Icon Alpha Hook - Hook-based tweak: Switcher Icon Alpha Hook (SBFluidSwitcherIconView setAlpha:). Lightweight setter hook.
let on = true;
hook("SBFluidSwitcherIconView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Switcher Icon Alpha Hook loaded");
