// Hide Floating Dock Platter Alpha - Hook-based tweak: Hide Floating Dock Platter Alpha (SBFloatingDockPlatterView setAlpha:). Lightweight setter hook.
let on = true;
hook("SBFloatingDockPlatterView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Floating Dock Platter Alpha loaded");
